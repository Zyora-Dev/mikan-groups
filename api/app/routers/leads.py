"""Website enquiries and job applications.

`POST /public/leads` is the only route in the API open to anyone. All the
others are for administrators: leads hold personal details and CVs.
"""

import csv
import io
import re
from datetime import datetime, timezone
from typing import Annotated
from uuid import UUID, uuid4

from fastapi import (
    APIRouter, BackgroundTasks, Depends, File, Form, HTTPException, Query,
    Request, Response, UploadFile, status,
)
from fastapi.responses import FileResponse
from pydantic import EmailStr, TypeAdapter, ValidationError
from sqlmodel import Session, delete, func, select

from app.core.db import get_session
from app.core.deps import AdminUser
from app.core.ratelimit import hit, last_hop_ip
from app.models.audit import AuditAction
from app.models.lead import (
    ENQUIRY_KINDS, EmailLog, Lead, LeadKind, LeadNote, statuses_for,
)
from app.models.user import INTERNAL_ROLES, User
from app.schemas.lead import (
    EmailCompose, EmailLogOut, EmailSend, LeadDetail, LeadList, LeadNoteCreate,
    LeadNoteOut, LeadSummary, LeadUpdate,
)
from app.services import email as email_service
from app.services import leads as lead_service
from app.services import storage
from app.services.audit import record

router = APIRouter(tags=["leads"])

CV_MAX = 5 * 1024 * 1024
# What each accepted type really starts with, whatever the file is called.
CV_TYPES = {".pdf": b"%PDF", ".docx": b"PK\x03\x04", ".doc": b"\xd0\xcf\x11\xe0"}
_EMAIL = TypeAdapter(EmailStr)


FILE_MAX = 10 * 1024 * 1024
_ZIP, _OLE, _JPG = b"PK\x03\x04", b"\xd0\xcf\x11\xe0", b"\xff\xd8\xff"
FILE_TYPES = {
    ".pdf": b"%PDF", ".docx": _ZIP, ".xlsx": _ZIP, ".zip": _ZIP, ".doc": _OLE,
    ".xls": _OLE, ".jpg": _JPG, ".jpeg": _JPG, ".png": b"\x89PNG", ".dwg": b"AC10",
}


def _is_attachment(suffix: str, data: bytes) -> bool:
    if suffix == ".dxf":  # plain text, or a binary form with its own header
        return data.startswith(b"AutoCAD Binary DXF") or b"SECTION" in data[:8192]
    return suffix in FILE_TYPES and data.startswith(FILE_TYPES[suffix])


def _line(value: str | None, limit: int) -> str | None:
    """One trimmed line, or None."""
    return (" ".join((value or "").split()))[:limit] or None


# --------------------------------------------------------------- public


@router.post("/public/leads", status_code=status.HTTP_201_CREATED)
def submit(
    request: Request,
    background: BackgroundTasks,
    session: Annotated[Session, Depends(get_session)],
    kind: Annotated[LeadKind, Form()],
    name: Annotated[str, Form(max_length=300)],
    email: Annotated[str, Form(max_length=254)],
    phone: Annotated[str | None, Form(max_length=200)] = None,
    company: Annotated[str | None, Form(max_length=400)] = None,
    service: Annotated[str | None, Form(max_length=400)] = None,
    project: Annotated[str | None, Form(max_length=400)] = None,
    message: Annotated[str | None, Form(max_length=8000)] = None,
    role: Annotated[str | None, Form(max_length=300)] = None,
    experience: Annotated[str | None, Form(max_length=300)] = None,
    notice: Annotated[str | None, Form(max_length=300)] = None,
    page: Annotated[str | None, Form(max_length=600)] = None,
    # Hidden from people; only a script fills it in.
    confirm_ref: Annotated[str | None, Form(max_length=400)] = None,
    cv: Annotated[UploadFile | None, File()] = None,
    attachment: Annotated[UploadFile | None, File()] = None,
) -> dict[str, bool]:
    if not hit(f"lead:{last_hop_ip(request)}", limit=8, window=600):
        raise HTTPException(
            status.HTTP_429_TOO_MANY_REQUESTS,
            "Too many messages from this connection. Please wait a few minutes, or email us.",
        )

    clean_name = _line(name, 150)
    if not clean_name:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Please enter your name.")
    try:
        clean_email = _EMAIL.validate_python(email.strip()).lower()
    except ValidationError:
        raise HTTPException(
            status.HTTP_422_UNPROCESSABLE_ENTITY, "Please enter a valid email address."
        ) from None

    lead = Lead(
        id=uuid4(), kind=kind.value, status="spam" if (confirm_ref or "").strip() else "new",
        name=clean_name, email=clean_email,
        phone=_line(phone, 60), company=_line(company, 200),
        service=_line(service, 200), project_ref=_line(project, 200),
        message=(message or "").strip() or None, page=_line(page, 300),
    )

    if kind is LeadKind.CAREER:
        lead.role = _line(role, 150)
        lead.experience, lead.notice_period = _line(experience, 150), _line(notice, 150)
        if not lead.role:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Please choose a role.")
        if not cv or not cv.filename:
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Please attach your CV.")
        suffix = f".{cv.filename.rsplit('.', 1)[-1].lower()}"
        data = cv.file.read(CV_MAX + 1)
        if len(data) > CV_MAX:
            raise HTTPException(
                status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "Your CV must be under 5MB."
            )
        if suffix not in CV_TYPES or not data.startswith(CV_TYPES[suffix]):
            raise HTTPException(
                status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, "Upload your CV as a PDF or Word document."
            )
        lead.cv_path = storage.save_lead_file("applications", lead.id, cv.filename, data)
        lead.cv_filename, lead.cv_size = storage.safe_name(cv.filename), len(data)

    if kind is LeadKind.QUOTE and attachment and attachment.filename:
        suffix = f".{attachment.filename.rsplit('.', 1)[-1].lower()}"
        data = attachment.file.read(FILE_MAX + 1)
        if len(data) > FILE_MAX:
            raise HTTPException(
                status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "The attachment must be under 10 MB."
            )
        if not _is_attachment(suffix, data):
            raise HTTPException(
                status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
                "Attach a PDF, Word, Excel, image, DWG, DXF or ZIP file.",
            )
        lead.cv_path = storage.save_lead_file("enquiries", lead.id, attachment.filename, data)
        lead.cv_filename, lead.cv_size = storage.safe_name(attachment.filename), len(data)

    session.add(lead)
    session.commit()
    background.add_task(lead_service.notify, lead.id)
    return {"ok": True}


