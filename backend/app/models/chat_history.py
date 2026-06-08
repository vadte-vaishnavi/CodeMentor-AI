"""Chat History Model"""
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.models.base import BaseModel
import enum


class DoubtCategory(str, enum.Enum):
    """Doubt categories"""
    PROGRAMMING = "programming"
    DSA = "dsa"
    WEB_DEVELOPMENT = "web_development"
    AIML = "aiml"
    DATABASE = "database"
    SYSTEM_DESIGN = "system_design"
    CAREER = "career"


class ChatHistory(BaseModel):
    """AI Doubt Solver Chat History"""
    __tablename__ = "chat_history"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # Chat Information
    title: str = Column(String(255), nullable=False)
    category: str = Column(Enum(DoubtCategory), nullable=False)
    
    # Conversation
    messages: str = Column(Text, nullable=False)  # JSON format
    
    # Meta
    message_count: int = Column(Integer, default=0)
    is_bookmarked: bool = Column(String(50), default=False)
    ai_model_used: str = Column(String(50), default="gemini")
    
    # Relationships
    user = relationship("User", back_populates="chat_history")
    
    def __repr__(self):
        return f"<ChatHistory(user_id={self.user_id}, title={self.title})>"
