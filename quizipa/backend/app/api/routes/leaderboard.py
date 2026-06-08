from typing import Annotated
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.models import User, QuizResult
from app.schemas import schemas

router = APIRouter(prefix="/api/leaderboard", tags=["leaderboard"])


@router.get("/")
def get_leaderboard(
    db: Annotated[Session, Depends(get_db)]
):
    """Get student leaderboard"""
    
    # Fetch all students
    students = db.query(User).filter(User.role == "student").all()
    
    leaderboard = []
    for student in students:
        quiz_results = db.query(QuizResult).filter(QuizResult.user_id == student.id).all()
        
        total_points = sum([r.score for r in quiz_results])
        leaderboard.append({
            "id": student.id,
            "name": student.name,
            "avatar_url": student.avatar_url,
            "total_points": total_points,
            "quiz_completed": len(quiz_results)
        })
        
    leaderboard.sort(key=lambda x: x["total_points"], reverse=True)
    
    # Add rank
    for i, item in enumerate(leaderboard):
        item["rank"] = i + 1
        
    return leaderboard
