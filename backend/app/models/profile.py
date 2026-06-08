"""Profile Model"""
from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import BaseModel


class Profile(BaseModel):
    """User Profile Model"""
    __tablename__ = "profiles"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True, index=True)
    
    # Skill Information
    skill_level: str = Column(String(50), default="beginner")  # beginner, intermediate, advanced, expert
    coding_score: float = Column(Float, default=0.0)
    interview_score: float = Column(Float, default=0.0)
    dsa_score: float = Column(Float, default=0.0)
    
    # Learning Information
    current_streak: int = Column(Integer, default=0)
    longest_streak: int = Column(Integer, default=0)
    total_problems_solved: int = Column(Integer, default=0)
    total_interviews_attempted: int = Column(Integer, default=0)
    
    # Career Information
    year_of_study: str = Column(String(50), nullable=True)  # 1st year, 2nd year, etc
    career_goal: str = Column(String(255), nullable=True)
    target_companies: str = Column(String(500), nullable=True)  # Comma-separated
    interests: str = Column(String(500), nullable=True)  # Comma-separated
    
    # Location & Contact
    country: str = Column(String(100), nullable=True)
    city: str = Column(String(100), nullable=True)
    state: str = Column(String(100), nullable=True)
    
    # Social
    linkedin_url: str = Column(String(500), nullable=True)
    github_username: str = Column(String(100), nullable=True)
    github_connected: bool = Column(String(50), default=False)
    
    # Relationships
    user = relationship("User", back_populates="profile")
    
    def __repr__(self):
        return f"<Profile(user_id={self.user_id}, skill_level={self.skill_level})>"
