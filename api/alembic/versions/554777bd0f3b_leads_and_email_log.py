"""leads and email log

Revision ID: 554777bd0f3b
Revises: 4073e8b37f9c
Create Date: 2026-12-29 22:03:14.345352

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
import sqlmodel


# revision identifiers, used by Alembic.
revision: str = '554777bd0f3b'
down_revision: Union[str, Sequence[str], None] = '4073e8b37f9c'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    # The settings row already exists on the server, so its new columns
    # need defaults.
    op.create_table('email_log',
    sa.Column('id', sa.Uuid(), nullable=False),
    sa.Column('kind', sqlmodel.sql.sqltypes.AutoString(length=30), nullable=False),
    sa.Column('to_email', sqlmodel.sql.sqltypes.AutoString(length=500), nullable=False),
    sa.Column('subject', sqlmodel.sql.sqltypes.AutoString(length=300), nullable=False),
    sa.Column('body', sqlmodel.sql.sqltypes.AutoString(length=10000), nullable=True),
    sa.Column('ok', sa.Boolean(), nullable=False),
    sa.Column('error', sqlmodel.sql.sqltypes.AutoString(length=500), nullable=True),
    sa.Column('sent_by', sqlmodel.sql.sqltypes.AutoString(length=150), nullable=True),
    sa.Column('created_at', sqlmodel.sql.sqltypes.UTCDateTime(), nullable=False),
    sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_email_log_created_at'), 'email_log', ['created_at'], unique=False)
    op.create_index(op.f('ix_email_log_kind'), 'email_log', ['kind'], unique=False)
    op.create_table('lead',
    sa.Column('id', sa.Uuid(), nullable=False),
    sa.Column('kind', sqlmodel.sql.sqltypes.AutoString(length=20), nullable=False),
    sa.Column('status', sqlmodel.sql.sqltypes.AutoString(length=20), nullable=False),
    sa.Column('name', sqlmodel.sql.sqltypes.AutoString(length=150), nullable=False),
    sa.Column('email', sqlmodel.sql.sqltypes.AutoString(length=254), nullable=False),
    sa.Column('phone', sqlmodel.sql.sqltypes.AutoString(length=60), nullable=True),
    sa.Column('company', sqlmodel.sql.sqltypes.AutoString(length=200), nullable=True),
    sa.Column('service', sqlmodel.sql.sqltypes.AutoString(length=200), nullable=True),
    sa.Column('project_ref', sqlmodel.sql.sqltypes.AutoString(length=200), nullable=True),
    sa.Column('message', sqlmodel.sql.sqltypes.AutoString(length=8000), nullable=True),
    sa.Column('role', sqlmodel.sql.sqltypes.AutoString(length=150), nullable=True),
    sa.Column('experience', sqlmodel.sql.sqltypes.AutoString(length=150), nullable=True),
    sa.Column('notice_period', sqlmodel.sql.sqltypes.AutoString(length=150), nullable=True),
    sa.Column('cv_path', sqlmodel.sql.sqltypes.AutoString(length=500), nullable=True),
    sa.Column('cv_filename', sqlmodel.sql.sqltypes.AutoString(length=250), nullable=True),
    sa.Column('cv_size', sa.Integer(), nullable=True),
    sa.Column('page', sqlmodel.sql.sqltypes.AutoString(length=300), nullable=True),
    sa.Column('assigned_to_id', sa.Uuid(), nullable=True),
    sa.Column('alerted_at', sqlmodel.sql.sqltypes.UTCDateTime(), nullable=True),
    sa.Column('alert_error', sqlmodel.sql.sqltypes.AutoString(length=500), nullable=True),
    sa.Column('created_at', sqlmodel.sql.sqltypes.UTCDateTime(), nullable=False),
    sa.Column('updated_at', sqlmodel.sql.sqltypes.UTCDateTime(), nullable=False),
    sa.ForeignKeyConstraint(['assigned_to_id'], ['app_user.id'], ),
    sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_lead_created_at'), 'lead', ['created_at'], unique=False)
    op.create_index(op.f('ix_lead_email'), 'lead', ['email'], unique=False)
    op.create_index(op.f('ix_lead_kind'), 'lead', ['kind'], unique=False)
    op.create_index(op.f('ix_lead_status'), 'lead', ['status'], unique=False)
    op.create_table('lead_note',
    sa.Column('id', sa.Uuid(), nullable=False),
    sa.Column('lead_id', sa.Uuid(), nullable=False),
    sa.Column('kind', sqlmodel.sql.sqltypes.AutoString(length=20), nullable=False),
    sa.Column('body', sqlmodel.sql.sqltypes.AutoString(length=8000), nullable=False),
    sa.Column('author_id', sa.Uuid(), nullable=True),
    sa.Column('author_name', sqlmodel.sql.sqltypes.AutoString(length=150), nullable=False),
    sa.Column('created_at', sqlmodel.sql.sqltypes.UTCDateTime(), nullable=False),
    sa.ForeignKeyConstraint(['author_id'], ['app_user.id'], ),
    sa.ForeignKeyConstraint(['lead_id'], ['lead.id'], ),
    sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_lead_note_lead_id'), 'lead_note', ['lead_id'], unique=False)
    op.add_column('email_settings', sa.Column('enquiry_recipients', sqlmodel.sql.sqltypes.AutoString(length=500), nullable=False, server_default='sales@mikan-groups.com, eugine@mikan-groups.com'))
    op.add_column('email_settings', sa.Column('career_recipients', sqlmodel.sql.sqltypes.AutoString(length=500), nullable=False, server_default='hrd@mikan-groups.com'))
    op.add_column('email_settings', sa.Column('notify_on_lead', sa.Boolean(), nullable=False, server_default=sa.true()))
    op.add_column('email_settings', sa.Column('lead_autoreply', sa.Boolean(), nullable=False, server_default=sa.true()))
    op.add_column('email_settings', sa.Column('notify_on_access', sa.Boolean(), nullable=False, server_default=sa.true()))
    # ### end Alembic commands ###


def downgrade() -> None:
    """Downgrade schema."""
    # ### commands auto generated by Alembic - please adjust! ###
    op.drop_column('email_settings', 'notify_on_access')
    op.drop_column('email_settings', 'lead_autoreply')
    op.drop_column('email_settings', 'notify_on_lead')
    op.drop_column('email_settings', 'career_recipients')
    op.drop_column('email_settings', 'enquiry_recipients')
    op.drop_index(op.f('ix_lead_note_lead_id'), table_name='lead_note')
    op.drop_table('lead_note')
    op.drop_index(op.f('ix_lead_status'), table_name='lead')
    op.drop_index(op.f('ix_lead_kind'), table_name='lead')
    op.drop_index(op.f('ix_lead_email'), table_name='lead')
    op.drop_index(op.f('ix_lead_created_at'), table_name='lead')
    op.drop_table('lead')
    op.drop_index(op.f('ix_email_log_kind'), table_name='email_log')
    op.drop_index(op.f('ix_email_log_created_at'), table_name='email_log')
    op.drop_table('email_log')
    # ### end Alembic commands ###
