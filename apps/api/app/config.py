import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
SUPABASE_KEY: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")

REQUEST_TIMEOUT: int = int(os.getenv("REQUEST_TIMEOUT", "60"))
MAX_RETRIES: int = int(os.getenv("MAX_RETRIES", "3"))
MIN_TEXT_LENGTH: int = int(os.getenv("MIN_TEXT_LENGTH", "10"))
OUTPUT_DIR: Path = Path(os.getenv("OUTPUT_DIR", "./tmp"))
LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO")

# Job digest limits
JOB_DIGEST_FREE_LIMIT: int = int(os.getenv("JOB_DIGEST_FREE_LIMIT", "10"))
JOB_DIGEST_PRO_LIMIT: int = int(os.getenv("JOB_DIGEST_PRO_LIMIT", "20"))
FREE_COOLDOWN_HOURS: int = int(os.getenv("FREE_COOLDOWN_HOURS", "6"))
PRO_COOLDOWN_HOURS: int = int(os.getenv("PRO_COOLDOWN_HOURS", "3"))

_validated = False


def validate() -> None:
    global _validated
    if _validated:
        return

    missing = [
        k for k, v in {
            "SUPABASE_URL": SUPABASE_URL,
            "SUPABASE_SERVICE_ROLE_KEY": SUPABASE_KEY,
            "GROQ_API_KEY": GROQ_API_KEY,
        }.items()
        if not v
    ]

    if missing:
        raise RuntimeError(f"Missing environment variables: {', '.join(missing)}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    _validated = True