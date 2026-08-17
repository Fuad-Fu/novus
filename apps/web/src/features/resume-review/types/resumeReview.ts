export type ReviewLevel =
    | "excellent"
    | "good"
    | "fair"
    | "needs_improvement";

export type FindingCategory =
    | "strength"
    | "improve"
    | "add";

export interface ReviewFinding {
    id: string;
    title: string;
    description: string;
    category: FindingCategory;
    tags?: string[];
}

export interface ReviewRecommendation {
    id: string;
    title: string;
    section: string;
    description: string;
    current: string;
    suggested: string;
}

export interface RawAnalysisItem {
    version: number;

    score: number;
    score_level: ReviewLevel;
    score_summary: string;

    findings: ReviewFinding[];

    recommendations: ReviewRecommendation[];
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

    recommendations: ReviewRecommendation[];
}