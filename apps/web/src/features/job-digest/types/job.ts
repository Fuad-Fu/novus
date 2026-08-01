export type JobExperienceLevel =
    | "entry"
    | "junior"
    | "mid"
    | "senior"
    | "lead";

export type EmploymentType =
    | "full-time"
    | "part-time"
    | "contract"
    | "internship"
    | "remote";

export interface Company {
    id: string;
    name: string;
    logoUrl?: string | null;
}

export interface MatchInsight {
    summary: string;
    missingSkills: string[];
}

export interface Job {
    id: string;

    title: string;

    companyName: string;

    companyLogo: string | null;

    location: string;

    employmentType: string;

    experienceLevel: string;

    postedAt: string;

    matchScore: number;

    summary: string;

    missingSkills: string[];

    status: "pending" | "approved" | "dismissed";
}

export type JobSort =
    | "match"
    | "recent";

export interface JobDigestFilters {
    search: string;

    sort: JobSort;
}