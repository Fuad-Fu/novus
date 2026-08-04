from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
from uuid import UUID

class RawJob(BaseModel):
    id: UUID
    external_id: Optional[str] = None
    source: str
    channel: Optional[str] = None
    title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    salary_range: Optional[str] = None
    posted_at: Optional[str] = None
    url: Optional[str] = None
    scraped_at: datetime
    ai_processed: bool = False
    processed_at: Optional[datetime] = None
    error: Optional[str] = None

class ProcessedJob(BaseModel):
    id: UUID
    raw_job_id: UUID
    title: str
    company: str
    location: Optional[str] = None
    description: str
    requirements: Optional[str] = None
    salary_range: Optional[str] = None
    posted_at: Optional[datetime] = None
    url: Optional[str] = None
    source: str
    match_score: Optional[int] = None
    missing_skills: List[str] = []
    matched_skills: List[str] = []
    created_at: datetime

class JobMatchRequest(BaseModel):
    job_id: UUID

class JobMatchResponse(BaseModel):
    job_id: UUID
    match_score: int
    matched_skills: List[str]
    missing_skills: List[str]
    recommendation: str