"""
Pydantic schemas for API requests/responses
"""
from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class UserRole(str, Enum):
    """User role"""
    STUDENT = "student"
    TEACHER = "teacher"
    ADMIN = "admin"


# User Schemas
class UserBase(BaseModel):
    """Base user schema"""
    name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    role: UserRole


class UserCreate(UserBase):
    """User creation schema"""
    password: str = Field(..., min_length=8, max_length=255)


class UserUpdate(BaseModel):
    """User update schema"""
    name: Optional[str] = None
    avatar_url: Optional[str] = None


class User(UserBase):
    """User response schema"""
    id: str
    is_active: bool
    is_email_verified: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Authentication Schemas
class LoginRequest(BaseModel):
    """Login request"""
    email: EmailStr
    password: str
    role: UserRole


class TokenResponse(BaseModel):
    """Token response"""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class AuthResponse(BaseModel):
    """Full authentication response"""
    access_token: str
    user: User
    token_type: str = "bearer"


# Category Schemas
class CategoryCreate(BaseModel):
    """Category creation"""
    name: str
    description: str
    icon: Optional[str] = None
    element_count: int = 0


class Category(CategoryCreate):
    """Category response"""
    id: str
    order: int
    created_at: datetime

    class Config:
        from_attributes = True


# Question Schemas
class QuestionCreate(BaseModel):
    """Question creation"""
    category_id: str
    text: str
    options: list[str] = Field(..., min_items=4, max_items=4)
    correct_answer: str
    difficulty: str = "medium"
    explanation: Optional[str] = None


class Question(QuestionCreate):
    """Question response"""
    id: str
    order: int = 0
    created_at: datetime

    class Config:
        from_attributes = True


# Quiz Schemas
class QuizCreate(BaseModel):
    """Quiz creation"""
    category_id: str
    name: str
    description: str
    total_questions: int = 10
    time_limit: int = 600
    passing_score: int = 70


class Quiz(QuizCreate):
    """Quiz response"""
    id: str
    created_at: datetime

    class Config:
        from_attributes = True


# Quiz Result Schemas
class QuizAnswerSubmit(BaseModel):
    """Quiz answer submission"""
    question_id: str
    selected_answer: str


class QuizSubmit(BaseModel):
    """Complete quiz submission"""
    quiz_id: str
    answers: dict[str, str]
    time_spent: int


class QuizResultBase(BaseModel):
    """Base quiz result"""
    score: int
    correct_answers: int
    total_questions: int
    time_spent: int


class QuizResult(QuizResultBase):
    """Quiz result response"""
    id: str
    user_id: str
    quiz_id: str
    created_at: datetime

    class Config:
        from_attributes = True


# Feedback Schemas
class FeedbackCreate(BaseModel):
    """Feedback creation"""
    quiz_id: str
    quiz_result_id: Optional[str] = None
    comment: str
    rating: Optional[int] = None
    emotion_emoji: Optional[str] = None


class SentimentAnalysis(BaseModel):
    """Sentiment analysis result"""
    sentiment: str
    confidence: float
    emotion_breakdown: dict[str, float]
    keywords: list[str]
    recommendation: str


class Feedback(FeedbackCreate):
    """Feedback response"""
    id: str
    user_id: str
    sentiment: Optional[str] = None
    sentiment_score: Optional[float] = None
    emotion_breakdown: Optional[dict] = None
    keywords: Optional[list[str]] = None
    recommendation: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Dashboard Schemas
class StudentDashboard(BaseModel):
    """Student dashboard data"""
    total_points: int
    quiz_completed: int
    categories_mastered: int
    ranking: int
    progress_by_category: list[dict]
    recent_activities: list[dict]


class TeacherDashboard(BaseModel):
    """Teacher dashboard data"""
    total_students: int
    active_quizzes: int
    average_score: float
    sentiment_positive: int
    sentiment_negative: int
    sentiment_neutral: int
    recent_feedbacks: list[Feedback]
    score_by_category: list[dict]


# Pagination
class PaginationParams(BaseModel):
    """Pagination parameters"""
    skip: int = 0
    limit: int = 20


class PaginatedResponse(BaseModel):
    """Paginated response"""
    total: int
    skip: int
    limit: int
    data: list


# Generic Response
class SuccessResponse(BaseModel):
    """Generic success response"""
    success: bool = True
    message: str
    data: Optional[dict] = None


class ErrorResponse(BaseModel):
    """Generic error response"""
    success: bool = False
    message: str
    error: str
    detail: Optional[dict] = None
