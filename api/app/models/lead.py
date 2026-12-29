from datetime import datetime, timezone
from enum import StrEnum
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class LeadKind(StrEnum):
    QUOTE = "quote"
    CONTACT = "contact"
    CAREER = "career"


ENQUIRY_KINDS = (LeadKind.QUOTE.value, LeadKind.CONTACT.value)

# Spam is kept rather than dropped, so a wrong guess never loses a client.
ENQUIRY_STATUSES = ("new", "contacted", "quoted", "won", "lost", "spam")
CAREER_STATUSES = ("new", "shortlisted", "interviewed", "hired", "rejected", "spam")


def statuses_for(kind: str) -> tuple[str, ...]:
    return CAREER_STATUSES if kind == LeadKind.CAREER else ENQUIRY_STATUSES


class Lead(SQLModel, table=True):
    """One submission of a form on the public website.

    Saved before any email is attempted, so a delivery problem can never
    lose an enquiry. Kind and status are plain strings, checked in the API.
    """

    __tablename__ = "lead"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    kind: str = Field(max_length=20, index=True)
    status: str = Field(default="new", max_length=20, index=True)

    name: str = Field(max_length=150)
    email: str = Field(max_length=254, index=True)
    phone: str | None = Field(default=None, max_length=60)
    company: str | None = Field(default=None, max_length=200)

    service: str | None = Field(default=None, max_length=200)
    project_ref: str | None = Field(default=None, max_length=200)
    message: str | None = Field(default=None, max_length=8000)

    # Job applications only
    role: str | None = Field(default=None, max_length=150)
    experience: str | None = Field(default=None, max_length=150)
    notice_period: str | None = Field(default=None, max_length=150)
    cv_path: str | None = Field(default=None, max_length=500)
    cv_filename: str | None = Field(default=None, max_length=250)
    cv_size: int | None = Field(default=None)

    page: str | None = Field(default=None, max_length=300)
    assigned_to_id: UUID | None = Field(default=None, foreign_key="app_user.id")

    # Delivery of the alert to the office
    alerted_at: datetime | None = Field(default=None)
    alert_error: str | None = Field(default=None, max_length=500)

    created_at: datetime = Field(default_factory=utcnow, index=True)
    updated_at: datetime = Field(default_factory=utcnow)


class LeadFile(SQLModel, table=True):
    """A file attached to an enquiry. Kept on disk; this is the pointer."""

    __tablename__ = "lead_file"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    lead_id: UUID = Field(foreign_key="lead.id", index=True)
    path: str = Field(max_length=500)
    filename: str = Field(max_length=250)
    size: int


class LeadNote(SQLModel, table=True):
    """What happened to a lead: a note, a status change or an email sent."""

    __tablename__ = "lead_note"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    lead_id: UUID = Field(foreign_key="lead.id", index=True)
    kind: str = Field(default="note", max_length=20)  # note, status, email
    body: str = Field(max_length=8000)
    author_id: UUID | None = Field(default=None, foreign_key="app_user.id")
    author_name: str = Field(max_length=150)
    created_at: datetime = Field(default_factory=utcnow)


class EmailLog(SQLModel, table=True):
    """Every message handed to the email service, and what it answered.

    The text is kept only for messages an administrator wrote. Password
    links are never stored.
    """

    __tablename__ = "email_log"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    kind: str = Field(max_length=30, index=True)
    to_email: str = Field(max_length=500)
    subject: str = Field(max_length=300)
    body: str | None = Field(default=None, max_length=10000)
    ok: bool = Field(default=False)
    error: str | None = Field(default=None, max_length=500)
    sent_by: str | None = Field(default=None, max_length=150)
    created_at: datetime = Field(default_factory=utcnow, index=True)
