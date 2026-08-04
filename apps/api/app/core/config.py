from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    TELEGRAM_API_ID: int
    TELEGRAM_API_HASH: str
    TELEGRAM_PHONE: str
    TELEGRAM_CHANNELS: List[str] = ["freelance_ethio", "ethio_job_vacancy1", "ethiojobsofficial"]
    # Supabase
    SUPABASE_URL: str
    SUPABASE_KEY: str
    SUPABASE_SERVICE_KEY: str
    
    # Groq API
    GROQ_API_KEY: str
    
    # JWT
    JWT_ALGORITHM: str = "HS256"
    JWT_SECRET: str
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # Environment
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    
    # Supabase Storage
    RESUME_BUCKET: str = "resumes"
    job_fetch_interval_hours: int = 6
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()