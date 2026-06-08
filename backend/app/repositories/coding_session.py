"""Coding Session Repository"""
from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.coding_session import CodingSession
from app.repositories.base import BaseRepository


class CodingSessionRepository(BaseRepository):
    """Coding session repository"""
    
    def __init__(self, db: Session):
        super().__init__(CodingSession, db)
    
    def get_user_sessions(self, user_id: int, skip: int = 0, limit: int = 100) -> List[CodingSession]:
        """Get all coding sessions for user"""
        return self.db.query(CodingSession).filter(
            CodingSession.user_id == user_id
        ).order_by(CodingSession.created_at.desc()).offset(skip).limit(limit).all()
    
    def get_user_sessions_by_language(self, user_id: int, language: str) -> List[CodingSession]:
        """Get coding sessions for specific language"""
        return self.db.query(CodingSession).filter(
            CodingSession.user_id == user_id,
            CodingSession.language == language
        ).order_by(CodingSession.created_at.desc()).all()
    
    def get_user_average_score(self, user_id: int) -> Optional[float]:
        """Get average code analysis score for user"""
        from sqlalchemy import func
        result = self.db.query(func.avg(CodingSession.overall_score)).filter(
            CodingSession.user_id == user_id
        ).scalar()
        return result
