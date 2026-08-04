from datetime import datetime
from pydantic import BaseModel, EmailStr
from typing import Optional, Literal
from uuid import UUID

class UserProfile(BaseModel):
    id: UUID
    email: EmailStr
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    
    # Preferences
    experience_level: Optional[Literal["junior", "mid", "senior", "lead"]] = None
    work_mode: Optional[Literal["remote", "hybrid", "onsite"]] = None
    locations: list[str] = []
    job_types: list[str] = []
    
    # Stats
    applications_sent: int = 0
    response_rate: int = 0
    average_match_score: int = 0
    
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    experience_level: Optional[Literal["junior", "mid", "senior", "lead"]] = None
    work_mode: Optional[Literal["remote", "hybrid", "onsite"]] = None
    locations: Optional[list[str]] = None
    job_types: Optional[list[str]] = None