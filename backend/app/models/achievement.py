"""Achievement Model"""
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from app.models.base import BaseModel


class Achievement(BaseModel):
    """User Achievements and Badges"""
    __tablename__ = "achievements"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # Badge Information
    badge_name: str = Column(String(100), nullable=False)
    badge_type: str = Column(String(50), nullable=False)
    # Types: problem_solver, interview_master, consistency_king, dsa_expert, ai_explorer
    
    description: str = Column(Text, nullable=True)
    icon_url: str = Column(String(500), nullable=True)
    
    # Achievement Details
    criteria: str = Column(Text, nullable=True)
    points: int = Column(Integer, default=0)
    is_unlocked: bool = Column(Boolean, default=False)
    unlocked_at = Column(String(100), nullable=True)
    
    # Progress towards achievement
    progress: int = Column(Integer, default=0)  # e.g., 50/100
    required: int = Column(Integer, default=100)
    
    # Relationships
    user = relationship("User", back_populates="achievements")
    
    def __repr__(self):
        return f"<Achievement(user_id={self.user_id}, badge_name={self.badge_name})>"
