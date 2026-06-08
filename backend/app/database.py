"""Database Configuration and Session Management"""
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from app.config import settings
import logging

logger = logging.getLogger(__name__)

# Create database engine
engine = create_engine(
    settings.database_url,
    echo=settings.environment == "development",
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True,
)

# Create session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


def get_db() -> Session:
    """Get database session - use as dependency in FastAPI"""
    db = SessionLocal()
    try:
        yield db
    except Exception as e:
        logger.error(f"Database error: {e}")
        db.rollback()
        raise
    finally:
        db.close()


from app.models.base import Base

# Import all models to create tables
from app.models import (
    user,
    profile,
    learning_progress,
    coding_session,
    interview_session,
    roadmap,
    achievement,
    leaderboard,
    project,
    resume_report,
    github_report,
    chat_history,
)


def init_db():
    """Initialize database - create all tables"""
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables created successfully")


def drop_all_tables():
    """Drop all tables - use with caution"""
    Base.metadata.drop_all(bind=engine)
    logger.warning("All database tables dropped")
