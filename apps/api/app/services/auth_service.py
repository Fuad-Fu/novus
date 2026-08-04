from app.core.database import get_supabase

class AuthService:
    @staticmethod
    async def get_user_profile(user_id: str) -> dict:
        """Get user profile from Supabase."""
        supabase = get_supabase()
        response = supabase.table("profiles").select("*").eq("id", user_id).execute()
        
        if response.data and len(response.data) > 0:
            return response.data[0]
        return None
    
    @staticmethod
    async def create_user_profile(user_id: str, email: str, full_name: str = None):
        """Create user profile in Supabase."""
        supabase = get_supabase()
        data = {
            "id": user_id,
            "email": email,
            "full_name": full_name,
            "experience_level": "junior",
            "work_mode": "remote",
            "locations": [],
            "job_types": [],
        }
        response = supabase.table("profiles").insert(data).execute()
        return response.data[0] if response.data else None
    
    @staticmethod
    async def update_user_profile(user_id: str, updates: dict):
        """Update user profile."""
        supabase = get_supabase()
        response = supabase.table("profiles").update(updates).eq("id", user_id).execute()
        return response.data[0] if response.data else None