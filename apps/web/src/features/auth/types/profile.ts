export interface Profile {
    id: string;
    email: string;
    fullName: string | null;
    avatarUrl: string | null;
    onboardingCompleted: boolean;
    createdAt: string;
    updatedAt: string;
}