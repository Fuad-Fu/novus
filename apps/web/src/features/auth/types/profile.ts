export interface Profile {
    id: string;
    email: string;

    full_name: string | null;
    avatar_url: string | null;

    onboarding_completed: boolean;

    job_titles?: string[] | null;
    experience_level?: string | null;
    employment_types?: string[] | null;

    resume_url?: string | null;
    resume_parsed?: boolean;
    is_pro_user?: boolean;

    created_at: string;
    updated_at: string;
}