# ---------------------------------------------------------------- admin


def _get(session: Session, lead_id: UUID) -> Lead:
    lead = session.get(Lead, lead_id)
    if not lead:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Lead not found")
    return lead


def _detail(session: Session, lead: Lead) -> LeadDetail:
    notes = session.exec(
        select(LeadNote).where(LeadNote.lead_id == lead.id)
        .order_by(LeadNote.created_at.desc())  # type: ignore[attr-defined]
    ).all()
    return LeadDetail.model_validate(lead).model_copy(
        update={"notes": [LeadNoteOut.model_validate(n) for n in notes]}
    )


def _tab(careers: bool):
    return Lead.kind == LeadKind.CAREER.value if careers else Lead.kind.in_(ENQUIRY_KINDS)  # type: ignore[attr-defined]


def _filtered(careers: bool, state: str | None, search: str | None):
    where = [_tab(careers)]
    # Spam stays out of the way unless it is asked for.
    where.append(Lead.status == state if state else Lead.status != "spam")
    if search and search.strip():
        term = f"%{search.strip().lower()}%"
        where.append(func.lower(func.concat_ws(
            " ", Lead.name, Lead.email, Lead.phone, Lead.company, Lead.service,
            Lead.project_ref, Lead.role,
        )).like(term))
    return where


@router.get("/leads", response_model=LeadList)
def list_leads(
    admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
    careers: bool = False,
    state: Annotated[str | None, Query(alias="status", max_length=20)] = None,
    search: Annotated[str | None, Query(max_length=120)] = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 50,
    offset: Annotated[int, Query(ge=0)] = 0,
) -> LeadList:
    where = _filtered(careers, state, search)
    items = session.exec(
        select(Lead).where(*where)
        .order_by(Lead.created_at.desc()).offset(offset).limit(limit)  # type: ignore[attr-defined]
    ).all()

    def new(tab: bool) -> int:
        return session.exec(
            select(func.count()).select_from(Lead).where(_tab(tab), Lead.status == "new")
        ).one()

    return LeadList(
        items=[LeadSummary.model_validate(i) for i in items],
        total=session.exec(select(func.count()).select_from(Lead).where(*where)).one(),
        counts=dict(session.exec(
            select(Lead.status, func.count()).where(_tab(careers)).group_by(Lead.status)
        ).all()),
        new_enquiries=new(False), new_applications=new(True),
    )


@router.get("/leads/export")
def export_leads(
    admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
    careers: bool = False,
    state: Annotated[str | None, Query(alias="status", max_length=20)] = None,
    search: Annotated[str | None, Query(max_length=120)] = None,
) -> Response:
    """A file Excel opens. Text that Excel would run as a formula is quoted."""
    columns = (
        ["created_at", "status", "name", "email", "phone", "role", "experience",
         "notice_period", "message"] if careers else
        ["created_at", "status", "kind", "name", "company", "email", "phone",
         "service", "project_ref", "message"]
    )

    def cell(value) -> str:
        if isinstance(value, datetime):
            return value.strftime("%Y-%m-%d %H:%M")
        text = "" if value is None else str(value)
        return f"'{text}" if re.match(r"\s*[=+\-@]", text) else text

    out = io.StringIO()
    writer = csv.writer(out)
    writer.writerow([c.replace("_", " ").capitalize() for c in columns])
    for lead in session.exec(
        select(Lead).where(*_filtered(careers, state, search))
        .order_by(Lead.created_at.desc())  # type: ignore[attr-defined]
    ).all():
        writer.writerow([cell(getattr(lead, c)) for c in columns])

    name = "applications" if careers else "enquiries"
    return Response(
        "﻿" + out.getvalue(), media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition": f'attachment; filename="mikan-{name}.csv"'},
    )


