"""
API dependency injections
"""
from typing import Annotated

from fastapi import Depends, HTTPException, status
from jose import JWTError, jwt
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.security import decode_token
from app.db.session import get_db
from app.models.models import User


async def get_current_user(
    token: str = Depends(lambda: None),  # Will be replaced with OAuth2PasswordBearer
    db: Annotated[AsyncSession, Depends(get_db)] = None,
) -> User:
    """Get current authenticated user from token"""
    
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication token"
        )
    
    payload = decode_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token"
        )
    
    result = await db.execute(
        select(User).where(User.id == payload.sub)
    )
    user = result.scalars().first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )
    
    return user


async def get_student_user(
    current_user: Annotated[User, Depends(get_current_user)],
) -> User:
    """Ensure current user is a student"""
    if current_user.role != "student":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only students can access this resource"
        )
    return current_user


async def get_teacher_user(
    current_user: Annotated[User, Depends(get_current_user)],
) -> User:
    """Ensure current user is a teacher"""
    if current_user.role not in ["teacher", "admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only teachers can access this resource"
        )
    return current_user
