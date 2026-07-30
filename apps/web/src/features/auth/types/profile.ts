export interface Profile {
    id: string;
    email: string;
    fullName: string | null;
    avatarUrl: string | null;
    onboardingCompleted: boolean;
    jobTitles?: string[] | null;
    experienceLevel?: string | null;
    employmentTypes?: string[] | null;
    resumeUrl?: string | null;
    createdAt: string;
    updatedAt: string;
}