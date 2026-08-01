export interface Resume {
    name: string;

    size: number;

    uploadedAt: string | null;

    updatedAt: string | null;
}
export interface UserPreferences {
    jobTitles: string[];
    experienceLevel: string;
    workModes: string[];
}

export type ExperienceLevel = "entry" | "junior" | "mid" | "senior" | "lead";

export type WorkMode = "fulltime" | "parttime" | "remote" | "internship";

export interface UpdatePreferencesPayload {
    jobTitles?: string[];
    experienceLevel?: ExperienceLevel;
    workModes?: WorkMode[];
}

export interface ProfileFormValues {
    displayName: string;
    bio: string;
}

export interface PreferencesFormValues {
    jobTitles: string[];
    experienceLevel: ExperienceLevel;
    workModes: WorkMode[];
}