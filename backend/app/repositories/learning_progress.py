"""Learning Progress Repository"""
from sqlalchemy.orm import Session
from typing import Optional, List
from app.models.learning_progress import LearningProgress
from app.repositories.base import BaseRepository


class LearningProgressRepository(BaseRepository):
    """Learning progress repository"""
    
    def __init__(self, db: Session):
        super().__init__(LearningProgress, db)
    
    def get_user_progress(self, user_id: int, skip: int = 0, limit: int = 100) -> List[LearningProgress]:
        """Get all learning progress for a user"""
        return self.db.query(LearningProgress).filter(
            LearningProgress.user_id == user_id
        ).offset(skip).limit(limit).all()
    
    def get_user_topic_progress(self, user_id: int, topic: str) -> Optional[LearningProgress]:
        """Get progress on a specific topic"""
        return self.db.query(LearningProgress).filter(
            LearningProgress.user_id == user_id,
            LearningProgress.topic == topic
        ).first()
    
    def get_completed_topics(self, user_id: int) -> List[LearningProgress]:
        """Get all completed topics for user"""
        return self.db.query(LearningProgress).filter(
            LearningProgress.user_id == user_id,
            LearningProgress.is_completed == True
        ).all()
    
    def get_user_difficulty_progress(self, user_id: int, difficulty: str):
        """Get progress at specific difficulty level"""
        return self.db.query(LearningProgress).filter(
            LearningProgress.user_id == user_id,
            LearningProgress.difficulty == difficulty
        ).all()
