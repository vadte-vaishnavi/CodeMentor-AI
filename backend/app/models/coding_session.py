"""Coding Session Model"""
from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey, Enum, JSON
from sqlalchemy.orm import relationship
from app.models.base import BaseModel
import enum


class LanguageType(str, enum.Enum):
    """Programming languages supported"""
    PYTHON = "python"
    JAVASCRIPT = "javascript"
    JAVA = "java"
    CPP = "cpp"
    C = "c"


class CodingSession(BaseModel):
    """AI Code Analysis Session"""
    __tablename__ = "coding_sessions"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # Code Information
    code: str = Column(Text, nullable=False)
    language: str = Column(Enum(LanguageType), nullable=False)
    
    # AI Analysis Results
    overall_score: float = Column(Float, default=0.0)  # 0-100
    complexity_rating: str = Column(String(50), nullable=True)
    
    # Analysis Components
    syntax_analysis: str = Column(Text, nullable=True)
    logic_analysis: str = Column(Text, nullable=True)
    complexity_analysis: str = Column(Text, nullable=True)
    best_practices: str = Column(Text, nullable=True)
    bugs_detected: str = Column(Text, nullable=True)
    security_issues: str = Column(Text, nullable=True)
    
    # Refactored Code
    refactored_code: str = Column(Text, nullable=True)
    optimization_suggestions: str = Column(Text, nullable=True)
    learning_recommendations: str = Column(Text, nullable=True)
    
    # AI Model Used
    ai_model: str = Column(String(50), default="gemini")  # gemini or openai
    
    # Relationships
    user = relationship("User", back_populates="coding_sessions")
    
    def __repr__(self):
        return f"<CodingSession(user_id={self.user_id}, language={self.language})>"
