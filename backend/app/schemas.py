from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from .models import UserRole

class UserBase(BaseModel):
    email: str
    full_name: str
    role: str = UserRole.STUDENT

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    points: int

    class Config:
        from_attributes = True

class CourseBase(BaseModel):
    title: str
    description: str

class CourseCreate(CourseBase):
    pass

class Course(CourseBase):
    id: int
    teacher_id: int

    class Config:
        from_attributes = True

class AssignmentBase(BaseModel):
    title: str
    description: str
    due_date: Optional[datetime] = None

class AssignmentCreate(AssignmentBase):
    course_id: int

class Assignment(AssignmentBase):
    id: int
    course_id: int

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
