from fastapi import APIRouter, Depends, HTTPException
from app.core.deps import get_current_user, get_current_user_id
from app.services.auth_service import AuthService

router = APIRouter()

@router.get("/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    """Get current user info."""
    profile = await AuthService.get_user_profile(current_user.id)
    if not profile:
        profile = await AuthService.create_user_profile(
            current_user.id, 
            current_user.email,
            current_user.user_metadata.get("full_name") if current_user.user_metadata else None
        )
    return {
        "id": current_user.id,
        "email": current_user.email,
        "profile": profile
    }

@router.post("/logout")
async def logout():
    """Logout user (client-side token discard)."""
    return {"message": "Logged out successfully"}