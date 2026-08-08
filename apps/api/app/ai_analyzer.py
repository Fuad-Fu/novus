import json
import logging
import time
from typing import List, Optional, Dict, Any

import groq
from groq import Groq
from pydantic import BaseModel, Field

from app import config

logger = logging.getLogger(__name__)

_client: Optional[Groq] = None


def _get_client() -> Groq:
    global _client
    if _client is None:
        _client = Groq(api_key=config.GROQ_API_KEY, max_retries=0)
    return _client


class ResumeFinding(BaseModel):
    id: str = Field(
        description="Unique ID starting with 's' for strength, 'i' for improvement, or 'a' for add (e.g., s1, i1, a1)."
    )
    title: str = Field(description="Short, impactful headline for the finding.")
    category: str = Field(
        description="Must be strictly one of: 'strength', 'improve', or 'add'."
    )
    description: str = Field(
        description="Concise, short 1-2 sentence actionable description addressed directly to you (using 'you' and 'your'). Avoid long paragraphs."
    )


class ResumeAnalysisSchema(BaseModel):
    score: int = Field(
        description="Overall resume score from 0 to 100 based on formatting, impact, clarity, and completeness."
    )
    score_level: str = Field(
        description="General qualitative score level (e.g., 'needs_improvement', 'fair', 'good', 'excellent')."
    )
    score_summary: str = Field(
        description="A brief, punchy 1-2 sentence overview evaluating your resume's overall standing."
    )
    findings: List[ResumeFinding] = Field(
        description="Comprehensive list of strengths (s), improvements (i), and additions (a)."
    )


class JobMatchResult(BaseModel):
    match_score: int = Field(
        description=(
            "Strict match score from 0 to 100. Be uncompromising: deduct heavily for missing mandatory "
            "technologies, required years of experience, or missing domain skills."
        )
    )
    summary: str = Field(
        description="Concise 1-2 sentence overview explaining the exact score and fit level. Keep it crisp."
    )
    key_requirements: List[str] = Field(
        default_factory=list,
        description="Concise list of core requirements/skills candidate satisfies (1-3 words per item)."
    )
    missing_skills: List[str] = Field(
        default_factory=list,
        description="Concise list of critical skills or tools required by the job but missing from resume (1-3 words per item)."
    )


def analyze_resume_text(resume_text: str, max_attempts: int = 5) -> ResumeAnalysisSchema:
    """
    Sends resume text to Groq LLM and returns structured analysis.
    Raises on persistent failure so the caller decides how to handle it.
    """
    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty")

    schema_json = json.dumps(ResumeAnalysisSchema.model_json_schema(), indent=2)

    system_prompt = (
        "You are an elite executive resume coach, ATS optimization expert, and technical recruiter.\n"
        "Analyze the provided resume text thoroughly.\n"
        "CRITICAL RULES:\n"
        "1. Address the user directly in the second person only ('you', 'your'). Never use third-person terms like 'the candidate or don't specify any name' .\n"
        "2. Keep all finding descriptions and the score summary short, crisp, and concise (maximum 1-2 brief sentences, similar to a punchy bullet point). Avoid long paragraphs.\n"
        "3. Ensure your findings use IDs starting with 's' for strengths, 'i' for improvements, and 'a' for additions.\n"
        "Return ONLY a valid JSON object strictly matching this schema:\n"
        f"{schema_json}"
    )

    user_prompt = f"--- MY RESUME TEXT TO ANALYZE ---\n{resume_text}"

    client = _get_client()
    backoff = 5

    for attempt in range(1, max_attempts + 1):
        try:
            response = client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                response_format={"type": "json_object"},
                temperature=0.2,
            )
            return ResumeAnalysisSchema.model_validate_json(
                response.choices[0].message.content
            )

        except groq.RateLimitError:
            if attempt == max_attempts:
                raise
            logger.warning(f"Groq rate limit (429). Retry in {backoff}s (attempt {attempt}/{max_attempts})")
            time.sleep(backoff)
            backoff *= 2

        except Exception:
            logger.exception(f"Groq call failed on attempt {attempt}")
            raise


def evaluate_job_match(resume_text: str, job: Dict[str, Any], max_attempts: int = 5) -> JobMatchResult:
    """
    Evaluate a single job posting against a resume.
    Raises on persistent failure.
    """
    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty")

    schema_json = json.dumps(JobMatchResult.model_json_schema(), indent=2)

    system_prompt = (
        "You are a smart technical recruiter and career advisor.\n"
        "Evaluate candidate fit using balanced, realistic criteria:\n"
        "1. FLEXIBLE ON EQUIVALENTS: Do NOT heavily penalize adjacent. Grant fair credit for equivalent experience.\n"
        "2. STRICT ON UNMATCHED GAPS: Strictly deduct points if a core requirement has ZERO overlap or no transferable skill present in the resume.\n"
        "3. Keep ALL outputs extremely concise, brief, and direct. Avoid verbose explanations.\n"
        "4. Address the user directly in the second person only ('you', 'your'). Never use third-person terms like 'the candidate ' and also DON'T specify the user's name .\n"
        "Return ONLY a valid JSON object strictly matching this schema:\n"
        f"{schema_json}"
    )

    user_prompt = f"""--- CANDIDATE RESUME ---
{resume_text}

--- JOB POSTING ---
Title: {job.get('title', '')}
Company: {job.get('company', '')}
Location: {job.get('location', '')}
Salary: {job.get('salary_range', '')}
Requirements: {job.get('requirements', '')}
Description:
{job.get('description', '')}
"""

    client = _get_client()
    backoff = 5

    for attempt in range(1, max_attempts + 1):
        try:
            response = client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                response_format={"type": "json_object"},
                temperature=0.0,
            )
            return JobMatchResult.model_validate_json(
                response.choices[0].message.content
            )

        except groq.RateLimitError:
            if attempt == max_attempts:
                raise
            logger.warning(f"Groq rate limit (429). Retry in {backoff}s (attempt {attempt}/{max_attempts})")
            time.sleep(backoff)
            backoff *= 2

        except Exception:
            logger.exception(f"Groq job match failed on attempt {attempt}")
            raise