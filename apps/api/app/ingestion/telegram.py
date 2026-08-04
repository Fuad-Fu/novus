from app.core.database import get_supabase
from app.services.ai_service import AIService
from app.services.job_service import JobService
import json
from datetime import datetime
from uuid import UUID, uuid4

class TelegramIngestion:
    @staticmethod
    async def ingest_jobs_from_json(json_data: str):
        """Ingest jobs from JSON data (Telegram scraped)."""
        supabase = get_supabase()
        ai_service = AIService()
        
        try:
            jobs = json.loads(json_data) if isinstance(json_data, str) else json_data
        except:
            jobs = json_data
        
        if not isinstance(jobs, list):
            jobs = [jobs]
        
        inserted = 0
        for job in jobs:
            # Check if job already exists
            external_id = job.get("external_id")
            if external_id:
                existing = supabase.table("raw_jobs").select("id").eq("external_id", external_id).execute()
                if existing.data:
                    continue
            
            # Prepare job data
            job_data = {
                "id": str(uuid4()),
                "external_id": job.get("external_id"),
                "source": job.get("source", "telegram"),
                "channel": job.get("channel"),
                "title": job.get("title", "").replace("**", "").strip(),
                "company": job.get("company", "Unknown Company").replace("**", "").strip(),
                "location": job.get("location", "").replace("**", "").strip(),
                "description": job.get("description", ""),
                "requirements": job.get("requirements", ""),
                "salary_range": job.get("salary_range", ""),
                "posted_at": job.get("posted_at"),
                "url": job.get("url"),
                "scraped_at": datetime.now().isoformat(),
                "ai_processed": False
            }
            
            # Insert job
            response = supabase.table("raw_jobs").insert(job_data).execute()
            if response.data:
                inserted += 1
                
                # Process with AI asynchronously (in real production, use Celery)
                if len(response.data) > 0:
                    await TelegramIngestion._process_job_with_ai(response.data[0]["id"])
        
        return {"inserted": inserted, "total": len(jobs)}
    
    @staticmethod
    async def _process_job_with_ai(job_id: UUID):
        """Process a job with AI to extract structured data."""
        supabase = get_supabase()
        ai_service = AIService()
        
        job = await JobService.get_raw_job(job_id)
        if not job:
            return
        
        # Extract skills from description
        text = f"{job.get('title', '')} {job.get('description', '')} {job.get('requirements', '')}"
        skills = await ai_service.extract_skills(text)
        
        # Update job with AI processed data
        processed_data = {
            "title": job.get("title", "").replace("**", "").strip(),
            "company": job.get("company", "Unknown Company").replace("**", "").strip(),
            "requirements": ", ".join(skills) if skills else job.get("requirements", ""),
        }
        
        await JobService.mark_ai_processed(job_id, processed_data)
        print(f"✅ AI processed job: {job.get('title')[:50]}...")