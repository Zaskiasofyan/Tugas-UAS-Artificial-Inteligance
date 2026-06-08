"""
AI and NLP utilities for QUIZIPA
"""
from typing import Optional, Dict, List, Tuple
from dataclasses import dataclass

from app.core.config import settings


@dataclass
class SentimentResult:
    """Sentiment analysis result"""
    sentiment: str
    confidence: float
    emotion_breakdown: Dict[str, float]
    keywords: List[str]
    recommendation: str


class SimpleSentimentAnalyzer:
    """Simple lexicon-based sentiment analyzer (fallback when BERT is not available)"""
    
    POSITIVE_WORDS = [
        "good", "easy", "fun", "understand", "helpful", "great", "excellent", "amazing",
        "wonderful", "fantastic", "brilliant", "perfect", "awesome", "loved", "best",
        "bagus", "mudah", "menyenangkan", "paham", "membantu", "hebat", "luar biasa",
        "mantap", "keren", "senang", "bahagia", "gembira"
    ]
    
    NEGATIVE_WORDS = [
        "difficult", "confusing", "do not understand", "bad", "hard", "boring", "terrible",
        "awful", "horrible", "poor", "worst", "hate", "dislike",
        "sulit", "susah", "membingungkan", "buruk", "jelek", "tidak paham", "membosankan",
        "frustrasi", "kesal", "marah", "bingung", "rumit"
    ]
    
    EMOTIONS = {
        'happy': POSITIVE_WORDS,
        'sad': NEGATIVE_WORDS,
        'confused': ['confusing', 'confused', 'unclear', 'bingung', 'membingungkan'],
        'frustrated': ['difficult', 'hard', 'frustrat', 'kesal', 'marah'],
        'neutral': ['ok', 'okay', 'average', 'biasa', 'lumayan', 'cukup'],
    }
    
    @staticmethod
    def analyze(text: str) -> Tuple[str, float]:
        """Analyze sentiment from text using lexicon"""
        text_lower = text.lower()
        
        positive_count = sum(1 for word in SimpleSentimentAnalyzer.POSITIVE_WORDS if word in text_lower)
        negative_count = sum(1 for word in SimpleSentimentAnalyzer.NEGATIVE_WORDS if word in text_lower)
        
        if positive_count > negative_count:
            return "positive", min(0.95, 0.6 + (positive_count * 0.1))
        elif negative_count > positive_count:
            return "negative", min(0.95, 0.6 + (negative_count * 0.1))
        else:
            return "neutral", 0.5
    
    @staticmethod
    def analyze_emotions(text: str) -> Dict[str, float]:
        """Analyze emotion breakdown from text"""
        text_lower = text.lower()
        emotion_scores = {emotion: 0 for emotion in SimpleSentimentAnalyzer.EMOTIONS.keys()}
        
        for emotion, keywords in SimpleSentimentAnalyzer.EMOTIONS.items():
            count = sum(1 for keyword in keywords if keyword in text_lower)
            emotion_scores[emotion] = count
        
        total = sum(emotion_scores.values())
        if total > 0:
            emotion_scores = {k: v / total for k, v in emotion_scores.items()}
        else:
            emotion_scores = {emotion: 0.2 for emotion in emotion_scores.keys()}
        
        return emotion_scores


class SentimentAnalyzer:
    """Main sentiment analyzer - uses simple fallback method"""
    
    def __init__(self):
        """Initialize sentiment analyzer"""
        self.analyzer = SimpleSentimentAnalyzer()
        print("✓ Using SimpleSentimentAnalyzer for sentiment analysis")
    
    def analyze(self, text: str) -> Tuple[str, float]:
        """Analyze sentiment using simple lexicon method"""
        if not text or len(text.strip()) < 3:
            return "neutral", 0.5
        
        try:
            return self.analyzer.analyze(text)
        except Exception as e:
            print(f"Error in sentiment analysis: {e}")
            return "neutral", 0.5
    
    def analyze_with_emotions(self, text: str) -> Dict[str, any]:
        """Analyze sentiment with emotion breakdown"""
        if not text or len(text.strip()) < 3:
            return {
                "sentiment": "neutral",
                "confidence": 0.5,
                "emotion_breakdown": self.analyzer.analyze_emotions(""),
                "recommendation": "Please provide more detailed feedback"
            }
        
        try:
            sentiment, confidence = self.analyzer.analyze(text)
            emotions = self.analyzer.analyze_emotions(text)
            
            # Generate recommendation based on sentiment
            if sentiment == "positive":
                recommendation = "Great! Keep up the momentum and continue learning."
            elif sentiment == "negative":
                recommendation = "Let's work on improving your understanding. Don't hesitate to ask for help!"
            else:
                recommendation = "Your feedback is valuable. Please share more details to help us improve."
            
            return {
                "sentiment": sentiment,
                "confidence": confidence,
                "emotion_breakdown": emotions,
                "recommendation": recommendation,
                "keywords": self._extract_keywords(text)
            }
        except Exception as e:
            print(f"Error in sentiment analysis: {e}")
            return {
                "sentiment": "neutral",
                "confidence": 0.5,
                "emotion_breakdown": self.analyzer.analyze_emotions(""),
                "recommendation": "An error occurred. Please try again."
            }
    
    @staticmethod
    def _extract_keywords(text: str) -> List[str]:
        """Extract keywords from text (simple method)"""
        words = text.lower().split()
        keywords = [w.strip('.,!?') for w in words if len(w) > 3]
        return list(set(keywords))[:5]  # Return top 5 unique keywords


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
