"""Resume Report Model"""
from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import BaseModel


class ResumeReport(BaseModel):
    """Resume Analysis Report"""
    __tablename__ = "resume_reports"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # Resume Information
    resume_file_url: str = Column(String(500), nullable=False)
    resume_text: str = Column(Text, nullable=True)
    
    # Scoring
    ats_score: float = Column(Float, default=0.0)
    recruiter_score: float = Column(Float, default=0.0)
    overall_score: float = Column(Float, default=0.0)
    
    # Analysis
    formatting_issues: str = Column(Text, nullable=True)
    missing_keywords: str = Column(Text, nullable=True)
    missing_skills: str = Column(Text, nullable=True)
    weak_sections: str = Column(Text, nullable=True)
    missing_projects: str = Column(Text, nullable=True)
    
    # Suggestions
    improvement_suggestions: str = Column(Text, nullable=True)
    action_items: str = Column(Text, nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="resume_reports")
    
    def __repr__(self):
        return f"<ResumeReport(user_id={self.user_id}, ats_score={self.ats_score})>"
