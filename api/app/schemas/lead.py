from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class LeadSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    kind: str
    status: str
    name: str
    email: str
    phone: str | None
    company: str | None
    service: str | None
    project_ref: str | None
    role: str | None
    assigned_to_id: UUID | None
    alerted_at: datetime | None
    alert_error: str | None
    created_at: datetime


class LeadList(BaseModel):
    items: list[LeadSummary]
    total: int
    counts: dict[str, int]          # per status, within the open tab
    new_enquiries: int
    new_applications: int


class LeadNoteOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    kind: str
    body: str
    author_name: str
    created_at: datetime


class LeadFileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    filename: str
    size: int


class LeadDetail(LeadSummary):
    message: str | None
    experience: str | None
    notice_period: str | None
    cv_filename: str | None
    cv_size: int | None
    page: str | None
    files: list[LeadFileOut] = []
    notes: list[LeadNoteOut] = []


class LeadUpdate(BaseModel):
    status: str | None = Field(default=None, max_length=20)
    assigned_to_id: UUID | None = None


class LeadNoteCreate(BaseModel):
    body: str = Field(min_length=1, max_length=4000)


class EmailCompose(BaseModel):
    subject: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=8000)


class EmailSend(EmailCompose):
    to_email: EmailStr


class EmailLogOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    kind: str
    to_email: str
    subject: str
    body: str | None
    ok: bool
    error: str | None
    sent_by: str | None
    created_at: datetime
