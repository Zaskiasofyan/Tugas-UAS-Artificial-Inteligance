"""
Database models for QUIZIPA
"""
from enum import Enum
from typing import Optional

from sqlalchemy import String, Integer, Boolean, ForeignKey, Index, JSON, Numeric, Text, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin


class UserRole(str, Enum):
    """User role enumeration"""
    STUDENT = "student"
    TEACHER = "teacher"
    ADMIN = "admin"


class DifficultyLevel(str, Enum):
    """Question difficulty level"""
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"


class SentimentType(str, Enum):
    """Sentiment classification"""
    POSITIVE = "positive"
    NEGATIVE = "negative"
    NEUTRAL = "neutral"


class User(Base, TimestampMixin):
    """User model"""
    __tablename__ = "users"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[UserRole] = mapped_column(SQLEnum(UserRole), nullable=False, default=UserRole.STUDENT)
    avatar_url: Mapped[Optional[str]] = mapped_column(String(255))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    is_email_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    
    # Relationships
    quiz_results: Mapped[list["QuizResult"]] = relationship("QuizResult", back_populates="user")
    feedbacks: Mapped[list["Feedback"]] = relationship("Feedback", back_populates="user")
    
    __table_args__ = (
        Index("idx_user_email_role", "email", "role"),
    )


class Category(Base, TimestampMixin):
    """Quiz category model"""
    __tablename__ = "categories"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    description: Mapped[str] = mapped_column(Text)
    icon: Mapped[Optional[str]] = mapped_column(String(255))
    element_count: Mapped[int] = mapped_column(Integer, default=0)
    order: Mapped[int] = mapped_column(Integer, default=0)
    
    # Relationships
    questions: Mapped[list["Question"]] = relationship("Question", back_populates="category")
    quizzes: Mapped[list["Quiz"]] = relationship("Quiz", back_populates="category")


class Question(Base, TimestampMixin):
    """Question model"""
    __tablename__ = "questions"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    category_id: Mapped[str] = mapped_column(ForeignKey("categories.id"), nullable=False, index=True)
    text: Mapped[str] = mapped_column(Text, nullable=False)
    options: Mapped[list] = mapped_column(JSON, nullable=False)  # List of 4 options
    correct_answer: Mapped[str] = mapped_column(String(255), nullable=False)
    difficulty: Mapped[DifficultyLevel] = mapped_column(SQLEnum(DifficultyLevel), default=DifficultyLevel.MEDIUM)
    explanation: Mapped[Optional[str]] = mapped_column(Text)
    order: Mapped[int] = mapped_column(Integer, default=0)
    
    # Relationships
    category: Mapped[Category] = relationship("Category", back_populates="questions")


class Quiz(Base, TimestampMixin):
    """Quiz model"""
    __tablename__ = "quizzes"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    category_id: Mapped[str] = mapped_column(ForeignKey("categories.id"), nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text)
    total_questions: Mapped[int] = mapped_column(Integer, default=10)
    time_limit: Mapped[int] = mapped_column(Integer, default=600)  # In seconds
    passing_score: Mapped[int] = mapped_column(Integer, default=70)
    
    # Relationships
    category: Mapped[Category] = relationship("Category", back_populates="quizzes")
    results: Mapped[list["QuizResult"]] = relationship("QuizResult", back_populates="quiz")


class QuizResult(Base, TimestampMixin):
    """Quiz result/score model"""
    __tablename__ = "quiz_results"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    quiz_id: Mapped[str] = mapped_column(ForeignKey("quizzes.id"), nullable=False, index=True)
    score: Mapped[int] = mapped_column(Integer, nullable=False)
    correct_answers: Mapped[int] = mapped_column(Integer, nullable=False)
    total_questions: Mapped[int] = mapped_column(Integer, nullable=False)
    time_spent: Mapped[int] = mapped_column(Integer)  # In seconds
    answers: Mapped[dict] = mapped_column(JSON)  # Store user answers
    
    # Relationships
    user: Mapped[User] = relationship("User", back_populates="quiz_results")
    quiz: Mapped[Quiz] = relationship("Quiz", back_populates="results")
    
    __table_args__ = (
        Index("idx_quiz_result_user_quiz", "user_id", "quiz_id"),
    )


class Feedback(Base, TimestampMixin):
    """Student feedback model"""
    __tablename__ = "feedbacks"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    quiz_id: Mapped[str] = mapped_column(ForeignKey("quizzes.id"), nullable=False, index=True)
    quiz_result_id: Mapped[Optional[str]] = mapped_column(ForeignKey("quiz_results.id"))
    comment: Mapped[str] = mapped_column(Text, nullable=False)
    rating: Mapped[int] = mapped_column(Integer)  # 1-5 stars
    emotion_emoji: Mapped[Optional[str]] = mapped_column(String(10))
    
    # AI Analysis
    sentiment: Mapped[Optional[SentimentType]] = mapped_column(SQLEnum(SentimentType))
    sentiment_score: Mapped[Optional[float]] = mapped_column(Numeric(3, 2))  # 0-1
    emotion_breakdown: Mapped[Optional[dict]] = mapped_column(JSON)  # Emotion distribution
    keywords: Mapped[Optional[list]] = mapped_column(JSON)  # Extracted keywords
    recommendation: Mapped[Optional[str]] = mapped_column(Text)
    
    # Relationships
    user: Mapped[User] = relationship("User", back_populates="feedbacks")
    
    __table_args__ = (
        Index("idx_feedback_user_quiz", "user_id", "quiz_id"),
    )


class Leaderboard(Base):
    """Leaderboard entry (view/summary)"""
    __tablename__ = "leaderboards"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), nullable=False, unique=True, index=True)
    total_points: Mapped[int] = mapped_column(Integer, default=0)
    quiz_completed: Mapped[int] = mapped_column(Integer, default=0)
    categories_mastered: Mapped[int] = mapped_column(Integer, default=0)
    rank: Mapped[int] = mapped_column(Integer)


class Achievement(Base, TimestampMixin):
    """Achievement/badge model"""
    __tablename__ = "achievements"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text)
    icon: Mapped[Optional[str]] = mapped_column(String(255))
    condition: Mapped[dict] = mapped_column(JSON)  # Condition to earn badge
    points_reward: Mapped[int] = mapped_column(Integer, default=50)


class AnalyticsLog(Base):
    """Analytics logging"""
    __tablename__ = "analytics_logs"
    
    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    user_id: Mapped[Optional[str]] = mapped_column(ForeignKey("users.id"), index=True)
    event_type: Mapped[str] = mapped_column(String(100), index=True)
    event_data: Mapped[dict] = mapped_column(JSON)
    timestamp: Mapped[str] = mapped_column(String(50), index=True)
