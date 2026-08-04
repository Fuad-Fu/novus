from fastapi import APIRouter, Depends, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from app.core.deps import get_current_user_id
from app.services.resume_service import ResumeService
from app.services.ai_service import AIService

router = APIRouter()
ai_service = AIService()

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id)
):
    """Upload and analyze a resume."""
    # Validate file type
    if not file.filename.endswith(('.pdf', '.docx', '.txt', '.doc')):
        raise HTTPException(status_code=400, detail="Unsupported file format")
    
    # Read file content
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:  # 5MB limit
        raise HTTPException(status_code=400, detail="File too large (max 5MB)")
    
    result = await ResumeService.upload_resume(
        user_id, 
        content, 
        file.filename, 
        file.content_type
    )
    
    return result

@router.get("/me")
async def get_my_resume(user_id: str = Depends(get_current_user_id)):
    """Get user's resume."""
    resume = await ResumeService.get_resume(user_id)
    if not resume:
        return JSONResponse(
            status_code=404,
            content={"message": "No resume found"}
        )
    return resume

@router.post("/analyze")
async def analyze_resume_text(
    text: str,
    user_id: str = Depends(get_current_user_id)
):
    """Analyze resume text using AI."""
    result = await ResumeService.analyze_resume_text(text)
    return result

@router.get("/review")
async def get_resume_review(user_id: str = Depends(get_current_user_id)):
    """Get AI review of user's resume."""
    resume = await ResumeService.get_resume(user_id)
    if not resume:
        return {
            "score": 0,
            "strengths": [],
            "improvements": ["Upload your resume to get started"],
            "missing_keywords": [],
            "summary": "No resume uploaded yet"
        }
    
    return {
        "score": resume.get("score", 0),
        "strengths": resume.get("strengths", []),
        "improvements": resume.get("improvements", []),
        "missing_keywords": [],
        "summary": "Resume review complete"
    }