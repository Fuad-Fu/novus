import logging
from datetime import datetime, timezone, timedelta
from typing import Any, Dict, List, Optional

from supabase import create_client, Client

from app import config

logger = logging.getLogger(__name__)

_client: Optional[Client] = None


def get_client() -> Client:
    global _client
    if _client is None:
        config.validate()
        _client = create_client(config.SUPABASE_URL, config.SUPABASE_KEY)
    return _client


def save_parsed_resume(user_id: str, content: str) -> Dict[str, Any]:
    client = get_client()
    payload = {
        "user_id": user_id,
        "content": content,
    }

    try:
        response = (
            client.table("parsed_resumes")
            .upsert(payload, on_conflict="user_id")
            .execute()
        )

        data = getattr(response, "data", []) or []
        if not data:
            return {"status": "unknown", "record": None}

        record = data[0]
        status = "updated" if record.get("updated_at") != record.get("created_at") else "inserted"
        return {"status": status, "record": record}

    except Exception as exc:
        logger.error(f"Supabase upsert failed on parsed_resumes: {exc}")
        raise


def fetch_parsed_resume(user_id: str) -> Optional[str]:
    """Return the content of a previously parsed resume, or None."""
    client = get_client()
    try:
        response = client.table("parsed_resumes").select("content").eq("user_id", user_id).single().execute()
        data = getattr(response, "data", None)
        return data.get("content") if data else None
    except Exception as exc:
        logger.error(f"Failed to fetch parsed resume for user_id={user_id}: {exc}")
        raise


def save_resume_review(user_id: str, analysis: List[Dict[str, Any]]) -> Dict[str, Any]:
    client = get_client()
    payload = {
        "user_id": user_id,
        "analysis": analysis,
    }

    try:
        response = (
            client.table("resume_reviews")
            .upsert(payload, on_conflict="user_id")
            .execute()
        )

        data = getattr(response, "data", []) or []
        if not data:
            return {"status": "unknown", "record": None}

        record = data[0]
        status = "updated" if record.get("updated_at") != record.get("created_at") else "inserted"
        return {"status": status, "record": record}

    except Exception as exc:
        logger.error(f"Supabase upsert failed on resume_reviews: {exc}")
        raise


# ── Job Digest Functions ──

def fetch_profile(user_id: str) -> Dict[str, Any]:
    """Fetch user profile with rate limit fields."""
    client = get_client()
    try:
        response = (
            client.table("profiles")
            .select("is_pro_user, last_digest_at")
            .eq("id", user_id)
            .single()
            .execute()
        )
        data = getattr(response, "data", None)
        if not data:
            raise ValueError(f"Profile not found for user_id={user_id}")
        return data
    except Exception as exc:
        logger.error(f"Failed to fetch profile for user_id={user_id}: {exc}")
        raise


def update_last_digest(user_id: str) -> None:
    """Lock out spam by updating timestamp immediately."""
    client = get_client()
    try:
        client.table("profiles").update(
            {"last_digest_at": datetime.now(timezone.utc).isoformat()}
        ).eq("id", user_id).execute()
    except Exception as exc:
        logger.error(f"Failed to update last_digest_at for user_id={user_id}: {exc}")
        raise


def fetch_undigested_jobs(user_id: str, limit: int) -> List[Dict[str, Any]]:
    """
    Fetch raw_jobs this user has never digested.
    Uses anti-join on job_digest(user_id, external_id).
    """
    client = get_client()
    try:
        # Supabase PostgREST supports .not_() for anti-joins via RPC or raw query
        # We use a raw RPC call for the anti-join since the Python client's
        # fluent API doesn't cleanly express NOT EXISTS subqueries.
        rpc_result = client.rpc(
            "get_undigested_jobs",
            {
                "p_user_id": user_id,
                "p_limit": limit,
            }
        ).execute()

        data = getattr(rpc_result, "data", []) or []
        return data

    except Exception as exc:
        # Fallback: if RPC doesn't exist, fetch all and filter in Python (inefficient but safe)
        logger.warning(f"RPC get_undigested_jobs failed, falling back: {exc}")
        try:
            response = client.table("raw_jobs").select("*").limit(limit * 3).execute()
            jobs = getattr(response, "data", []) or []

            # Fetch existing external_ids for this user
            digest_resp = (
                client.table("job_digest")
                .select("external_id")
                .eq("user_id", user_id)
                .execute()
            )
            existing = {r.get("external_id") for r in (getattr(digest_resp, "data", []) or [])}

            filtered = [j for j in jobs if j.get("external_id") and j["external_id"] not in existing]
            return filtered[:limit]

        except Exception as fallback_exc:
            logger.error(f"Fallback fetch also failed: {fallback_exc}")
            raise


def insert_job_digest(payload: Dict[str, Any]) -> None:
    """Insert a single scored job into job_digest."""
    client = get_client()
    try:
        client.table("job_digest").insert(payload).execute()
    except Exception as exc:
        logger.error(f"Failed to insert job_digest: {exc}")
        raise