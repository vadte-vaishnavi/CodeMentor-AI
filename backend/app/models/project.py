"""Project Model"""
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.models.base import BaseModel
import enum


class ProjectCategory(str, enum.Enum):
    """Project categories"""
    WEB_DEV = "web_development"
    AIML = "aiml"
    FULL_STACK = "full_stack"
    CYBER_SECURITY = "cyber_security"
    DATA_SCIENCE = "data_science"


class Project(BaseModel):
    """Project Recommendations"""
    __tablename__ = "projects"
    
    # Project Information
    title: str = Column(String(255), nullable=False)
    description: str = Column(Text, nullable=False)
    category: str = Column(Enum(ProjectCategory), nullable=False)
    difficulty: str = Column(String(50), default="intermediate")
    
    # Project Details
    tech_stack: str = Column(String(500), nullable=False)
    estimated_duration_hours: int = Column(Integer, default=40)
    learning_outcomes: str = Column(Text, nullable=True)
    resources: str = Column(Text, nullable=True)
    
    # Recommendation
    recommendation_count: int = Column(Integer, default=0)
    completed_count: int = Column(Integer, default=0)
    rating: float = Column(Float, default=0.0)
    
    # Metadata
    github_url: str = Column(String(500), nullable=True)
    video_url: str = Column(String(500), nullable=True)
    
    def __repr__(self):
        return f"<Project(title={self.title}, category={self.category})>"
