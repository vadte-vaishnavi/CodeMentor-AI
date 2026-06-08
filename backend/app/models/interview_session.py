"""Interview Session Model"""
from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.models.base import BaseModel
import enum


class InterviewType(str, enum.Enum):
    """Interview types"""
    DSA = "dsa"
    FRONTEND = "frontend"
    BACKEND = "backend"
    JAVA = "java"
    PYTHON = "python"
    SYSTEM_DESIGN = "system_design"


class InterviewSession(BaseModel):
    """AI Interview Simulation Session"""
    __tablename__ = "interview_sessions"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # Interview Type
    interview_type: str = Column(Enum(InterviewType), nullable=False)
    difficulty: str = Column(String(50), default="medium")
    
    # Questions and Answers
    questions: str = Column(Text, nullable=False)  # JSON format
    answers: str = Column(Text, nullable=False)  # JSON format
    
    # Scoring
    communication_score: float = Column(Float, default=0.0)
    accuracy_score: float = Column(Float, default=0.0)
    technical_depth_score: float = Column(Float, default=0.0)
    problem_solving_score: float = Column(Float, default=0.0)
    overall_score: float = Column(Float, default=0.0)
    
    # Feedback
    feedback: str = Column(Text, nullable=True)
    strengths: str = Column(Text, nullable=True)
    areas_for_improvement: str = Column(Text, nullable=True)
    
    # Status
    status: str = Column(String(50), default="completed")  # in_progress, completed
    duration_minutes: int = Column(Integer, default=0)
    
    # Relationships
    user = relationship("User", back_populates="interview_sessions")
    
    def __repr__(self):
        return f"<InterviewSession(user_id={self.user_id}, interview_type={self.interview_type})>"
