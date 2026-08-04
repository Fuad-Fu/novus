// src/types/api.ts

// Generic API response type - using `unknown` instead of `any`
export interface ApiResponse<T = unknown> {
    data?: T;
    error?: string;
    message?: string;
}

// Job types
export interface JobData {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    requirements: string;
    salary_range: string;
    posted_at: string;
    url: string;
    source: string;
    channel: string;
    ai_processed: boolean;
    match_score?: number;
    missing_skills?: string[];
}

// Application types
export interface ApplicationData {
    id: string;
    job_id: string;
    job_title: string;
    company: string;
    status: string;
    notes: string;
    applied_at: string;
    updated_at: string;
}

// Dashboard types
export interface DashboardStatsData {
    active_applications: number;
    saved_jobs: number;
    interviews: number;
    in_review: number;
    applications_sent: number;
    response_rate: number;
    average_match_score: number;
}

// Profile types
export interface ProfileData {
    id: string;
    email: string;
    full_name: string;
    avatar_url: string;
    experience_level: string;
    work_mode: string;
    locations: string[];
    job_types: string[];
}