from app.core.database import get_supabase
from app.models.application import ApplicationCreate, ApplicationUpdate
from uuid import UUID, uuid4
from datetime import datetime
from typing import Optional, List

class ApplicationService:
    @staticmethod
    async def get_applications(user_id: str, status: Optional[str], limit: int, offset: int) -> List[dict]:
        """Get user applications."""
        supabase = get_supabase()
        
        query = supabase.table("applications").select("*").eq("user_id", user_id)
        
        if status:
            query = query.eq("status", status)
        
        response = query.order("applied_at", desc=True).range(offset, offset + limit - 1).execute()
        return response.data
    
    @staticmethod
    async def get_application_stats(user_id: str) -> dict:
        """Get application statistics."""
        supabase = get_supabase()
        response = supabase.table("applications").select("status").eq("user_id", user_id).execute()
        
        stats = {
            "total": 0,
            "applied": 0,
            "reviewing": 0,
            "interviewing": 0,
            "offer": 0,
            "rejected": 0,
            "withdrawn": 0
        }
        
        for app in response.data:
            status = app.get("status", "applied")
            stats["total"] += 1
            if status in stats:
                stats[status] += 1
        
        return stats
    
    @staticmethod
    async def create_application(user_id: str, application: ApplicationCreate) -> dict:
        """Create a new application."""
        supabase = get_supabase()
        
        # Get job details
        job_response = supabase.table("raw_jobs").select("title", "company").eq("id", str(application.job_id)).execute()
        job = job_response.data[0] if job_response.data else {}
        
        data = {
            "id": str(uuid4()),
            "user_id": user_id,
            "job_id": str(application.job_id),
            "status": application.status.value,
            "notes": application.notes,
            "job_title": job.get("title", "Unknown"),
            "company": job.get("company", "Unknown"),
            "applied_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        response = supabase.table("applications").insert(data).execute()
        return response.data[0] if response.data else None
    
    @staticmethod
    async def get_application(application_id: UUID, user_id: str) -> Optional[dict]:
        """Get application by ID."""
        supabase = get_supabase()
        response = (
            supabase.table("applications")
            .select("*")
            .eq("id", str(application_id))
            .eq("user_id", user_id)
            .execute()
        )
        return response.data[0] if response.data else None
    
    @staticmethod
    async def update_application(application_id: UUID, user_id: str, update: ApplicationUpdate) -> Optional[dict]:
        """Update application."""
        supabase = get_supabase()
        
        updates = update.dict(exclude_unset=True)
        updates["updated_at"] = datetime.now().isoformat()
        
        response = (
            supabase.table("applications")
            .update(updates)
            .eq("id", str(application_id))
            .eq("user_id", user_id)
            .execute()
        )
        return response.data[0] if response.data else None
    
    @staticmethod
    async def delete_application(application_id: UUID, user_id: str) -> bool:
        """Delete application."""
        supabase = get_supabase()
        response = (
            supabase.table("applications")
            .delete()
            .eq("id", str(application_id))
            .eq("user_id", user_id)
            .execute()
        )
        return len(response.data) > 0