from app.core.database import get_supabase
from app.services.application_service import ApplicationService

class DashboardService:
    @staticmethod
    async def get_dashboard_stats(user_id: str) -> dict:
        """Get dashboard statistics."""
        supabase = get_supabase()
        
        # Get application stats
        app_stats = await ApplicationService.get_application_stats(user_id)
        
        # Get match count
        matches = await DashboardService._get_match_count(user_id)
        
        # Get response rate
        response_rate = await DashboardService._get_response_rate(user_id)
        
        # Get average match score
        avg_score = await DashboardService._get_avg_match_score(user_id)
        
        return {
            "active_applications": app_stats.get("total", 0),
            "saved_jobs": 24,  # Will implement saved jobs later
            "interviews": app_stats.get("interviewing", 0),
            "in_review": app_stats.get("reviewing", 0),
            "applications_sent": app_stats.get("total", 0),
            "response_rate": response_rate,
            "average_match_score": avg_score,
        }
    
    @staticmethod
    async def get_recent_activity(user_id: str, limit: int = 5) -> list:
        """Get recent user activity."""
        supabase = get_supabase()
        
        # Get recent applications with job details
        response = (
            supabase.table("applications")
            .select("*")
            .eq("user_id", user_id)
            .order("applied_at", desc=True)
            .limit(limit)
            .execute()
        )
        
        activities = []
        for app in response.data:
            activities.append({
                "type": "application",
                "job_title": app.get("job_title", "Unknown"),
                "company": app.get("company", "Unknown"),
                "status": app.get("status", "applied"),
                "timestamp": app.get("applied_at"),
            })
        
        return activities
    
    @staticmethod
    async def get_ai_insights(user_id: str) -> list:
        """Get AI-generated personalized insights."""
        # Will be implemented with AI
        return [
            {
                "id": 1,
                "title": "Resume Tips",
                "description": "Add measurable achievements to your latest resume",
                "type": "resume"
            },
            {
                "id": 2,
                "title": "Skill Recommendations",
                "description": "Include more technical skills relevant to Frontend roles",
                "type": "skills"
            },
            {
                "id": 3,
                "title": "Profile Completion",
                "description": "Your profile is likely to attract more recruiters if completed",
                "type": "profile"
            }
        ]
    
    @staticmethod
    async def _get_match_count(user_id: str) -> int:
        """Get active matches count."""
        supabase = get_supabase()
        # This will be implemented with proper matching
        return 5
    
    @staticmethod
    async def _get_response_rate(user_id: str) -> int:
        """Get response rate percentage."""
        supabase = get_supabase()
        # Calculate based on applications
        response = (
            supabase.table("applications")
            .select("status")
            .eq("user_id", user_id)
            .execute()
        )
        
        if not response.data:
            return 0
        
        total = len(response.data)
        replied = sum(1 for app in response.data if app["status"] in ["interviewing", "offer", "rejected"])
        
        return int((replied / total) * 100) if total > 0 else 0
    
    @staticmethod
    async def _get_avg_match_score(user_id: str) -> int:
        """Get average match score."""
        # Will be implemented with proper matching
        return 75