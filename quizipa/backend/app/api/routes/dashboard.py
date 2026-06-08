from typing import Annotated
from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
import uuid

from app.db.session import get_db
from app.models.models import User, QuizResult, Category, Quiz, Feedback
from app.api.dependencies import get_current_user, get_student_user, get_teacher_user
from app.schemas import schemas

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/student", response_model=schemas.StudentDashboard)
def get_student_dashboard(
    current_user: Annotated[User, Depends(get_student_user)],
    db: Annotated[Session, Depends(get_db)]
):
    """Get student dashboard statistics"""
    
    # Get total points and completed quizzes
    quiz_results = db.query(QuizResult).filter(QuizResult.user_id == current_user.id).all()
    
    total_points = sum([r.score for r in quiz_results])
    quiz_completed = len(quiz_results)
    
    # For now, return some mocked/computed data
    return schemas.StudentDashboard(
        total_points=total_points,
        quiz_completed=quiz_completed,
        categories_mastered=0,
        ranking=1,
        progress_by_category=[],
        recent_activities=[]
    )


@router.get("/teacher", response_model=schemas.TeacherDashboard)
def get_teacher_dashboard(
    current_user: Annotated[User, Depends(get_teacher_user)],
    db: Annotated[Session, Depends(get_db)]
):
    """Get teacher dashboard statistics"""
    
    # Students count
    total_students = db.query(func.count(User.id)).filter(User.role == "student").scalar() or 0
    
    # Active quizzes count
    active_quizzes = db.query(func.count(Quiz.id)).scalar() or 0
    
    # Average score
    average_score = db.query(func.avg(QuizResult.score)).scalar() or 0.0
    
    # Feedbacks
    recent_feedbacks = db.query(Feedback).order_by(Feedback.created_at.desc()).limit(5).all()
    
    return schemas.TeacherDashboard(
        total_students=total_students,
        active_quizzes=active_quizzes,
        average_score=float(average_score),
        sentiment_positive=0,
        sentiment_negative=0,
        sentiment_neutral=0,
        recent_feedbacks=[schemas.Feedback.model_validate(f) for f in recent_feedbacks],
        score_by_category=[]
    )
