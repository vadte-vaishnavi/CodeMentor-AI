"""GitHub Report Model"""
from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import BaseModel


class GitHubReport(BaseModel):
    """GitHub Profile Analysis Report"""
    __tablename__ = "github_reports"
    
    user_id: int = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    # GitHub Information
    github_username: str = Column(String(100), nullable=False, index=True)
    github_profile_url: str = Column(String(500), nullable=True)
    
    # Analysis Metrics
    health_score: float = Column(Float, default=0.0)
    commit_frequency: float = Column(Float, default=0.0)
    project_quality_score: float = Column(Float, default=0.0)
    contribution_score: float = Column(Float, default=0.0)
    
    # Repository Analysis
    top_languages: str = Column(String(500), nullable=True)
    total_repositories: int = Column(Integer, default=0)
    total_stars: int = Column(Integer, default=0)
    average_repo_quality: float = Column(Float, default=0.0)
    
    # Contribution Analysis
    total_commits: int = Column(Integer, default=0)
    public_repositories: int = Column(Integer, default=0)
    followers: int = Column(Integer, default=0)
    following: int = Column(Integer, default=0)
    
    # Improvement Suggestions
    improvement_suggestions: str = Column(Text, nullable=True)
    strengths: str = Column(Text, nullable=True)
    weaknesses: str = Column(Text, nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="github_reports")
    
    def __repr__(self):
        return f"<GitHubReport(user_id={self.user_id}, github_username={self.github_username})>"
