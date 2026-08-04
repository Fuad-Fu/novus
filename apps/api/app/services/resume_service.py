from app.core.database import get_supabase
from app.core.config import settings
from app.services.ai_service import AIService
import PyPDF2
import pdfplumber
import magic
from io import BytesIO
from datetime import datetime
from uuid import UUID, uuid4

ai_service = AIService()

class ResumeService:
    @staticmethod
    async def upload_resume(user_id: str, file_content: bytes, file_name: str, content_type: str) -> dict:
        """Upload resume to Supabase Storage and process it."""
        supabase = get_supabase()
        
        # Generate unique file key
        file_key = f"{user_id}/{uuid4()}_{file_name}"
        
        # Upload to Supabase Storage
        supabase.storage.from_(settings.RESUME_BUCKET).upload(
            file_key,
            file_content,
            {"content-type": content_type}
        )
        
        # Get public URL
        file_url = supabase.storage.from_(settings.RESUME_BUCKET).get_public_url(file_key)
        
        # Parse resume text
        parsed_text = await ResumeService._parse_resume(file_content, content_type)
        
        # Analyze resume with AI
        analysis = await ai_service.analyze_resume(parsed_text)
        
        # Save to database
        resume_data = {
            "id": str(uuid4()),
            "user_id": user_id,
            "file_name": file_name,
            "file_url": file_url,
            "file_size": len(file_content),
            "parsed_text": parsed_text,
            "score": analysis.get("score", 0),
            "strengths": analysis.get("strengths", []),
            "improvements": analysis.get("improvements", []),
            "skills": analysis.get("skills", []),
            "uploaded_at": datetime.now().isoformat()
        }
        
        response = supabase.table("resumes").insert(resume_data).execute()
        
        return {
            "id": resume_data["id"],
            "file_name": file_name,
            "file_url": file_url,
            "score": analysis.get("score", 0),
            "message": "Resume uploaded and analyzed successfully"
        }
    
    @staticmethod
    async def get_resume(user_id: str) -> dict:
        """Get user's latest resume."""
        supabase = get_supabase()
        response = (
            supabase.table("resumes")
            .select("*")
            .eq("user_id", user_id)
            .order("uploaded_at", desc=True)
            .limit(1)
            .execute()
        )
        return response.data[0] if response.data else None
    
    @staticmethod
    async def analyze_resume_text(resume_text: str) -> dict:
        """Analyze resume text using AI."""
        return await ai_service.analyze_resume(resume_text)
    
    @staticmethod
    async def _parse_resume(file_content: bytes, content_type: str) -> str:
        """Parse resume file to extract text."""
        try:
            # Detect file type
            mime = magic.from_buffer(file_content[:1024], mime=True)
            
            if "pdf" in mime:
                return await ResumeService._parse_pdf(file_content)
            elif "text" in mime:
                return file_content.decode("utf-8")
            else:
                # Default fallback
                return "Resume content could not be parsed"
        except Exception as e:
            print(f"❌ Error parsing resume: {e}")
            return "Resume content could not be parsed"
    
    @staticmethod
    async def _parse_pdf(content: bytes) -> str:
        """Parse PDF file."""
        try:
            text = ""
            with pdfplumber.open(BytesIO(content)) as pdf:
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
            return text
        except:
            # Fallback to PyPDF2
            try:
                reader = PyPDF2.PdfReader(BytesIO(content))
                text = ""
                for page in reader.pages:
                    text += page.extract_text() + "\n"
                return text
            except:
                return "PDF could not be parsed"