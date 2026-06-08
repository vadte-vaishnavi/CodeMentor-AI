"""Code Analysis Service"""
from sqlalchemy.orm import Session
from typing import Optional
from app.models.coding_session import CodingSession
from app.repositories.coding_session import CodingSessionRepository
from app.utils.ai_service import GeminiAIService, OpenAIService
from app.config import settings
import json
import logging

logger = logging.getLogger(__name__)


class CodeAnalysisService:
    """Code analysis service"""
    
    def __init__(self, db: Session):
        self.db = db
        self.coding_repo = CodingSessionRepository(db)
    
    def analyze_code(self, user_id: int, code: str, language: str) -> Optional[CodingSession]:
        """Analyze code using AI"""
        try:
            # Use Gemini by default, fallback to OpenAI
            if settings.gemini_api_key:
                analysis = GeminiAIService.analyze_code(code, language)
                ai_model = "gemini"
            elif settings.openai_api_key:
                analysis = OpenAIService.analyze_code(code, language)
                ai_model = "openai"
            else:
                logger.error("No AI API key configured")
                return None
            
            # Create coding session
            session = self.coding_repo.create(
                user_id=user_id,
                code=code,
                language=language,
                overall_score=float(analysis.get("overall_score", 0)),
                complexity_rating=analysis.get("complexity_rating", "Unknown"),
                syntax_analysis=analysis.get("syntax_analysis", ""),
                logic_analysis=analysis.get("logic_analysis", ""),
                complexity_analysis=analysis.get("complexity_analysis", ""),
                best_practices=analysis.get("best_practices", ""),
                bugs_detected=analysis.get("bugs_detected", ""),
                security_issues=analysis.get("security_issues", ""),
                refactored_code=analysis.get("refactored_code", code),
                optimization_suggestions=analysis.get("optimization_suggestions", ""),
                learning_recommendations=analysis.get("learning_recommendations", ""),
                ai_model=ai_model
            )
            
            logger.info(f"Code analyzed for user: {user_id}")
            return session
            
        except Exception as e:
            logger.error(f"Code analysis error: {e}")
            return None
    
    def get_user_sessions(self, user_id: int, skip: int = 0, limit: int = 10):
        """Get user's coding sessions"""
        return self.coding_repo.get_user_sessions(user_id, skip, limit)
    
    def get_session(self, session_id: int) -> Optional[CodingSession]:
        """Get coding session"""
        return self.coding_repo.get_by_id(session_id)
    
    def get_user_average_score(self, user_id: int) -> float:
        """Get user's average code analysis score"""
        avg = self.coding_repo.get_user_average_score(user_id)
        return avg or 0.0
