"""
API routes for authentication
"""
from datetime import timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    get_password_hash,
    verify_password,
)
from app.db.session import get_db
from app.models.models import User
from app.schemas.schemas import (
    AuthResponse,
    LoginRequest,
    User as UserSchema,
    UserCreate,
)
import uuid

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=AuthResponse)
async def register(
    user_create: UserCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Register a new user"""
    
    # Check if user already exists
    result = await db.execute(
        select(User).where(User.email == user_create.email)
    )
    if result.scalars().first():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new user
    user = User(
        id=str(uuid.uuid4()),
        name=user_create.name,
        email=user_create.email,
        hashed_password=get_password_hash(user_create.password),
        role=user_create.role,
    )
    
    db.add(user)
    await db.commit()
    await db.refresh(user)
    
    # Generate tokens
    access_token = create_access_token(
        subject=user.id,
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return AuthResponse(
        access_token=access_token,
        user=UserSchema.model_validate(user),
    )


@router.post("/login", response_model=AuthResponse)
async def login(
    login_request: LoginRequest,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Login user"""
    
    # Find user by email
    result = await db.execute(
        select(User).where(User.email == login_request.email)
    )
    user = result.scalars().first()
    
    if not user or not verify_password(login_request.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    if user.role != login_request.role:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User role mismatch"
        )
    
    # Generate tokens
    access_token = create_access_token(
        subject=user.id,
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return AuthResponse(
        access_token=access_token,
        user=UserSchema.model_validate(user),
    )


@router.get("/verify/{token}")
async def verify_email(
    token: str,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Verify email (placeholder)"""
    return {"message": "Email verification feature coming soon"}


@router.post("/refresh", response_model=AuthResponse)
async def refresh_token(
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Refresh access token (placeholder)"""
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Refresh token endpoint not yet implemented"
    )
