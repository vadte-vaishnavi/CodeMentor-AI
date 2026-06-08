"""Leaderboard Model"""
from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import BaseModel


class Leaderboard(BaseModel):
    """Global Leaderboard Rankings"""
    __tablename__ = "leaderboard"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True, index=True)
    
    # Ranking Metrics
    coding_score: float = Column(Float, default=0.0)
    interview_score: float = Column(Float, default=0.0)
    consistency_score: float = Column(Float, default=0.0)
    learning_streak: int = Column(Integer, default=0)
    
    # Total Score
    total_score: float = Column(Float, default=0.0)
    
    # Ranking
    global_rank: int = Column(Integer, default=0)
    previous_rank: int = Column(Integer, default=0)
    
    # Time Period
    time_period: str = Column(String(50), default="all_time")  # weekly, monthly, all_time
    
    # Relationships
    user = relationship("User", back_populates="leaderboard")
    
    def __repr__(self):
        return f"<Leaderboard(user_id={self.user_id}, rank={self.global_rank})>"