@router.get("/leads/{lead_id}", response_model=LeadDetail)
def get_lead(
    lead_id: UUID, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> LeadDetail:
    return _detail(session, _get(session, lead_id))


@router.patch("/leads/{lead_id}", response_model=LeadDetail)
def update_lead(
    lead_id: UUID, body: LeadUpdate, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> LeadDetail:
    lead = _get(session, lead_id)
    changes: list[str] = []

    if body.status and body.status != lead.status:
        if body.status not in statuses_for(lead.kind):
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Unknown status")
        changes.append(f"Status: {lead.status} to {body.status}")
        lead.status = body.status

    if "assigned_to_id" in body.model_fields_set and body.assigned_to_id != lead.assigned_to_id:
        person = session.get(User, body.assigned_to_id) if body.assigned_to_id else None
        if body.assigned_to_id and (not person or person.role not in INTERNAL_ROLES):
            raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Choose a team member")
        changes.append(f"In charge: {person.full_name}" if person else "In charge: nobody")
        lead.assigned_to_id = body.assigned_to_id

    if changes:
        lead.updated_at = datetime.now(timezone.utc)
        session.add(lead)
        session.add(LeadNote(
            lead_id=lead.id, kind="status", body=". ".join(changes),
            author_id=admin.id, author_name=admin.full_name,
        ))
        session.commit()
        session.refresh(lead)
    return _detail(session, lead)


@router.post("/leads/{lead_id}/notes", response_model=LeadDetail)
def add_note(
    lead_id: UUID, body: LeadNoteCreate, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> LeadDetail:
    lead = _get(session, lead_id)
    session.add(LeadNote(
        lead_id=lead.id, body=body.body.strip(),
        author_id=admin.id, author_name=admin.full_name,
    ))
    session.commit()
    return _detail(session, lead)


def _send_written(session: Session, admin: User, to: str, name: str, body: EmailCompose,
                  reply_to: str | None = None) -> None:
    """An email an administrator typed. Raises if it did not go out."""
    config = email_service.get_settings_row(session)
    result = email_service.deliver(
        session, config, kind="written", to_email=to, to_name=name, subject=body.subject,
        html=email_service.render(
            body.subject, body.message, None,
            footer=f"Sent by {admin.full_name}, Mikan Engineering. Reply to this email to answer.",
        ),
        reply_to=reply_to, log_body=body.message, sent_by=admin.full_name,
    )
    session.commit()  # keep the record of a failure too
    if not result.ok:
        raise HTTPException(status.HTTP_502_BAD_GATEWAY, f"Not sent. {result.error}")


@router.post("/leads/{lead_id}/reply", response_model=LeadDetail)
def reply(
    lead_id: UUID, body: EmailCompose, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> LeadDetail:
    lead = _get(session, lead_id)
    config = email_service.get_settings_row(session)
    office = lead_service.split_addresses(
        config.career_recipients if lead.kind == LeadKind.CAREER else config.enquiry_recipients
    )
    _send_written(session, admin, lead.email, lead.name, body, office[0] if office else None)

    # Answering a new enquiry is contacting it.
    if lead.status == "new" and lead.kind != LeadKind.CAREER:
        lead.status = "contacted"
    lead.updated_at = datetime.now(timezone.utc)
    session.add(lead)
    session.add(LeadNote(
        lead_id=lead.id, kind="email", body=f"{body.subject}\n\n{body.message}"[:8000],
        author_id=admin.id, author_name=admin.full_name,
    ))
    session.commit()
    session.refresh(lead)
    return _detail(session, lead)


@router.get("/leads/{lead_id}/cv")
def download_cv(
    lead_id: UUID, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> FileResponse:
    lead = _get(session, lead_id)
    path = storage.resolve(lead.cv_path) if lead.cv_path else None
    if not path:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No file on this lead")
    return FileResponse(
        path, filename=lead.cv_filename or "file", media_type="application/octet-stream"
    )


@router.delete("/leads/{lead_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_lead(
    lead_id: UUID, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> None:
    lead = _get(session, lead_id)
    cv_path = lead.cv_path
    session.exec(delete(LeadNote).where(LeadNote.lead_id == lead.id))  # type: ignore[call-overload]
    session.delete(lead)
    # Engineers can read the audit log, so it does not name the person.
    record(
        session, actor=admin, action=AuditAction.DELETED,
        entity_type="lead", entity_label=lead_service.LABELS[lead.kind],
    )
    session.commit()
    if cv_path:
        storage.remove(cv_path)


# ---------------------------------------------------------------- email


@router.post("/email/send", status_code=status.HTTP_204_NO_CONTENT)
def send_email(
    body: EmailSend, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> None:
    _send_written(session, admin, body.to_email, "", body)


@router.get("/email/log", response_model=list[EmailLogOut])
def email_log(
    admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
    limit: Annotated[int, Query(ge=1, le=100)] = 40,
) -> list[EmailLog]:
    return list(session.exec(
        select(EmailLog).order_by(EmailLog.created_at.desc()).limit(limit)  # type: ignore[attr-defined]
    ).all())
