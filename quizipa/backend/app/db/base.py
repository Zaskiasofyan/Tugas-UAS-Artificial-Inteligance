"""
Base database model with common fields (MySQL-compatible)
"""
from datetime import datetime

from sqlalchemy import DateTime, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    """Base model for all database models"""
    pass


class TimestampMixin:
    """Mixin to add created_at and updated_at timestamps (MySQL-compatible)"""

    created_at: Mapped[datetime] = mapped_column(
        DateTime,  # No timezone=True for MySQL compatibility
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,  # No timezone=True for MySQL compatibility
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
