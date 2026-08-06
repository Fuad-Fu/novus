export type ApplicationStatus = "applied" | "interviewing" | "offer" | "rejected";
export type ApplicationSort = "recent" | "score" | "company";

export interface Application {
    id: string;
    jobId?: string;
    title: string;
    company: string;
    location: string;
    status: ApplicationStatus;
    score: number;
    notes: string;
    createdAt: string;
    updatedAt: string;
}

export interface ApplicationStats {
    total: number;
    interviewing: number;
    offers: number;
    rejected: number;
}