from supabase import create_client, Client
from app.core.config import settings

supabase: Client = None

def init_db():
    """Initialize Supabase client."""
    global supabase
    try:
        supabase = create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_KEY
        )
        print("✅ Supabase client initialized")
        return supabase
    except Exception as e:
        print(f"❌ Failed to initialize Supabase: {e}")
        raise

def get_supabase() -> Client:
    """Get Supabase client instance."""
    global supabase
    if supabase is None:
        supabase = init_db()
    return supabase

async def get_user_from_token(token: str) -> dict:
    """Get user from Supabase JWT token."""
    try:
        client = get_supabase()
        response = client.auth.get_user(token)
        return response.user
    except Exception as e:
        print(f"❌ Auth error: {e}")
        return None