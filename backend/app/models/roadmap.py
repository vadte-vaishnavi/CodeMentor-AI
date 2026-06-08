"""Roadmap Model"""
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.models.base import BaseModel
import enum


class RoadmapStatus(str, enum.Enum):
    """Roadmap status"""
    ACTIVE = "active"
    COMPLETED = "completed"
    ARCHIVED = "archived"


class Roadmap(BaseModel):
    """Personalized Learning Roadmap"""
    __tablename__ = "roadmaps"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # Roadmap Details
    title: str = Column(String(255), nullable=False)
    description: str = Column(Text, nullable=True)
    
    # Roadmap Structure
    monthly_goals: str = Column(Text, nullable=False)  # JSON format
    weekly_goals: str = Column(Text, nullable=False)  # JSON format
    recommended_resources: str = Column(Text, nullable=True)  # JSON format
    recommended_projects: str = Column(Text, nullable=True)  # JSON format
    
    # Progress
    progress_percentage: int = Column(Integer, default=0)
    status: str = Column(Enum(RoadmapStatus), default=RoadmapStatus.ACTIVE)
    
    # Timeline
    duration_months: int = Column(Integer, default=12)
    start_date: str = Column(String(100), nullable=True)
    expected_end_date: str = Column(String(100), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="roadmaps")
    
    def __repr__(self):
        return f"<Roadmap(user_id={self.user_id}, title={self.title})>"
