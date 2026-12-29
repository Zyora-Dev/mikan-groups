"""Emails that let someone into the portal.

Passwords are never emailed. The person gets a one-time link to set
their own, and it stops working once used or expired.
"""

from __future__ import annotations

import hashlib
import secrets
from datetime import datetime, timedelta, timezone
from uuid import UUID

from sqlmodel import Session, select

from app.core.config import get_settings
from app.core.db import engine
from app.models.reset import PasswordReset
from app.models.user import INTERNAL_ROLES, User
from app.services import email as email_service

INVITE_DAYS = 3


def hash_token(raw: str) -> str:
    return hashlib.sha256(raw.encode()).hexdigest()


def send_access_link(user_id: UUID, *, new_account: bool) -> None:
    """Runs after the response, with its own database session."""
    with Session(engine) as session:
        user = session.get(User, user_id)
        config = email_service.get_settings_row(session)
        if not user or not user.is_active or not config.enabled or not config.notify_on_access:
            return

        now = datetime.now(timezone.utc)
        for old in session.exec(
            select(PasswordReset).where(
                PasswordReset.user_id == user.id,
                PasswordReset.used_at == None,  # noqa: E711
            )
        ).all():
            old.used_at = now
            session.add(old)

        raw = secrets.token_urlsafe(32)
        session.add(PasswordReset(
            user_id=user.id, token_hash=hash_token(raw),
            expires_at=now + timedelta(days=INVITE_DAYS),
        ))
        session.commit()

        team = user.role in INTERNAL_ROLES
        place = "Mikan team portal" if team else "Mikan client portal"
        path = "/internal/erp/team/reset" if team else "/portal/reset"
        title = f"Your {place} account is ready" if new_account else "Set a new Mikan password"
        opening = (
            f"we've created an account for you on the {place}."
            if new_account else
            f"your password for the {place} was reset by an administrator."
        )
        email_service.deliver(
            session, config, kind="access",
            to_email=user.email, to_name=user.full_name, subject=title,
            html=email_service.render(
                title,
                f"{user.full_name}, {opening} Use the button below to choose your "
                f"own password. The link works once and expires in {INVITE_DAYS} days. "
                f"Your sign-in email is {user.email}.",
                f"{get_settings().web_base_url}{path}?token={raw}",
                action="Choose your password",
                footer="You're receiving this because Mikan gave you access to its portal.",
            ),
        )
        session.commit()
