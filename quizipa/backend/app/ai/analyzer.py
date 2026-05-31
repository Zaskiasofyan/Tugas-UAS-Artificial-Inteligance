"""
AI and NLP utilities for QUIZIPA
"""
import asyncio
from typing import Optional, Dict, List
from dataclasses import dataclass

import numpy as np
from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
from sklearn.feature_extraction.text import TfidfVectorizer

from app.core.config import settings


@dataclass
class SentimentResult:
    """Sentiment analysis result"""
    sentiment: str
    confidence: float
    emotion_breakdown: Dict[str, float]
    keywords: List[str]
    recommendation: str


class LexiconEmotionAnalyzer:
    """Lexicon-based emotion detection"""
    
    EMOTIONS = {
        'happy': ['senang', 'bahagia', 'gembira', 'seru', 'menyenangkan', 'keren', 'mantap', 'luar biasa'],
        'sad': ['sedih', 'kecewa', 'jelek', 'buruk', 'sial', 'boseang'],
        'confused': ['bingung', 'kebingungan', 'tidak mengerti', 'sulit', 'rumit', 'unclear'],
        'frustrated': ['frustrasi', 'kesal', 'marah', 'membosankan', 'jelek', 'terlalu sulit'],
        'neutral': ['biasa', 'ok', 'lumayan', 'cukup', 'standar'],
    }
    
    @staticmethod
    def analyze(text: str) -> Dict[str, float]:
        """Analyze emotion from text using lexicon"""
        text_lower = text.lower()
        emotion_scores = {emotion: 0 for emotion in LexiconEmotionAnalyzer.EMOTIONS.keys()}
        
        # Count emotion keywords
        for emotion, keywords in LexiconEmotionAnalyzer.EMOTIONS.items():
            count = sum(1 for keyword in keywords if keyword in text_lower)
            emotion_scores[emotion] = count
        
        # Normalize scores
        total = sum(emotion_scores.values())
        if total > 0:
            emotion_scores = {k: v / total for k, v in emotion_scores.items()}
        else:
            emotion_scores = {emotion: 0.2 for emotion in emotion_scores.keys()}
        
        return emotion_scores


class BERTSentimentAnalyzer:
    """BERT-based sentiment analysis"""
    
    def __init__(self):
        """Initialize BERT model"""
        self.model_name = "nlptown/bert-base-multilingual-uncased-sentiment"
        try:
            self.pipe = pipeline(
                "sentiment-analysis",
                model=self.model_name,
                device=-1  # CPU
            )
        except Exception as e:
            print(f"Warning: Could not load BERT model: {e}")
            self.pipe = None
    
    async def analyze(self, text: str) -> tuple[str, float]:
        """Analyze sentiment using BERT"""
        if not self.pipe or len(text) < 5:
            return "neutral", 0.5
        
        try:
            # Run in thread pool to avoid blocking
            loop = asyncio.get_event_loop()
            result = await loop.run_in_executor(
                None,
                lambda: self.pipe(text[:512])[0]  # Limit to 512 tokens
            )
            
            label = result['label'].lower()
            score = result['score']
            
            # Map labels to our sentiment types
            if 'positive' in label:
                sentiment = 'positive'
            elif 'negative' in label:
                sentiment = 'negative'
            else:
                sentiment = 'neutral'
            
            return sentiment, float(score)
        except Exception as e:
            print(f"Error in BERT analysis: {e}")
            return "neutral", 0.5


class KeywordExtractor:
    """Extract keywords from text"""
    
    @staticmethod
    def extract(text: str, n_keywords: int = 5) -> List[str]:
        """Extract top keywords using TF-IDF"""
        try:
            vectorizer = TfidfVectorizer(
                max_features=n_keywords,
                ngram_range=(1, 2),
                stop_words='english',
                language='english'
            )
            
            # Simple tokenization for Indonesian
            words = text.lower().split()
            
            # Filter common stop words
            stop_words = {'dan', 'atau', 'yang', 'di', 'ke', 'untuk', 'dari', 'adalah', 'ini', 'itu'}
            keywords = [w for w in words if w not in stop_words and len(w) > 3]
            
            return keywords[:n_keywords]
        except:
            return []


class AIAnalyzer:
    """Main AI analyzer orchestrator"""
    
    def __init__(self):
        """Initialize all analyzers"""
        self.lexicon_analyzer = LexiconEmotionAnalyzer()
        self.bert_analyzer = BERTSentimentAnalyzer()
        self.keyword_extractor = KeywordExtractor()
    
    async def analyze_feedback(self, comment: str, emoji: Optional[str] = None) -> SentimentResult:
        """Comprehensive feedback analysis"""
        
        # Lexicon emotion analysis
        emotion_breakdown = self.lexicon_analyzer.analyze(comment)
        
        # BERT sentiment analysis
        sentiment, confidence = await self.bert_analyzer.analyze(comment)
        
        # Keyword extraction
        keywords = self.keyword_extractor.extract(comment)
        
        # Generate recommendation
        recommendation = self._generate_recommendation(
            sentiment,
            emotion_breakdown,
            confidence
        )
        
        return SentimentResult(
            sentiment=sentiment,
            confidence=confidence,
            emotion_breakdown=emotion_breakdown,
            keywords=keywords,
            recommendation=recommendation
        )
    
    @staticmethod
    def _generate_recommendation(
        sentiment: str,
        emotion_breakdown: Dict[str, float],
        confidence: float
    ) -> str:
        """Generate learning recommendation"""
        
        dominant_emotion = max(emotion_breakdown.items(), key=lambda x: x[1])[0]
        
        recommendations = {
            'positive': {
                'happy': "Great! You're enjoying the course. Keep up the momentum!",
                'neutral': "You're doing okay. Try to engage more with the material.",
                'sad': "You seem to be struggling. We recommend reviewing the basics.",
                'confused': "Some concepts are unclear. Let's focus on fundamentals first.",
                'frustrated': "Don't give up! Try our AI-powered hints and explanations.",
            },
            'negative': {
                'happy': "Something about this quiz made you happy despite the score!",
                'neutral': "The material might need more focus. Try the simpler questions first.",
                'sad': "We're sorry you're feeling down. Let's improve together!",
                'confused': "The confusion is understandable. Review the category material before retrying.",
                'frustrated': "Frustration is normal when learning. Take a break and try again!",
            },
            'neutral': {
                'happy': "You're satisfied. Challenge yourself with harder questions!",
                'neutral': "Good effort. You're progressing steadily.",
                'sad': "You can do better. Our tutors are ready to help.",
                'confused': "Clarity will come with practice. Keep learning!",
                'frustrated': "Patience is key. Each attempt makes you stronger.",
            }
        }
        
        return recommendations.get(sentiment, {}).get(dominant_emotion, "Great job learning chemistry!")


# Global AI analyzer instance
_ai_analyzer = None


def get_ai_analyzer() -> AIAnalyzer:
    """Get or create global AI analyzer"""
    global _ai_analyzer
    if _ai_analyzer is None:
        _ai_analyzer = AIAnalyzer()
    return _ai_analyzer
