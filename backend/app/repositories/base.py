"""Base Repository"""
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import Optional, List, Generic, TypeVar

T = TypeVar('T')


class BaseRepository(Generic[T]):
    """Base repository for all database operations"""
    
    def __init__(self, model: T, db: Session):
        self.model = model
        self.db = db
    
    def create(self, **kwargs) -> T:
        """Create new record"""
        db_obj = self.model(**kwargs)
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)
        return db_obj
    
    def get_by_id(self, obj_id: int) -> Optional[T]:
        """Get record by ID"""
        return self.db.query(self.model).filter(self.model.id == obj_id).first()
    
    def get_all(self, skip: int = 0, limit: int = 100) -> List[T]:
        """Get all records"""
        return self.db.query(self.model).offset(skip).limit(limit).all()
    
    def update(self, obj_id: int, **kwargs) -> Optional[T]:
        """Update record"""
        db_obj = self.get_by_id(obj_id)
        if not db_obj:
            return None
        
        for key, value in kwargs.items():
            setattr(db_obj, key, value)
        
        self.db.commit()
        self.db.refresh(db_obj)
        return db_obj
    
    def delete(self, obj_id: int) -> bool:
        """Delete record"""
        db_obj = self.get_by_id(obj_id)
        if not db_obj:
            return False
        
        self.db.delete(db_obj)
        self.db.commit()
        return True
