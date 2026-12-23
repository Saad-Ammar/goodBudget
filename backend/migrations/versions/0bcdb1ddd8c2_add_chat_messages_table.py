"""add chat messages table

Revision ID: 0bcdb1ddd8c2
Revises: ed06c3ee263d
Create Date: 2026-12-22 20:14:35.053270

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = '0bcdb1ddd8c2'
down_revision = 'ed06c3ee263d'
branch_labels = None
depends_on = None


def upgrade():
    if not sa.inspect(op.get_bind()).has_table("chat_messages"):
        op.create_table(
            'chat_messages',
            sa.Column('id', sa.Integer(), primary_key=True),
            sa.Column('user_id', sa.Integer(), nullable=False),
            sa.Column('message', sa.Text(), nullable=False),
            sa.Column('role', sa.String(length=20), nullable=False),
            sa.Column(
                'created_at',
                sa.DateTime(),
                server_default=sa.text('CURRENT_TIMESTAMP')
            ),
            sa.ForeignKeyConstraint(['user_id'], ['users.id']),
        )


def downgrade():
    if sa.inspect(op.get_bind()).has_table("chat_messages"):
        op.drop_table('chat_messages')
