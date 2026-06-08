"""Authentication Service"""
from sqlalchemy.orm import Session
from typing import Optional
from datetime import timedelta
from app.models.user import User
from app.schemas import UserRegister, TokenResponse
from app.repositories.user import UserRepository
from app.utils.auth import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    verify_token
)
import logging

logger = logging.getLogger(__name__)


class AuthService:
    """Authentication service"""
    
    def __init__(self, db: Session):
        self.db = db
        self.user_repo = UserRepository(db)
    
    def register(self, user_data: UserRegister) -> Optional[User]:
        """Register new user"""
        # Check if email exists
        if self.user_repo.get_by_email(user_data.email):
            logger.warning(f"Registration failed: Email {user_data.email} already exists")
            return None
        
        # Check if username exists
        if self.user_repo.get_by_username(user_data.username):
            logger.warning(f"Registration failed: Username {user_data.username} already exists")
            return None
        
        # Create new user
        user = self.user_repo.create(
            email=user_data.email,
            username=user_data.username,
            password_hash=hash_password(user_data.password),
            first_name=user_data.first_name,
            last_name=user_data.last_name,
            is_active=True,
            is_verified=False
        )
        
        logger.info(f"New user registered: {user.email}")
        return user
    
    def login(self, email: str, password: str) -> Optional[TokenResponse]:
        """Login user"""
        # Find user by email
        user = self.user_repo.get_by_email(email)
        
        if not user:
            logger.warning(f"Login failed: User {email} not found")
            return None
        
        # Check password
        if not verify_password(password, user.password_hash):
            logger.warning(f"Login failed: Invalid password for {email}")
            return None
        
        # Check if user is active
        if not user.is_active:
            logger.warning(f"Login failed: User {email} is not active")
            return None
        
        # Create tokens
        access_token = create_access_token({"sub": str(user.id), "email": user.email})
        refresh_token = create_refresh_token({"sub": str(user.id), "email": user.email})
        
        logger.info(f"User logged in: {email}")
        
        return TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
            expires_in=3600
        )
    
    def refresh_access_token(self, refresh_token: str) -> Optional[TokenResponse]:
        """Refresh access token"""
        payload = verify_token(refresh_token)
        
        if not payload or payload.get("type") != "refresh":
            logger.warning("Invalid refresh token")
            return None
        
        user_id = payload.get("sub")
        user = self.user_repo.get_by_id(int(user_id))
        
        if not user or not user.is_active:
            logger.warning(f"Refresh token failed: User {user_id} not found or inactive")
            return None
        
        # Create new access token
        access_token = create_access_token({"sub": str(user.id), "email": user.email})
        
        logger.info(f"Access token refreshed for user: {user.id}")
        
        return TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
            expires_in=3600
        )
    
    def verify_user_email(self, user_id: int) -> Optional[User]:
        """Verify user email"""
        user = self.user_repo.update(user_id, is_verified=True)
        logger.info(f"User email verified: {user_id}")
        return user
    
    def reset_password(self, email: str, new_password: str) -> Optional[User]:
        """Reset user password"""
        user = self.user_repo.get_by_email(email)
        
        if not user:
            logger.warning(f"Password reset failed: User {email} not found")
            return None
        
        user = self.user_repo.update(
            user.id,
            password_hash=hash_password(new_password),
            password_reset_token=None,
            password_reset_expires=None
        )
        
        logger.info(f"Password reset for user: {email}")
        return user
