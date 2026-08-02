import type { ResumeReviewData } from "../types/resumeReview";
import { SEED_REVIEW_DATA } from "./seedData";

export const resumeReviewService = {
    async getReview(): Promise<ResumeReviewData> {
        await new Promise((resolve) => setTimeout(resolve, 1600));
        return SEED_REVIEW_DATA;
    },

    async reRunReview(): Promise<ResumeReviewData> {
        await new Promise((resolve) => setTimeout(resolve, 1600));
        return {
            ...SEED_REVIEW_DATA,
            reviewedAt: "Reviewed just now",
        };
    },
};