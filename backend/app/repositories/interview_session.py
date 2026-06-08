"""Interview Session Repository"""
from sqlalchemy.orm import Session
from typing import List
from app.models.interview_session import InterviewSession
from app.repositories.base import BaseRepository


class InterviewSessionRepository(BaseRepository):
    """Interview session repository"""
    
    def __init__(self, db: Session):
        super().__init__(InterviewSession, db)
    
    def get_user_interviews(self, user_id: int, skip: int = 0, limit: int = 100) -> List[InterviewSession]:
        """Get all interview sessions for user"""
        return self.db.query(InterviewSession).filter(
            InterviewSession.user_id == user_id
        ).order_by(InterviewSession.created_at.desc()).offset(skip).limit(limit).all()
    
    def get_user_interviews_by_type(self, user_id: int, interview_type: str) -> List[InterviewSession]:
        """Get interviews of specific type"""
        return self.db.query(InterviewSession).filter(
            InterviewSession.user_id == user_id,
            InterviewSession.interview_type == interview_type
        ).order_by(InterviewSession.created_at.desc()).all()
    
    def get_user_average_interview_score(self, user_id: int) -> float:
        """Get average interview score"""
        from sqlalchemy import func
        result = self.db.query(func.avg(InterviewSession.overall_score)).filter(
            InterviewSession.user_id == user_id
        ).scalar()
        return result or 0.0
