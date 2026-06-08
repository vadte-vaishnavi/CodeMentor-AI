"""User Repository"""
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import Optional
from app.models.user import User
from app.repositories.base import BaseRepository


class UserRepository(BaseRepository):
    """User repository for database operations"""
    
    def __init__(self, db: Session):
        super().__init__(User, db)
    
    def get_by_email(self, email: str) -> Optional[User]:
        """Get user by email"""
        return self.db.query(User).filter(User.email == email).first()
    
    def get_by_username(self, username: str) -> Optional[User]:
        """Get user by username"""
        return self.db.query(User).filter(User.username == username).first()
    
    def get_by_google_id(self, google_id: str) -> Optional[User]:
        """Get user by Google ID"""
        return self.db.query(User).filter(User.google_id == google_id).first()
    
    def get_by_github_id(self, github_id: str) -> Optional[User]:
        """Get user by GitHub ID"""
        return self.db.query(User).filter(User.github_id == github_id).first()
    
    def get_active_users(self, skip: int = 0, limit: int = 100):
        """Get active users"""
        return self.db.query(User).filter(User.is_active == True).offset(skip).limit(limit).all()
    
    def get_verified_users(self, skip: int = 0, limit: int = 100):
        """Get verified users"""
        return self.db.query(User).filter(User.is_verified == True).offset(skip).limit(limit).all()
