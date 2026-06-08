"""
API routes for quizzes (Synchronous - MySQL/pymysql)
"""
from typing import Annotated
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.models import Category, Question, Quiz, QuizResult, User
from app.api.dependencies import get_current_user
from app.schemas import schemas
from app.schemas.schemas import Category as CategorySchema, Quiz as QuizSchema, Question as QuestionSchema

router = APIRouter(prefix="/api/quiz", tags=["quiz"])


@router.get("/categories", response_model=list[CategorySchema])
def get_categories(
    db: Annotated[Session, Depends(get_db)],
):
    """Get all quiz categories"""
    categories = db.query(Category).order_by(Category.display_order).all()
    return categories


@router.get("/categories/{category_id}", response_model=CategorySchema)
def get_category(
    category_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    """Get category by ID"""
    category = db.query(Category).filter(Category.id == category_id).first()
    
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    return category


@router.get("/categories/{category_id}/questions", response_model=list[QuestionSchema])
def get_category_questions(
    category_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    """Get all questions for a category"""
    questions = db.query(Question).filter(
        Question.category_id == category_id
    ).order_by(Question.display_order).all()
    return questions

@router.get("/categories/{category_id}/quiz", response_model=QuizSchema)
def get_quiz_by_category(
    category_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    """Get quiz by category ID"""
    quiz = db.query(Quiz).filter(Quiz.category_id == category_id).first()

    if not quiz:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz not found for this category"
        )

    return quiz

@router.get("/categories/{category_id}/quiz", response_model=QuizSchema)
def get_quiz_by_category(
    category_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    quiz = db.query(Quiz).filter(Quiz.category_id == category_id).first()

    if not quiz:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz not found for this category"
        )

    return quiz



@router.get("/quizzes/{quiz_id}", response_model=QuizSchema)
def get_quiz(
    quiz_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    """Get quiz by ID"""
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
    
    if not quiz:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz not found"
        )
    return quiz


@router.post("/quizzes/{quiz_id}/submit", response_model=schemas.QuizResult)
def submit_quiz(
    quiz_id: str,
    submission: schemas.QuizSubmit,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    """Submit quiz answers"""
    if quiz_id != submission.quiz_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Quiz ID mismatch"
        )

    # Get quiz
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    # Get all questions for the quiz's category
    questions = db.query(Question).filter(
        Question.category_id == quiz.category_id
    ).all()
    
    if not questions:
        raise HTTPException(status_code=404, detail="No questions found for this quiz")
        
    correct_answers = 0
    total_questions = len(questions)
    
    question_map = {q.id: q.correct_answer for q in questions}
    
    for q_id, ans in submission.answers.items():
        if q_id in question_map and question_map[q_id] == ans:
            correct_answers += 1
            
    score = int((correct_answers / total_questions) * 100) if total_questions > 0 else 0
    
    quiz_result = QuizResult(
        id=str(uuid.uuid4()),
        user_id=current_user.id,
        quiz_id=quiz_id,
        score=score,
        correct_answers=correct_answers,
        total_questions=total_questions,
        time_spent=submission.time_spent,
        answers=submission.answers
    )
    
    db.add(quiz_result)
    db.commit()
    db.refresh(quiz_result)
    
    return quiz_result

@router.get("/student/dashboard-summary")
def get_student_dashboard_summary(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    """Get dynamic student dashboard summary"""

    results = (
        db.query(QuizResult)
        .filter(QuizResult.user_id == current_user.id)
        .order_by(QuizResult.created_at.desc())
        .all()
    )

    quiz_completed = len(results)
    total_points = sum([r.score for r in results]) * 10
    average_score = int(sum([r.score for r in results]) / quiz_completed) if quiz_completed > 0 else 0

    mastered_quiz_ids = [r.quiz_id for r in results if r.score >= 70]
    categories_mastered = 0

    if mastered_quiz_ids:
        mastered_quizzes = db.query(Quiz).filter(Quiz.id.in_(mastered_quiz_ids)).all()
        mastered_category_ids = set([q.category_id for q in mastered_quizzes])
        categories_mastered = len(mastered_category_ids)

    recent_activities = []

    for r in results[:5]:
        quiz = db.query(Quiz).filter(Quiz.id == r.quiz_id).first()
        category_name = "Quiz"

        if quiz:
            category = db.query(Category).filter(Category.id == quiz.category_id).first()
            if category:
                category_name = category.name
            else:
                category_name = quiz.name

        recent_activities.append({
            "id": r.id,
            "description": f"Selesai kuis {category_name}",
            "score": f"{r.score}/100",
            "timestamp": str(r.created_at),
        })

    progress_by_category = []

    quizzes = db.query(Quiz).all()

    for quiz in quizzes:
        category = db.query(Category).filter(Category.id == quiz.category_id).first()

        if not category:
            continue

        quiz_results = [
            r for r in results if r.quiz_id == quiz.id
        ]

        best_score = max([r.score for r in quiz_results], default=0)

        progress_by_category.append({
            "name": category.name,
            "percentage": best_score,
        })

    return {
        "total_points": total_points,
        "quiz_completed": quiz_completed,
        "categories_mastered": categories_mastered,
        "total_categories": 11,
        "ranking": 3,
        "average_score": average_score,
        "progress_by_category": progress_by_category,
        "recent_activities": recent_activities,
    }

@router.get("/results/{result_id}", response_model=schemas.QuizResult)
def get_quiz_result(
    result_id: str,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.query(QuizResult).filter(
        QuizResult.id == result_id,
        QuizResult.user_id == current_user.id
    ).first()

    if not result:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Quiz result not found"
        )

    return result
