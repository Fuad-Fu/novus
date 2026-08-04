from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional
from uuid import UUID

from app.core.deps import get_current_user_id
from app.models.application import ApplicationCreate, ApplicationUpdate, Application
from app.services.application_service import ApplicationService

router = APIRouter()

@router.get("/")
async def get_applications(
    status: Optional[str] = None,
    limit: int = Query(50, ge=1, le=200),
    offset: int = Query(0, ge=0),
    user_id: str = Depends(get_current_user_id)
):
    """Get user applications."""
    applications = await ApplicationService.get_applications(user_id, status, limit, offset)
    stats = await ApplicationService.get_application_stats(user_id)
    
    return {
        "applications": applications,
        "stats": stats,
        "limit": limit,
        "offset": offset
    }

@router.post("/")
async def create_application(
    application: ApplicationCreate,
    user_id: str = Depends(get_current_user_id)
):
    """Create a new application."""
    result = await ApplicationService.create_application(user_id, application)
    return result

@router.get("/{application_id}")
async def get_application(
    application_id: UUID,
    user_id: str = Depends(get_current_user_id)
):
    """Get application by ID."""
    application = await ApplicationService.get_application(application_id, user_id)
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    return application

@router.patch("/{application_id}")
async def update_application(
    application_id: UUID,
    update: ApplicationUpdate,
    user_id: str = Depends(get_current_user_id)
):
    """Update application status."""
    application = await ApplicationService.update_application(application_id, user_id, update)
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    return application

@router.delete("/{application_id}")
async def delete_application(
    application_id: UUID,
    user_id: str = Depends(get_current_user_id)
):
    """Delete an application."""
    result = await ApplicationService.delete_application(application_id, user_id)
    if not result:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"message": "Application deleted successfully"}