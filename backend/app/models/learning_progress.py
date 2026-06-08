"""Learning Progress Model"""
from sqlalchemy import Column, Integer, String, Float, Boolean, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.models.base import BaseModel
import enum


class DifficultyLevel(str, enum.Enum):
    """Difficulty levels"""
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"


class LearningProgress(BaseModel):
    """Track user progress on DSA topics"""
    __tablename__ = "learning_progress"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    topic: str = Column(String(100), nullable=False)  # Arrays, Strings, Linked Lists, etc
    difficulty: str = Column(Enum(DifficultyLevel), default=DifficultyLevel.BEGINNER)
    
    # Progress Tracking
    problems_attempted: int = Column(Integer, default=0)
    problems_solved: int = Column(Integer, default=0)
    accuracy_percentage: float = Column(Float, default=0.0)
    average_time: float = Column(Float, default=0.0)  # in seconds
    
    # Learning
    is_completed: bool = Column(Boolean, default=False)
    theory_completed: bool = Column(Boolean, default=False)
    practice_completed: bool = Column(Boolean, default=False)
    
    # Score
    score: float = Column(Float, default=0.0)
    last_attempted_date = Column(String(100), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="learning_progress")
    
    def __repr__(self):
        return f"<LearningProgress(user_id={self.user_id}, topic={self.topic})>"
