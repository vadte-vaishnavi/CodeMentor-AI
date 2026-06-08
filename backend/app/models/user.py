"""User Model"""
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Enum, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import enum

from app.models.base import BaseModel


class UserRole(str, enum.Enum):
    """User roles"""
    STUDENT = "student"
    MENTOR = "mentor"
    ADMIN = "admin"


class User(BaseModel):
    """User Model"""
    __tablename__ = "users"
    
    email: str = Column(String(255), unique=True, nullable=False, index=True)
    username: str = Column(String(100), unique=True, nullable=False, index=True)
    password_hash: str = Column(String(255), nullable=False)
    first_name: str = Column(String(100), nullable=True)
    last_name: str = Column(String(100), nullable=True)
    is_active: bool = Column(Boolean, default=True, nullable=False)
    is_verified: bool = Column(Boolean, default=False, nullable=False)
    role: str = Column(Enum(UserRole), default=UserRole.STUDENT, nullable=False)
    
    # OAuth
    google_id: str = Column(String(255), unique=True, nullable=True)
    github_id: str = Column(String(255), unique=True, nullable=True)
    
    # Profile
    profile_picture: str = Column(String(500), nullable=True)
    bio: str = Column(Text, nullable=True)
    phone: str = Column(String(20), nullable=True)
    
    # Verification
    email_verification_token: str = Column(String(255), nullable=True)
    email_verified_at: DateTime = Column(DateTime(timezone=True), nullable=True)
    password_reset_token: str = Column(String(255), nullable=True)
    password_reset_expires: DateTime = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    profile = relationship("Profile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    learning_progress = relationship("LearningProgress", back_populates="user", cascade="all, delete-orphan")
    coding_sessions = relationship("CodingSession", back_populates="user", cascade="all, delete-orphan")
    interview_sessions = relationship("InterviewSession", back_populates="user", cascade="all, delete-orphan")
    roadmaps = relationship("Roadmap", back_populates="user", cascade="all, delete-orphan")
    achievements = relationship("Achievement", back_populates="user", cascade="all, delete-orphan")
    leaderboard = relationship("Leaderboard", back_populates="user", uselist=False, cascade="all, delete-orphan")
    chat_history = relationship("ChatHistory", back_populates="user", cascade="all, delete-orphan")
    resume_reports = relationship("ResumeReport", back_populates="user", cascade="all, delete-orphan")
    github_reports = relationship("GitHubReport", back_populates="user", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<User(id={self.id}, email={self.email}, username={self.username})>"
