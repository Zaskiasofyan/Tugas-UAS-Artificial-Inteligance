from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
import uuid

from app.db.session import get_db
from app.models.models import User, Feedback, SentimentType
from app.api.dependencies import get_current_user
from app.schemas import schemas
from app.ai.analyzer import SentimentAnalyzer

router = APIRouter(prefix="/api/feedback", tags=["feedback"])

# Initialize sentiment analyzer
sentiment_analyzer = SentimentAnalyzer()


@router.post("/", response_model=schemas.Feedback)
def submit_feedback(
    feedback_in: schemas.FeedbackCreate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)]
):
    """Submit student feedback with sentiment analysis"""
    
    # Analyze sentiment
    sentiment_result = sentiment_analyzer.analyze_with_emotions(feedback_in.comment)
    
    # Map sentiment string to enum
    sentiment_enum = SentimentType[sentiment_result['sentiment'].upper()]
    
    feedback = Feedback(
        id=str(uuid.uuid4()),
        user_id=current_user.id,
        quiz_id=feedback_in.quiz_id,
        quiz_result_id=feedback_in.quiz_result_id,
        comment=feedback_in.comment,
        rating=feedback_in.rating,
        emotion_emoji=feedback_in.emotion_emoji,
        sentiment=sentiment_enum,
        sentiment_score=sentiment_result['confidence'],
        emotion_breakdown=sentiment_result['emotion_breakdown'],
        keywords=sentiment_result['keywords'],
        recommendation=sentiment_result['recommendation']
    )
    
    db.add(feedback)
    db.commit()
    db.refresh(feedback)
    
    return schemas.Feedback.model_validate(feedback)

