from datetime import datetime, timezone
from uuid import UUID

from sqlmodel import Field, SQLModel


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


# The pages an administrator can write, and their titles on the website.
LEGAL_PAGES = {
    "privacy-policy": "Privacy policy",
    "legal": "Legal",
    "terms-and-conditions": "Terms and conditions",
}


class LegalPage(SQLModel, table=True):
    """The text of one legal page. No row, or no text, means not written yet."""

    __tablename__ = "legal_page"

    slug: str = Field(primary_key=True, max_length=60)
    content: str = Field(default="", max_length=60000)
    updated_by_id: UUID | None = Field(default=None, foreign_key="app_user.id")
    updated_at: datetime = Field(default_factory=utcnow)
