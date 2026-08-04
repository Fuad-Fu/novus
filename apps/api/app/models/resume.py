from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
from uuid import UUID

class Resume(BaseModel):
    id: UUID
    user_id: UUID
    file_name: str
    file_url: str
    file_size: int
    uploaded_at: datetime
    parsed_text: Optional[str] = None
    score: Optional[int] = None
    strengths: List[str] = []
    improvements: List[str] = []
    skills: List[str] = []

class ResumeUploadResponse(BaseModel):
    id: UUID
    file_name: str
    file_url: str
    message: str

class ResumeReviewResponse(BaseModel):
    score: int
    strengths: List[str]
    improvements: List[str]
    missing_keywords: List[str]
    summary: str