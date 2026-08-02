export type ReviewScoreLevel = "excellent" | "good" | "fair" | "needs_improvement";

export interface ReviewScore {
    value: number;
    level: ReviewScoreLevel;
    label: string;
    color: string;
    summary: string;
}

export interface ReviewFinding {
    id: string;
    title: string;
    description: string;
    category: "strength" | "improve" | "add";
    tags: string[];
}

export interface ReviewChecklistItem {
    id: string;
    label: string;
    description: string;
    status: "pass" | "flag" | "fail";
}

export interface ResumeReviewData {
    fileName: string;
    reviewedAt: string;
    score: ReviewScore;
    strengths: ReviewFinding[];
    improvements: ReviewFinding[];
    additions: ReviewFinding[];
    atsFlags: ReviewChecklistItem[];
}

export interface ResumeReviewState {
    data: ResumeReviewData | null;
    loading: boolean;
    error: string | null;
    isRerunning: boolean;
}