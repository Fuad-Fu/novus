# Novus — AI-Powered Job Application Tracker

> A Modern AI-powered job search command center

## Overview
Novus automates job discovery. Users set up their profile once and review a daily digest of perfect matches.

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui + Base UI
- FastAPI
- PostgreSQL (Supabase)
- Groq

## Folder Structure Overview
```
novus/
├── apps/
│   ├── web/          # Frontend
│       ├── src/...
│ 
│   ├── api/          # Backend 
│       ├── app/...
```
## Getting Started

Prerequisites: Node.js and Package Manager: pnpm
```sh
pnpm install                 # install dependencies
pnpm dev:web                 # start the dev server
pnpm --filter web lint       # lint test
pnpm --filter web build      # production build
```

## Environment

Frontend - apps/web
```env
VITE_SUPABASE_URL="https://<project-ref>.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="<publishable-key>"
VITE_API_URL=your-backend-api
```

Backend - apps/api
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
GROQ_API_KEY=your-groq-key
ALLOWED_ORIGINS=the deployed-frontend-link, http://localhost:5173

# Optional
REQUEST_TIMEOUT=60
MAX_RETRIES=3
JOB_DIGEST_FREE_LIMIT=10
JOB_DIGEST_PRO_LIMIT=20
FREE_COOLDOWN_HOURS=6
PRO_COOLDOWN_HOURS=3
```

## Local Development - Backend

```bash
# 1. Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment
cp .env.example .env
# Edit .env with your real keys

# 4. Run
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
