"""Interview Service"""
from sqlalchemy.orm import Session
from typing import Optional, List
import json
from app.models.interview_session import InterviewSession
from app.repositories.interview_session import InterviewSessionRepository
from app.utils.ai_service import GeminiAIService
from app.config import settings
import logging

logger = logging.getLogger(__name__)


class InterviewService:
    """Interview simulation service"""
    
    def __init__(self, db: Session):
        self.db = db
        self.interview_repo = InterviewSessionRepository(db)
    
    def start_interview(self, user_id: int, interview_type: str, difficulty: str = "medium") -> Optional[InterviewSession]:
        """Start new interview session"""
        try:
            if not settings.gemini_api_key:
                logger.error("Gemini API key not configured")
                return None
            
            # Generate first question
            question = GeminiAIService.generate_interview_question(interview_type, difficulty)
            
            # Create interview session
            session = self.interview_repo.create(
                user_id=user_id,
                interview_type=interview_type,
                difficulty=difficulty,
                questions=json.dumps([question]),
                answers=json.dumps([]),
                status="in_progress"
            )
            
            logger.info(f"Interview started for user: {user_id}, type: {interview_type}")
            return session
            
        except Exception as e:
            logger.error(f"Interview start error: {e}")
            return None
    
    def submit_answer(self, session_id: int, answer: str) -> Optional[dict]:
        """Submit interview answer"""
        try:
            session = self.interview_repo.get_by_id(session_id)
            
            if not session:
                logger.warning(f"Interview session {session_id} not found")
                return None
            
            # Get current question
            questions = json.loads(session.questions)
            answers = json.loads(session.answers)
            
            if len(answers) >= len(questions):
                return {"error": "All questions answered"}
            
            current_question = questions[len(answers)]
            
            # Evaluate answer
            evaluation = GeminiAIService.evaluate_interview_answer(
                current_question,
                answer,
                session.interview_type
            )
            
            # Store answer
            answers.append({
                "answer": answer,
                "evaluation": evaluation
            })
            
            # Update session
            self.interview_repo.update(
                session_id,
                answers=json.dumps(answers)
            )
            
            logger.info(f"Answer submitted for interview: {session_id}")
            return evaluation
            
        except Exception as e:
            logger.error(f"Answer submission error: {e}")
            return None
    
    def complete_interview(self, session_id: int) -> Optional[InterviewSession]:
        """Complete interview and calculate score"""
        try:
            session = self.interview_repo.get_by_id(session_id)
            
            if not session:
                return None
            
            # Calculate average scores
            answers = json.loads(session.answers)
            
            if not answers:
                return session
            
            total_communication = sum(a["evaluation"].get("communication_score", 0) for a in answers)
            total_accuracy = sum(a["evaluation"].get("accuracy_score", 0) for a in answers)
            total_technical = sum(a["evaluation"].get("technical_depth_score", 0) for a in answers)
            total_problem_solving = sum(a["evaluation"].get("problem_solving_score", 0) for a in answers)
            
            count = len(answers)
            
            # Update session with scores
            session = self.interview_repo.update(
                session_id,
                communication_score=total_communication / count,
                accuracy_score=total_accuracy / count,
                technical_depth_score=total_technical / count,
                problem_solving_score=total_problem_solving / count,
                overall_score=(total_communication + total_accuracy + total_technical + total_problem_solving) / (count * 4),
                status="completed"
            )
            
            logger.info(f"Interview completed: {session_id}")
            return session
            
        except Exception as e:
            logger.error(f"Interview completion error: {e}")
            return None
    
    def get_user_interviews(self, user_id: int, skip: int = 0, limit: int = 10):
        """Get user's interview sessions"""
        return self.interview_repo.get_user_interviews(user_id, skip, limit)
    
    def get_user_average_score(self, user_id: int) -> float:
        """Get user's average interview score"""
        return self.interview_repo.get_user_average_interview_score(user_id)
