"""Interview Endpoints"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import InterviewResponse
from app.services.interview import InterviewService
from app.api.auth import get_current_user

router = APIRouter(prefix="/api/v1/interviews", tags=["interviews"])


@router.post("/start")
def start_interview(request: dict, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Start new interview session"""
    interview_type = request.get("interview_type")
    difficulty = request.get("difficulty", "medium")
    
    if not interview_type:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Interview type required"
        )
    
    interview_service = InterviewService(db)
    session = interview_service.start_interview(current_user.id, interview_type, difficulty)
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to start interview"
        )
    
    return {
        "session_id": session.id,
        "interview_type": session.interview_type,
        "difficulty": session.difficulty,
        "question": session.questions
    }


@router.post("/sessions/{session_id}/submit-answer")
def submit_answer(session_id: int, request: dict, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Submit interview answer"""
    answer = request.get("answer")
    
    if not answer:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Answer required"
        )
    
    interview_service = InterviewService(db)
    evaluation = interview_service.submit_answer(session_id, answer)
    
    if not evaluation:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit answer"
        )
    
    return evaluation


@router.post("/sessions/{session_id}/complete")
def complete_interview(session_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Complete interview session"""
    interview_service = InterviewService(db)
    session = interview_service.complete_interview(session_id)
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Interview session not found"
        )
    
    if session.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Cannot modify other user's interview"
        )
    
    return {
        "session_id": session.id,
        "overall_score": session.overall_score,
        "communication_score": session.communication_score,
        "accuracy_score": session.accuracy_score,
        "technical_depth_score": session.technical_depth_score,
        "problem_solving_score": session.problem_solving_score,
        "feedback": session.feedback
    }


@router.get("/sessions")
def get_my_interviews(skip: int = 0, limit: int = 10, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Get user's interview sessions"""
    interview_service = InterviewService(db)
    sessions = interview_service.get_user_interviews(current_user.id, skip, limit)
    
    return [
        {
            "id": s.id,
            "interview_type": s.interview_type,
            "overall_score": s.overall_score,
            "status": s.status,
            "created_at": s.created_at
        } for s in sessions
    ]


@router.get("/average-score")
def get_average_interview_score(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Get user's average interview score"""
    interview_service = InterviewService(db)
    avg_score = interview_service.get_user_average_score(current_user.id)
    return {"average_score": avg_score}
