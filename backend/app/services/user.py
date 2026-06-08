"""User Service"""
from sqlalchemy.orm import Session
from typing import Optional
from app.models.user import User
from app.models.profile import Profile
from app.repositories.user import UserRepository
from app.schemas import ProfileUpdate, UserResponse
import logging

logger = logging.getLogger(__name__)


class UserService:
    """User service"""
    
    def __init__(self, db: Session):
        self.db = db
        self.user_repo = UserRepository(db)
    
    def get_user(self, user_id: int) -> Optional[User]:
        """Get user by ID"""
        return self.user_repo.get_by_id(user_id)
    
    def get_user_by_email(self, email: str) -> Optional[User]:
        """Get user by email"""
        return self.user_repo.get_by_email(email)
    
    def get_user_profile(self, user_id: int) -> Optional[Profile]:
        """Get user profile"""
        user = self.get_user(user_id)
        if user and user.profile:
            return user.profile
        return None
    
    def update_profile(self, user_id: int, profile_data: ProfileUpdate) -> Optional[Profile]:
        """Update user profile"""
        user = self.get_user(user_id)
        
        if not user:
            logger.warning(f"Profile update failed: User {user_id} not found")
            return None
        
        # Create profile if not exists
        if not user.profile:
            profile = Profile(user_id=user_id)
            self.db.add(profile)
            self.db.commit()
        
        # Update profile fields
        profile_update_data = profile_data.dict(exclude_unset=True)
        for key, value in profile_update_data.items():
            setattr(user.profile, key, value)
        
        self.db.commit()
        self.db.refresh(user.profile)
        
        logger.info(f"Profile updated for user: {user_id}")
        return user.profile
    
    def get_user_stats(self, user_id: int) -> dict:
        """Get user statistics"""
        user = self.get_user(user_id)
        
        if not user or not user.profile:
            return {}
        
        profile = user.profile
        
        return {
            "user_id": user.id,
            "username": user.username,
            "email": user.email,
            "skill_level": profile.skill_level,
            "coding_score": profile.coding_score,
            "interview_score": profile.interview_score,
            "dsa_score": profile.dsa_score,
            "current_streak": profile.current_streak,
            "longest_streak": profile.longest_streak,
            "total_problems_solved": profile.total_problems_solved,
            "total_interviews_attempted": profile.total_interviews_attempted,
        }
