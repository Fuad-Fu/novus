from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from uuid import UUID
from enum import Enum

class ApplicationStatus(str, Enum):
    APPLIED = "applied"
    REVIEWING = "reviewing"
    INTERVIEWING = "interviewing"
    OFFER = "offer"
    REJECTED = "rejected"
    WITHDRAWN = "withdrawn"

class ApplicationBase(BaseModel):
    job_id: UUID
    status: ApplicationStatus = ApplicationStatus.APPLIED
    notes: Optional[str] = None

class ApplicationCreate(ApplicationBase):
    pass

class ApplicationUpdate(BaseModel):
    status: Optional[ApplicationStatus] = None
    notes: Optional[str] = None

class Application(ApplicationBase):
    id: UUID
    user_id: UUID
    job_title: Optional[str] = None
    company: Optional[str] = None
    applied_at: datetime
    updated_at: datetime