from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional
from uuid import UUID

from app.core.deps import get_current_user_id
from app.services.job_service import JobService
from app.services.ai_service import AIService
from app.models.job import JobMatchResponse

router = APIRouter()
ai_service = AIService()

@router.get("/digest")
async def get_job_digest(
    limit: int = Query(20, ge=1, le=100),
    user_id: str = Depends(get_current_user_id)
):
    """Get job digest with AI match scores."""
    jobs = await JobService.get_job_digest(user_id, limit)
    return {
        "jobs": jobs,
        "total": len(jobs),
        "limit": limit
    }

@router.get("/{job_id}")
async def get_job(job_id: UUID):
    """Get job by ID."""
    job = await JobService.get_raw_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.post("/{job_id}/match")
async def match_job(
    job_id: UUID,
    user_id: str = Depends(get_current_user_id)
):
    """Get AI match score for a job."""
    job = await JobService.get_raw_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Get user profile and resume
    profile = await JobService._get_user_profile(user_id)
    resume = await JobService._get_user_resume(user_id)
    
    if not resume:
        return {
            "job_id": job_id,
            "match_score": 0,
            "matched_skills": [],
            "missing_skills": [],
            "recommendation": "Upload your resume to get accurate match scores"
        }
    
    # Use AI for matching
    match_result = await ai_service.match_job_with_resume(job, resume, profile)
    
    return {
        "job_id": job_id,
        "match_score": match_result["score"],
        "matched_skills": match_result["matched_skills"],
        "missing_skills": match_result["missing_skills"],
        "recommendation": match_result["recommendation"]
    }

@router.get("/sources")
async def get_job_sources():
    """Get available job sources."""
    return {
        "sources": [
            {"id": "telegram", "name": "Telegram", "active": True},
            {"id": "afriwork", "name": "Afriwork", "active": True},
            {"id": "ethiojobs", "name": "EthioJobs", "active": True},
        ]
    }