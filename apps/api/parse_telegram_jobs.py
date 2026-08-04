"""
parse_telegram_jobs.py

Parses raw Telegram messages into structured job data matching the raw_jobs schema.
Optionally inserts directly into Supabase.

Usage:
    python parse_telegram_jobs.py
"""

import json
import re
from datetime import datetime
from pathlib import Path
from typing import List, Dict, Any, Optional
import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

INPUT_FILE = Path("raw_telegram_posts.json")
OUTPUT_FILE = Path("raw_jobs_structured.json")

# Supabase
# Supabase
# Supabase
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY") or os.getenv("SUPABASE_SERVICE_KEY") or os.getenv("SUPABASE_KEY")
INSERT_TO_SUPABASE = True

PATTERNS = {
    "title": [
        r"Job Title:\s*(?:[*]+)?\s*([^\n]+)",
        r"Position\s*[:：]\s*([^\n]+)",
        r"Vacancy\s*[:：]\s*([^\n]+)",
        r"Hiring\s*[:：]\s*([^\n]+)",
        r"Job\s*[:：]\s*([^\n]+)",
    ],
    "company": [
        r"Company\s*[:：]\s*([^\n]+)",
        r"__at\s+([^*]+)__",
        r"Verified Company ✅\s*\n([^\n]+)",
        r"At\s+([A-Z][a-zA-Z0-9\s&]+)",
        r"Company:\s*([^\n]+)",
    ],
    "location": [
        r"Location\s*[:：]\s*([^\n]+)",
        r"Work Location\s*[:：]\s*([^\n]+)",
        r"Place of work\s*[:：]\s*([^\n]+)",
        r"Duty station\s*[:：]\s*([^\n]+)",
    ],
    "deadline": [
        r"Deadline\s*[:：]\s*([^\n]+)",
        r"Application Deadline\s*[:：]\s*([^\n]+)",
        r"Closing Date\s*[:：]\s*([^\n]+)",
        r"Apply by\s*[:：]\s*([^\n]+)",
    ],
    "salary": [
        r"Salary\s*[:：]\s*([^\n]+)",
        r"Salary/Compensation\s*[:：]\s*([^\n]+)",
        r"Compensation\s*[:：]\s*([^\n]+)",
        r"Salary Range\s*[:：]\s*([^\n]+)",
    ],
    "requirements": [
        r"Requirements\s*[:：]\s*([^\n]+)",
        r"Qualification\s*[:：]\s*([^\n]+)",
        r"Education\s*[:：]\s*([^\n]+)",
        r"Experience\s*[:：]\s*([^\n]+)",
    ],
}


def extract_field(text: str, patterns: List[str], default: str = "") -> str:
    """Extract a field using multiple regex patterns."""
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(1).strip()
    return default


def is_job_post(text: str) -> bool:
    """Quick check if a message is likely a job posting."""
    if not text:
        return False
    keywords = [
        "job", "vacancy", "hiring", "position", "apply",
        "recruitment", "career", "opportunity", "employment",
        "job title", "position", "work location"
    ]
    text_lower = text.lower()
    return any(kw in text_lower for kw in keywords)


def parse_message(msg: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Parse a raw Telegram message into a structured job matching raw_jobs schema."""
    text = msg.get("text", "")
    channel = msg.get("channel", "")

    if not text or not is_job_post(text):
        return None

    # Extract fields
    title = extract_field(text, PATTERNS["title"])
    company = extract_field(text, PATTERNS["company"])
    location = extract_field(text, PATTERNS["location"])
    deadline = extract_field(text, PATTERNS["deadline"])
    salary = extract_field(text, PATTERNS["salary"])
    requirements = extract_field(text, PATTERNS["requirements"])

    # Fallbacks
    if not title:
        first_line = text.split("\n")[0] if text.split("\n") else ""
        title = first_line[:100] if first_line else "Unknown Position"

    if not company:
        # Try to find in "at" pattern
        if "at" in text[:100]:
            match = re.search(r"at\s+([A-Z][a-zA-Z0-9\s&]+)", text[:200])
            if match:
                company = match.group(1).strip()

    # Clean title (remove markdown)
    title = re.sub(r'[*_#]', '', title).strip()

    # Build external_id
    external_id = msg.get("key", "")
    if not external_id:
        external_id = f"telegram:{channel}:{msg.get('message_id', '')}"

    return {
        "external_id": external_id,
        "source": "telegram",
        "channel": channel,
        "title": title[:255] if title else "Unknown Position",
        "company": (company or "Unknown Company")[:255],
        "location": (location or "")[:255],
        "description": text[:5000],
        "requirements": (requirements or "")[:1000],
        "salary_range": (salary or "")[:255],
        "posted_at": msg.get("date", ""),
        "url": msg.get("link", ""),
        "raw_html": None,
        "scraped_at": datetime.now().isoformat(),
        "ai_processed": False,
        "processed_at": None,
        "error": None,
    }


def main():
    print("=" * 60)
    print("📝 Parsing Telegram Messages into Structured Jobs")
    print("=" * 60)

    # Load raw messages
    if not INPUT_FILE.exists():
        print(f"❌ Input file not found: {INPUT_FILE}")
        print("📝 Create raw_telegram_posts.json with your Telegram messages")
        return

    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        raw_messages = json.load(f)

    print(f"📄 Loaded {len(raw_messages)} raw messages")

    # Parse each message
    parsed_jobs = []
    skipped = 0

    for msg in raw_messages:
        job = parse_message(msg)
        if job:
            parsed_jobs.append(job)
        else:
            skipped += 1

    print(f"✅ Parsed {len(parsed_jobs)} job postings")
    print(f"⏭️  Skipped {skipped} non-job messages")

    # Save to JSON
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(parsed_jobs, f, indent=2, ensure_ascii=False)

    print(f"💾 Saved to: {OUTPUT_FILE}")

    # Insert into Supabase
    if INSERT_TO_SUPABASE and parsed_jobs:
        if not SUPABASE_URL or not SUPABASE_KEY:
            print("⚠️  SUPABASE_URL or SUPABASE_KEY not found in .env")
            print("   Skipping Supabase insertion.")
        else:
            print("\n📤 Inserting into Supabase...")
            supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

            inserted = 0
            errors = 0

            for job in parsed_jobs:
                try:
                    # Try to insert
                    result = supabase.table("raw_jobs").insert(job).execute()
                    inserted += 1
                except Exception as e:
                    # Check if it's a duplicate key error
                    if "duplicate key" in str(e).lower():
                        print(f"   ⏭️  Duplicate: {job['external_id']}")
                    else:
                        print(f"   ❌ Error: {e}")
                        errors += 1

            print(f"\n✅ Inserted {inserted} new jobs into raw_jobs")
            if errors:
                print(f"⚠️  {errors} errors (likely duplicates)")

    # Print a preview
    if parsed_jobs:
        print("\n📋 Preview (first 3 jobs):")
        print("-" * 60)
        for i, job in enumerate(parsed_jobs[:3], 1):
            print(f"{i}. {job['title']}")
            print(f"   Company: {job['company']}")
            print(f"   Location: {job['location']}")
            print(f"   Channel: @{job['channel']}")
            print("-" * 60)


if __name__ == "__main__":
    main()
