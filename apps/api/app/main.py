import logging
from datetime import datetime, timezone, timedelta
from typing import Optional
from uuid import UUID

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl

from app import config
from app.parser import PDFParser
from app.ai_analyzer import analyze_resume_text, evaluate_job_match
from app.supabase_db import (
    save_parsed_resume,
    fetch_parsed_resume,
    save_resume_review,
    fetch_profile,
    update_last_digest,
    fetch_undigested_jobs,
    insert_job_digest,
)

# ── Bootstrap ──
config.validate()

logging.basicConfig(
    level=getattr(logging, config.LOG_LEVEL.upper(), logging.INFO),
    format="%(asctime)s | %(levelname)-8s | %(message)s",
)

# ── App ──
app = FastAPI(
    title="Parsed Resume API",
    version="1.0.0",
    docs_url=None,
    redoc_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Models ──
class ParseResumeRequest(BaseModel):
    user_id: UUID
    url: HttpUrl
    headers: Optional[dict] = None


class ParseResumeResponse(BaseModel):
    success: bool
    user_id: UUID
    extracted_at: str
    error: Optional[str] = None


class AnalyzeResumeRequest(BaseModel):
    user_id: UUID


class AnalyzeResumeResponse(BaseModel):
    success: bool
    user_id: UUID
    analyzed_at: str
    error: Optional[str] = None


class DigestJobsRequest(BaseModel):
    user_id: UUID


class DigestJobsResponse(BaseModel):
    success: bool
    user_id: UUID
    started_at: str
    limit: int
    is_pro: bool


# ── Endpoints ──
@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/parse-resume", response_model=ParseResumeResponse)
def parse_resume(request: ParseResumeRequest):
    parser = PDFParser(headers=request.headers) if request.headers else PDFParser()
    result = parser.process(str(request.url))

    if not result.success:
        raise HTTPException(status_code=502, detail=result.error or "PDF processing failed")

    try:
        save_parsed_resume(str(request.user_id), result.full_text)
    except Exception:
        raise HTTPException(status_code=503, detail="Database operation failed")

    return ParseResumeResponse(
        success=True,
        user_id=request.user_id,
        extracted_at=result.extracted_at,
        error=result.error,
    )


@app.post("/analyze-resume", response_model=AnalyzeResumeResponse)
def analyze_resume(request: AnalyzeResumeRequest):
    text = fetch_parsed_resume(str(request.user_id))

    if not text:
        raise HTTPException(status_code=404, detail="No parsed resume found for this user")

    try:
        analysis = analyze_resume_text(text)
        review_payload = [analysis.model_dump()]
        save_resume_review(str(request.user_id), review_payload)
    except Exception as exc:
        logging.getLogger(__name__).error(
            f"AI analysis failed for user_id={request.user_id}: {exc}"
        )
        raise HTTPException(status_code=502, detail="AI analysis failed")

    return AnalyzeResumeResponse(
        success=True,
        user_id=request.user_id,
        analyzed_at=datetime.now(timezone.utc).isoformat(),
    )


@app.post("/digest-jobs", response_model=DigestJobsResponse)
def digest_jobs(request: DigestJobsRequest, background_tasks: BackgroundTasks):
    user_id = str(request.user_id)
    logger = logging.getLogger(__name__)

    # 1. Fetch profile and enforce rate limits
    try:
        profile = fetch_profile(user_id)
    except ValueError:
        raise HTTPException(status_code=404, detail="User profile not found")
    except Exception:
        raise HTTPException(status_code=503, detail="Database error")

    is_pro = bool(profile.get("is_pro_user"))
    last_digest = profile.get("last_digest_at")

    cooldown_hours = config.PRO_COOLDOWN_HOURS if is_pro else config.FREE_COOLDOWN_HOURS
    cooldown = timedelta(hours=cooldown_hours)
    now = datetime.now(timezone.utc)

    if last_digest:
        # Parse ISO string to datetime if needed
        if isinstance(last_digest, str):
            last_dt = datetime.fromisoformat(last_digest.replace("Z", "+00:00"))
        else:
            last_dt = last_digest

        if (now - last_dt) < cooldown:
            minutes_left = int((cooldown - (now - last_dt)).total_seconds() / 60)
            raise HTTPException(
                status_code=429,
                detail=f"Wait {minutes_left} minutes before next digest",
            )

    # 2. Lock immediately
    try:
        update_last_digest(user_id)
    except Exception:
        raise HTTPException(status_code=503, detail="Failed to update rate limit")

    # 3. Fetch resume text
    resume_text = fetch_parsed_resume(user_id)
    if not resume_text:
        raise HTTPException(status_code=404, detail="No parsed resume found. Parse a resume first.")

    # 4. Determine batch size
    limit = config.JOB_DIGEST_PRO_LIMIT if is_pro else config.JOB_DIGEST_FREE_LIMIT

    # 5. Queue background processing
    background_tasks.add_task(_process_job_digest, user_id, resume_text, limit)

    return DigestJobsResponse(
        success=True,
        user_id=request.user_id,
        started_at=now.isoformat(),
        limit=limit,
        is_pro=is_pro,
    )


def _process_job_digest(user_id: str, resume_text: str, limit: int) -> None:
    """Background task: score jobs one-by-one and insert matches >= 60."""
    logger = logging.getLogger(__name__)

    try:
        jobs = fetch_undigested_jobs(user_id, limit)
    except Exception as exc:
        logger.error(f"Failed to fetch jobs for digest: {exc}")
        return

    if not jobs:
        logger.info(f"No new jobs to digest for user_id={user_id}")
        return

    logger.info(f"Digesting {len(jobs)} jobs for user_id={user_id}")

    for job in jobs:
        external_id = job.get("external_id")
        title = job.get("title", "Unknown")
        company = job.get("company", "Unknown")

        try:
            match_result = evaluate_job_match(resume_text, job)
        except Exception as exc:
            logger.error(f"Groq failed for job {external_id}: {exc}")
            continue

        logger.info(f"Job {external_id} ({company} - {title}): score={match_result.match_score}")

        if match_result.match_score < 60:
            continue

        # Parse posted_at
        posted_at = None
        raw_posted = job.get("posted_at")
        if raw_posted:
            try:
                posted_at = datetime.fromisoformat(raw_posted.replace("Z", "+00:00")).isoformat()
            except (ValueError, AttributeError):
                posted_at = None

        payload = {
            "user_id": user_id,
            "external_id": external_id,
            "title": title,
            "company_name": company,
            "location": job.get("location"),
            "employment_type": None,
            "posted_at": posted_at,
            "match_score": match_result.match_score,
            "summary": match_result.summary,
            "job_link": job.get("url"),
            "key_requirements": match_result.key_requirements,
            "missing_skills": match_result.missing_skills,
        }

        try:
            insert_job_digest(payload)
            logger.info(f"Inserted job_digest for external_id={external_id}")
        except Exception as exc:
            logger.error(f"Failed to insert job_digest for {external_id}: {exc}")
            continue

    logger.info(f"Job digest complete for user_id={user_id}")