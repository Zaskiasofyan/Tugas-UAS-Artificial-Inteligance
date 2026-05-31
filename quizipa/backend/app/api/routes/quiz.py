"""
API routes for quizzes
"""
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.models.models import Category, Question, Quiz
from app.schemas.schemas import Category as CategorySchema, Quiz as QuizSchema, Question as QuestionSchema

router = APIRouter(prefix="/api/quiz", tags=["quiz"])


@router.get("/categories", response_model=list[CategorySchema])
async def get_categories(
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Get all quiz categories"""
    result = await db.execute(
        select(Category).order_by(Category.order)
    )
    categories = result.scalars().all()
    return categories


@router.get("/categories/{category_id}", response_model=CategorySchema)
async def get_category(
    category_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Get category by ID"""
    result = await db.execute(
        select(Category).where(Category.id == category_id)
    )
    category = result.scalars().first()
    
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    return category


@router.get("/categories/{category_id}/questions", response_model=list[QuestionSchema])
async def get_category_questions(
    category_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Get all questions for a category"""
    result = await db.execute(
        select(Question)
        .where(Question.category_id == category_id)
        .order_by(Question.order)
    )
    questions = result.scalars().all()
    return questions


@router.get("/quizzes/{quiz_id}", response_model=QuizSchema)
async def get_quiz(
    quiz_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    """Get quiz by ID"""
    result = await db.execute(
        select(Quiz).where(Quiz.id == quiz_id)
    )
    quiz = result.scalars().first()
    
    if not quiz:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz not found"
        )
    
    return quiz
