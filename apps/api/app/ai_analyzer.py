import json
import logging
import time
from typing import List, Optional, Dict, Any, Literal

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
        description="Unique ID starting with 's' for strength or 'i' for improvement (e.g., s1, i1)."
    )
    title: str = Field(
        description="Short, impactful headline for the finding."
    )
    category: Literal["strength", "improve"] = Field(
        description="Must be strictly one of: 'strength' or 'improve'."
    )
    description: str = Field(
        description="Concise, short 1-2 sentence actionable description addressed directly to you (using 'you' and 'your'). Never use third-person terms or names."
    )


class ResumeRecommendation(BaseModel):
    id: str = Field(
        description="Unique ID starting with 'r' (e.g., r1, r2, r3)."
    )
    title: str = Field(
        description="Short headline for the recommended rewrite or fix."
    )
    current: str = Field(
        description="Exact quote or snippet from your resume that needs improvement."
    )
    section: str = Field(
        description="Section of the resume where this text appears (e.g., 'Summary', 'Experience', 'Projects', 'Skills')."
    )
    suggested: str = Field(
        description="Rewritten, high-impact version of the text ready to use on your resume."
    )
    description: str = Field(
        description="Brief 1-sentence explanation of why this change improves your resume."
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
        default_factory=list,
        description="List of maximum 4 key findings strictly categorized as 'strength' (s) or 'improve' (i)."
    )
    recommendations: List[ResumeRecommendation] = Field(
        default_factory=list,
        description="List of maximum 3 concrete line-by-line rewrite suggestions mapping weak text to strong alternatives."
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
    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty")

    system_prompt = (
        "You are an elite executive resume coach, ATS optimization expert, and technical recruiter.\n"
        "Analyze the provided resume text thoroughly.\n"
        "CRITICAL RULES:\n"
        "1. STRICT PERSONAL COACHING: Address the user directly in the second person only ('you', 'your'). "
        "NEVER use third-person phrases like 'the candidate', 'the applicant', or the user's name.\n"
        "2. Keep all finding descriptions, summaries, and recommendation explanations short, crisp, and concise "
        "(maximum 1-2 brief sentences). Avoid long paragraphs.\n"
        "3. FINDINGS LIMIT & CATEGORIES: Provide a MAXIMUM of 4 findings total. Categories must be strictly 'strength' or 'improve' "
        "(ID starting with 's' for strength and 'i' for improvement). Do NOT include any 'add' category.\n"
        "4. RECOMMENDATIONS LIMIT: Provide a MAXIMUM of 3 recommendations (IDs r1, r2, r3). Pull actual text snippets from the resume into 'current', "
        "specify the 'section', and supply strong, high-impact rewrites in 'suggested'.\n"
        "5. The resume input text is very scattered understand the users resume as much as you can, and also you have to consider formatting issues don't reduce score because of this\n"
        "6. Leave formatting issues since the resume is scattered text dont list formatting issues as areas to improve\n"
        "7. MANDATORY: Return ONLY a valid JSON object containing ALL FIVE top-level keys below:\n"
        '   - "score": integer from 0 to 100\n'
        '   - "score_level": string like "needs_improvement", "fair", "good", or "excellent"\n'
        '   - "score_summary": string, 1-2 sentences\n'
        '   - "findings": array of maximum 4 objects, each with {"id", "title", "category", "description"}\n'
        '   - "recommendations": array of maximum 3 objects, each with {"id", "title", "current", "section", "suggested", "description"}\n'
        "Do NOT omit 'recommendations'. Return actual analysis data only."
    )

    user_prompt = f"--- MY RESUME TEXT TO ANALYZE ---\n{resume_text}"

    client = _get_client()
    backoff = 5

    for attempt in range(1, max_attempts + 1):
        try:
            response = client.chat.completions.create(
                model="openai/gpt-oss-20b",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                response_format={"type": "json_object"},
                temperature=0.2,
            )
            raw_content = response.choices[0].message.content
            logger.debug(f"Groq raw response (analyze): {raw_content[:500]}")
            return ResumeAnalysisSchema.model_validate_json(raw_content)

        except groq.RateLimitError:
            if attempt == max_attempts:
                raise
            logger.warning(
                f"Groq rate limit (429). Retry in {backoff}s (attempt {attempt}/{max_attempts})")
            time.sleep(backoff)
            backoff *= 2

        except Exception:
            logger.error(
                f"Groq returned invalid JSON for analyze. Raw: {raw_content[:1000] if 'raw_content' in dir() else 'N/A'}")
            logger.exception(f"Groq call failed on attempt {attempt}")
            raise


def evaluate_job_match(resume_text: str, job: Dict[str, Any], max_attempts: int = 5) -> JobMatchResult:
    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty")

    system_prompt = (
        "You are a smart technical recruiter and career advisor.\n"
        "Evaluate candidate fit using balanced, realistic criteria:\n"
        "1. FLEXIBLE ON EQUIVALENTS: Do NOT heavily penalize adjacent skills. Grant fair credit for equivalent experience.\n"
        "2. STRICT ON UNMATCHED GAPS: Strictly deduct points if a core requirement has ZERO overlap or no transferable skill present in the resume.\n"
        "3. Keep ALL outputs extremely concise, brief, and direct. Avoid verbose explanations.\n"
        "4. Address the user directly in the second person only ('you', 'your'). "
        "Never use third-person terms like 'the candidate' and never specify the user's name.\n"
        "5. Return ONLY a valid JSON object with exactly these fields:\n"
        '   - "match_score": integer from 0 to 100\n'
        '   - "summary": string, 1-2 sentences explaining the score\n'
        '   - "key_requirements": array of strings (skills the candidate has, 1-3 words each)\n'
        '   - "missing_skills": array of strings (skills the candidate lacks, 1-3 words each)\n'
        "Do NOT return a JSON schema definition. Return actual evaluation data only."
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
                model="openai/gpt-oss-20b",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                response_format={"type": "json_object"},
                temperature=0.0,
            )
            raw_content = response.choices[0].message.content
            logger.debug(f"Groq raw response (match): {raw_content[:500]}")
            return JobMatchResult.model_validate_json(raw_content)

        except groq.RateLimitError:
            if attempt == max_attempts:
                raise
            logger.warning(
                f"Groq rate limit (429). Retry in {backoff}s (attempt {attempt}/{max_attempts})")
            time.sleep(backoff)
            backoff *= 2

        except Exception:
            logger.error(
                f"Groq returned invalid JSON for match. Raw: {raw_content[:1000] if 'raw_content' in dir() else 'N/A'}")
            logger.exception(f"Groq job match failed on attempt {attempt}")
            raise