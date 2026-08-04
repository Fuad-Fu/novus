from fastapi import APIRouter, Depends
from app.core.deps import get_current_user_id
from app.services.dashboard_service import DashboardService

router = APIRouter()

@router.get("/stats")
async def get_dashboard_stats(user_id: str = Depends(get_current_user_id)):
    """Get dashboard statistics."""
    return await DashboardService.get_dashboard_stats(user_id)

@router.get("/activity")
async def get_recent_activity(
    limit: int = 5,
    user_id: str = Depends(get_current_user_id)
):
    """Get recent user activity."""
    return await DashboardService.get_recent_activity(user_id, limit)

@router.get("/insights")
async def get_ai_insights(user_id: str = Depends(get_current_user_id)):
    """Get AI-generated insights."""
    return await DashboardService.get_ai_insights(user_id)