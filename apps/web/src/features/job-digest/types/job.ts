export type JobStatus = "pending" | "applied" | "reviewed" | "dismissed";

export type JobSort = "match" | "recent";

export interface Job {
    id: string;
    title: string;
    companyName: string;
    companyLogo: string | null;
    location: string;
    employmentType: string;
    postedAt: string;
    matchScore: number;
    summary: string;
    jobLink: string;
    keyRequirements: string[];
    missingSkills: string[];
    status: JobStatus;
}

export interface JobDigestFilters {
    search: string;
    sort: JobSort;
}