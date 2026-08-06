export type ReviewLevel = "excellent" | "good" | "fair" | "needs_improvement";
export type FindingCategory = "strength" | "improve" | "add";

export interface ReviewFinding {
    id: string;
    title: string;
    description: string;
    category: FindingCategory;
    tags?: string[];
}

export interface RawAnalysisItem {
    score: number;
    score_level: ReviewLevel;
    score_summary: string;
    findings: ReviewFinding[];
}

export interface ReviewScore {
    value: number;
    level: ReviewLevel;
    label: string;
    summary: string;
}

export interface ResumeReviewData {
    id: string;
    reviewedAt: string;
    score: ReviewScore;
    strengths: ReviewFinding[];
    improvements: ReviewFinding[];
    additions: ReviewFinding[];
}