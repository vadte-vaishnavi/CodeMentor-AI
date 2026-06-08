"""Code Analysis Endpoints"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import CodeAnalysisRequest, CodeAnalysisResponse
from app.services.code_analysis import CodeAnalysisService
from app.api.auth import get_current_user

router = APIRouter(prefix="/api/v1/code-analysis", tags=["code-analysis"])


@router.post("/analyze", response_model=CodeAnalysisResponse)
def analyze_code(request: CodeAnalysisRequest, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Analyze code using AI"""
    code_service = CodeAnalysisService(db)
    
    session = code_service.analyze_code(current_user.id, request.code, request.language)
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to analyze code"
        )
    
    return session


@router.get("/sessions", response_model=list[CodeAnalysisResponse])
def get_my_sessions(skip: int = 0, limit: int = 10, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Get user's coding sessions"""
    code_service = CodeAnalysisService(db)
    sessions = code_service.get_user_sessions(current_user.id, skip, limit)
    return sessions


@router.get("/sessions/{session_id}", response_model=CodeAnalysisResponse)
def get_session(session_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Get specific coding session"""
    code_service = CodeAnalysisService(db)
    session = code_service.get_session(session_id)
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    if session.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Cannot access other user's session"
        )
    
    return session


@router.get("/average-score")
def get_average_score(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    """Get user's average code analysis score"""
    code_service = CodeAnalysisService(db)
    avg_score = code_service.get_user_average_score(current_user.id)
    return {"average_score": avg_score}
