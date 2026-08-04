from fastapi import APIRouter, Depends, HTTPException
from app.core.deps import get_current_user_id
from app.services.auth_service import AuthService
from app.models.user import UserProfileUpdate

router = APIRouter()

@router.get("/me")
async def get_profile(user_id: str = Depends(get_current_user_id)):
    """Get user profile."""
    profile = await AuthService.get_user_profile(user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@router.put("/me")
async def update_profile(
    update: UserProfileUpdate,
    user_id: str = Depends(get_current_user_id)
):
    """Update user profile."""
    updates = update.dict(exclude_unset=True)
    profile = await AuthService.update_user_profile(user_id, updates)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@router.get("/preferences")
async def get_preferences(user_id: str = Depends(get_current_user_id)):
    """Get user preferences."""
    profile = await AuthService.get_user_profile(user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return {
        "experience_level": profile.get("experience_level", "junior"),
        "work_mode": profile.get("work_mode", "remote"),
        "locations": profile.get("locations", []),
        "job_types": profile.get("job_types", [])
    }