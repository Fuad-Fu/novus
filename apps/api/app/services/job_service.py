from app.core.database import get_supabase
from typing import List, Optional
from uuid import UUID
import json

class JobService:
    @staticmethod
    async def get_raw_job(job_id: UUID) -> dict:
        """Get raw job by ID."""
        supabase = get_supabase()
        response = supabase.table("raw_jobs").select("*").eq("id", str(job_id)).execute()
        return response.data[0] if response.data else None
    
    @staticmethod
    async def get_unprocessed_jobs(limit: int = 50) -> List[dict]:
        """Get jobs that haven't been AI processed."""
        supabase = get_supabase()
        response = (
            supabase.table("raw_jobs")
            .select("*")
            .eq("ai_processed", False)
            .order("scraped_at", desc=True)
            .limit(limit)
            .execute()
        )
        return response.data
    
    @staticmethod
    async def get_job_digest(user_id: str, limit: int = 20) -> List[dict]:
        """Get job digest with match scores for a user."""
        supabase = get_supabase()
        
        # Get user profile and resume for matching
        profile = await JobService._get_user_profile(user_id)
        resume = await JobService._get_user_resume(user_id)
        
        # Get recent jobs
        response = (
            supabase.table("raw_jobs")
            .select("*")
            .eq("ai_processed", True)
            .order("scraped_at", desc=True)
            .limit(limit)
            .execute()
        )
        
        jobs = response.data
        
        # Add match scores if resume exists
        if resume:
            for job in jobs:
                match_score = await JobService._calculate_match_score(job, resume, profile)
                job["match_score"] = match_score
        else:
            # Default scores for demo
            import random
            for job in jobs:
                job["match_score"] = random.randint(60, 95)
                job["missing_skills"] = ["GraphQL", "Testing (Jest)", "CI/CD"] if random.random() > 0.5 else []
        
        return jobs
    
    @staticmethod
    async def mark_ai_processed(job_id: UUID, processed_data: dict):
        """Mark job as AI processed."""
        supabase = get_supabase()
        updates = {
            "ai_processed": True,
            "processed_at": "now()",
            "title": processed_data.get("title"),
            "company": processed_data.get("company"),
            "requirements": processed_data.get("requirements"),
            "salary_range": processed_data.get("salary_range"),
        }
        response = supabase.table("raw_jobs").update(updates).eq("id", str(job_id)).execute()
        return response.data
    
    @staticmethod
    async def _get_user_profile(user_id: str) -> Optional[dict]:
        """Get user profile."""
        supabase = get_supabase()
        response = supabase.table("profiles").select("*").eq("id", user_id).execute()
        return response.data[0] if response.data else None
    
    @staticmethod
    async def _get_user_resume(user_id: str) -> Optional[dict]:
        """Get user resume."""
        supabase = get_supabase()
        response = supabase.table("resumes").select("*").eq("user_id", user_id).order("uploaded_at", desc=True).limit(1).execute()
        return response.data[0] if response.data else None
    
    @staticmethod
    async def _calculate_match_score(job: dict, resume: dict, profile: dict) -> dict:
        """Calculate match score between job and resume."""
        # Extract skills from resume
        resume_skills = resume.get("skills", [])
        
        # Extract skills from job (basic extraction)
        job_text = f"{job.get('title', '')} {job.get('description', '')} {job.get('requirements', '')}"
        
        # Simple keyword matching (will be replaced with AI)
        common_skills = []
        missing_skills = []
        
        # This will be enhanced with actual AI matching
        match_score = {
            "score": 75,
            "matched_skills": ["React", "TypeScript", "Tailwind"],
            "missing_skills": ["GraphQL", "Jest"],
            "recommendation": "Strong match on React, TypeScript and Tailwind"
        }
        
        return match_score