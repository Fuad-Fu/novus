// features/applications/types/application.ts

export type ApplicationStatus = "applied" | "interviewing" | "offer" | "rejected";

export interface Application {
    id: string;
    title: string;
    company: string;
    location: string;
    score: number;
    status: ApplicationStatus;
    date: string;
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

export type ApplicationSort = "recent" | "score" | "company";

export interface ApplicationFilters {
    search: string;
    status: ApplicationStatus | "all";
    sort: ApplicationSort;
}

export interface UpdateApplicationPayload {
    status?: ApplicationStatus;
    notes?: string;
}