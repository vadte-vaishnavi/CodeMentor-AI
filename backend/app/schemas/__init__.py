"""Pydantic Schemas"""
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ============ Auth Schemas ============

class UserRegister(BaseModel):
    """User registration schema"""
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=8)
    first_name: Optional[str] = None
    last_name: Optional[str] = None


class UserLogin(BaseModel):
    """User login schema"""
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    """Token response schema"""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class UserResponse(BaseModel):
    """User response schema"""
    id: int
    email: str
    username: str
    first_name: Optional[str]
    last_name: Optional[str]
    is_active: bool
    is_verified: bool
    role: str
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ Profile Schemas ============

class ProfileUpdate(BaseModel):
    """Update profile schema"""
    skill_level: Optional[str] = None
    year_of_study: Optional[str] = None
    career_goal: Optional[str] = None
    interests: Optional[str] = None
    country: Optional[str] = None
    city: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_username: Optional[str] = None


class ProfileResponse(BaseModel):
    """Profile response schema"""
    id: int
    user_id: int
    skill_level: str
    coding_score: float
    interview_score: float
    current_streak: int
    total_problems_solved: int
    career_goal: Optional[str]
    linkedin_url: Optional[str]
    github_username: Optional[str]
    
    class Config:
        from_attributes = True


# ============ Coding Session Schemas ============

class CodeAnalysisRequest(BaseModel):
    """Code analysis request schema"""
    code: str
    language: str


class CodeAnalysisResponse(BaseModel):
    """Code analysis response schema"""
    id: int
    overall_score: float
    complexity_rating: str
    syntax_analysis: Optional[str]
    logic_analysis: Optional[str]
    bugs_detected: Optional[str]
    security_issues: Optional[str]
    refactored_code: Optional[str]
    optimization_suggestions: Optional[str]
    learning_recommendations: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ Interview Session Schemas ============

class InterviewStartRequest(BaseModel):
    """Start interview request"""
    interview_type: str
    difficulty: str = "medium"


class InterviewAnswerRequest(BaseModel):
    """Submit interview answer"""
    answer: str
    question_index: int


class InterviewResponse(BaseModel):
    """Interview session response"""
    id: int
    interview_type: str
    overall_score: float
    communication_score: float
    accuracy_score: float
    technical_depth_score: float
    problem_solving_score: float
    feedback: Optional[str]
    strengths: Optional[str]
    areas_for_improvement: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ DSA Learning Schemas ============

class LearningProgressResponse(BaseModel):
    """Learning progress response"""
    id: int
    user_id: int
    topic: str
    difficulty: str
    problems_attempted: int
    problems_solved: int
    accuracy_percentage: float
    is_completed: bool
    score: float
    
    class Config:
        from_attributes = True


class DSATopicRequest(BaseModel):
    """DSA topic update request"""
    problems_attempted: int
    problems_solved: int
    accuracy_percentage: float


# ============ Chat Schemas ============

class ChatMessageRequest(BaseModel):
    """Chat message request"""
    message: str
    category: str


class ChatResponse(BaseModel):
    """Chat response"""
    id: int
    user_id: int
    title: str
    category: str
    message_count: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ Roadmap Schemas ============

class RoadmapCreateRequest(BaseModel):
    """Create roadmap request"""
    year_of_study: str
    career_goal: str
    current_skills: str
    target_companies: str


class RoadmapResponse(BaseModel):
    """Roadmap response"""
    id: int
    user_id: int
    title: str
    progress_percentage: int
    status: str
    monthly_goals: str
    weekly_goals: str
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ Resume Schemas ============

class ResumeAnalysisResponse(BaseModel):
    """Resume analysis response"""
    id: int
    ats_score: float
    recruiter_score: float
    overall_score: float
    formatting_issues: Optional[str]
    missing_keywords: Optional[str]
    improvement_suggestions: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ GitHub Schemas ============

class GitHubAnalysisResponse(BaseModel):
    """GitHub analysis response"""
    id: int
    github_username: str
    health_score: float
    commit_frequency: float
    project_quality_score: float
    total_repositories: int
    top_languages: Optional[str]
    improvement_suggestions: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ Leaderboard Schemas ============

class LeaderboardResponse(BaseModel):
    """Leaderboard response"""
    id: int
    user_id: int
    global_rank: int
    total_score: float
    coding_score: float
    interview_score: float
    learning_streak: int
    
    class Config:
        from_attributes = True
