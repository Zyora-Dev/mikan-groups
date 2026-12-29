"""Privacy policy, legal and terms pages, written from the admin.

Plain text in and out. The website turns it into headings, lists and
links itself, so nothing saved here can put markup or scripts on a page.
"""

from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlmodel import Session

from app.core.db import get_session
from app.core.deps import AdminUser
from app.models.audit import AuditAction
from app.models.page import LEGAL_PAGES, LegalPage
from app.services.audit import record

router = APIRouter(tags=["pages"])


class LegalPageOut(BaseModel):
    slug: str
    title: str
    content: str
    updated_at: datetime | None


class LegalPageUpdate(BaseModel):
    content: str = Field(max_length=60000)


def _out(session: Session, slug: str) -> LegalPageOut:
    if slug not in LEGAL_PAGES:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Page not found")
    row = session.get(LegalPage, slug)
    return LegalPageOut(
        slug=slug, title=LEGAL_PAGES[slug],
        content=row.content if row else "",
        updated_at=row.updated_at if row else None,
    )


@router.get("/public/pages/{slug}", response_model=LegalPageOut)
def read_page(
    slug: str, session: Annotated[Session, Depends(get_session)],
) -> LegalPageOut:
    return _out(session, slug)


@router.patch("/pages/{slug}", response_model=LegalPageOut)
def write_page(
    slug: str, body: LegalPageUpdate, admin: AdminUser,
    session: Annotated[Session, Depends(get_session)],
) -> LegalPageOut:
    _out(session, slug)  # 404s on an unknown page
    row = session.get(LegalPage, slug) or LegalPage(slug=slug)
    row.content = body.content.replace("\r\n", "\n").strip()
    row.updated_by_id = admin.id
    row.updated_at = datetime.now(timezone.utc)
    session.add(row)
    record(
        session, actor=admin, action=AuditAction.UPDATED,
        entity_type="page", entity_label=LEGAL_PAGES[slug],
        detail="Published" if row.content else "Text removed",
    )
    session.commit()
    return _out(session, slug)
