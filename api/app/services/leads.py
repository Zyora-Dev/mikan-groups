"""Emails about website enquiries and job applications.

Runs after the visitor has their answer, with its own session. The lead
is already saved by then, so the worst a failure does is leave a note on
the lead that the alert did not go out.
"""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import UUID

from sqlmodel import Session, select

from app.core.config import get_settings
from app.core.db import engine
from app.models.lead import EmailLog, Lead, LeadFile, LeadKind
from app.models.settings import Notification
from app.models.user import User, UserRole
from app.services import email as email_service
from app.services import storage

LABELS = {"quote": "Quote request", "contact": "Contact enquiry", "career": "Job application"}


def split_addresses(value: str) -> list[str]:
    return [a.strip() for a in value.split(",") if a.strip()]


def notify(lead_id: UUID) -> None:
    with Session(engine) as session:
        lead = session.get(Lead, lead_id)
        if not lead or lead.status == "spam":
            return

        career = lead.kind == LeadKind.CAREER
        label = LABELS[lead.kind]
        subject = f"{label}: {lead.role if career else (lead.company or lead.name)}"
        link = f"/internal/erp/team/leads?lead={lead.id}"

        for admin in session.exec(
            select(User).where(User.role == UserRole.ADMIN, User.is_active == True)  # noqa: E712
        ).all():
            session.add(Notification(
                user_id=admin.id, organisation_id=admin.organisation_id,
                title=subject[:200], body=f"From {lead.name}",
                entity_type="lead", entity_id=lead.id, link=link,
            ))
        session.commit()

        config = email_service.get_settings_row(session)
        if config.notify_on_lead:
            _alert(session, config, lead, subject, link)
        if config.enabled and config.lead_autoreply:
            _thank(session, config, lead)
        session.commit()


def _alert(session, config, lead: Lead, subject: str, link: str) -> None:
    career = lead.kind == LeadKind.CAREER
    to = split_addresses(config.career_recipients if career else config.enquiry_recipients)
    if not to:
        lead.alert_error = "No address is set to receive this"
        session.add(lead)
        return

    details = [
        ("Name", lead.name), ("Company", lead.company), ("Email", lead.email),
        ("Phone", lead.phone), ("Service", lead.service), ("Project", lead.project_ref),
        ("Role", lead.role), ("Experience", lead.experience),
        ("Notice period", lead.notice_period),
        ("Letter" if career else "Message", lead.message),
    ]
    stored = [(lead.cv_filename or "cv", lead.cv_path)] if lead.cv_path else []
    stored += [(f.filename, f.path) for f in session.exec(
        select(LeadFile).where(LeadFile.lead_id == lead.id).order_by(LeadFile.path)
    ).all()]
    files = [
        (name, "application/octet-stream", found.read_bytes())
        for name, path in stored if (found := storage.resolve(path))
    ]

    def alert(intro: str, attachments):
        return email_service.deliver(
            session, config, kind="application" if career else "enquiry",
            to_email=to, to_name="Mikan", subject=subject,
            html=email_service.render(
                subject, intro, f"{get_settings().web_base_url}{link}",
                action="Open in the portal", details=[(k, v) for k, v in details if v],
                footer="Sent by the forms on the Mikan website.",
            ),
            reply_to=lead.email, attachments=attachments,
        )

    intro = "Reply to this email to answer them directly."
    result = alert(intro, files)
    if not result.ok and files and config.enabled:
        # The provider may refuse a file type or size. The enquiry matters more.
        result = alert(
            f"{intro} They also sent {', '.join(n for n, _ in stored)}, which could not "
            "be attached here. Open the lead in the portal to download.", None,
        )
    lead.alerted_at = datetime.now(timezone.utc) if result.ok else None
    lead.alert_error = (result.error or "")[:500] or None
    session.add(lead)


def _thank(session, config, lead: Lead) -> None:
    """At most one a day per address, and nothing the visitor typed is
    repeated, so the form cannot be used to send mail to other people."""
    since = datetime.now(timezone.utc) - timedelta(days=1)
    if session.exec(
        select(EmailLog.id).where(
            EmailLog.kind == "thanks", EmailLog.to_email == lead.email,
            EmailLog.created_at > since,
        )
    ).first():
        return

    if lead.kind == LeadKind.CAREER:
        title = "We've received your application"
        body = ("Thank you for applying to Mikan. Our team will review your application "
                "and contact you if your experience matches the role.")
    else:
        title = "We've received your enquiry"
        body = ("Thank you for contacting Mikan. Our engineers will review your enquiry "
                "and reply to you. If you have drawings or models to send, reply to this "
                "email and we'll arrange a secure transfer.")
    office = split_addresses(
        config.career_recipients if lead.kind == LeadKind.CAREER else config.enquiry_recipients
    )
    email_service.deliver(
        session, config, kind="thanks",
        to_email=lead.email, to_name="", subject=title,
        html=email_service.render(
            title, body, None,
            footer="You're receiving this because this address was entered on the Mikan website.",
        ),
        reply_to=office[0] if office else None,
    )
