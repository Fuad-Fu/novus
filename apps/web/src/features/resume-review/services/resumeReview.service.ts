import { supabase } from "@/lib/supabase";

import type {
    RawAnalysisItem,
    ResumeReviewData,
    ReviewLevel,
} from "../types/resumeReview";

const LEVEL_LABELS: Record<ReviewLevel, string> = {
    excellent: "Excellent",
    good: "Good",
    fair: "Fair",
    needs_improvement: "Needs Improvement",
};

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const resumeReviewService = {
    async triggerAnalysis(userId: string): Promise<void> {
        const response = await fetch(
            `${API_BASE_URL}/analyze-resume`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    user_id: userId,
                }),
            },
        );

        if (!response.ok) {
            throw new Error(
                `Analysis server error (Status ${response.status})`,
            );
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(
                result.error || "Failed to analyze resume",
            );
        }
    },

    async getReview(
        forceRefresh = false,
    ): Promise<ResumeReviewData | null> {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            throw new Error("User not authenticated");
        }

        /*
         * 1. Return existing review when available.
         */
        if (!forceRefresh) {
            const { data, error } = await supabase
                .from("resume_reviews")
                .select("*")
                .eq("user_id", user.id)
                .maybeSingle();

            if (error) {
                throw error;
            }

            if (data?.analysis) {
                return this.mapFromDatabase(data);
            }
        }

        /*
         * 2. Generate a fresh analysis.
         */
        await this.triggerAnalysis(user.id);

        /*
         * 3. Fetch the newly generated review.
         */
        const { data: newData, error: fetchError } =
            await supabase
                .from("resume_reviews")
                .select("*")
                .eq("user_id", user.id)
                .single();

        if (fetchError) {
            throw fetchError;
        }

        if (!newData?.analysis) {
            return null;
        }

        return this.mapFromDatabase(newData);
    },

    mapFromDatabase(dbRow: {
        id: string;
        updated_at: string;
        analysis: RawAnalysisItem | RawAnalysisItem[];
    }): ResumeReviewData {
        /*
         * The new database format is:
         *
         * analysis: {
         *   version,
         *   score,
         *   score_level,
         *   score_summary,
         *   findings,
         *   recommendations
         * }
         *
         * The array fallback keeps this compatible with
         * previously stored analysis records.
         */
        const analysisData: RawAnalysisItem = Array.isArray(
            dbRow.analysis,
        )
            ? dbRow.analysis[0]
            : dbRow.analysis;

        if (!analysisData) {
            throw new Error("Invalid resume analysis data");
        }

        const findings = analysisData.findings ?? [];

        const level: ReviewLevel =
            analysisData.score_level ?? "good";

        return {
            id: dbRow.id,

            reviewedAt: new Date(
                dbRow.updated_at,
            ).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            }),

            score: {
                value: analysisData.score ?? 0,
                level,
                label: LEVEL_LABELS[level],
                summary: analysisData.score_summary ?? "",
            },

            strengths: findings.filter(
                (finding) =>
                    finding.category === "strength",
            ),

            improvements: findings.filter(
                (finding) =>
                    finding.category === "improve",
            ),

            additions: findings.filter(
                (finding) =>
                    finding.category === "add",
            ),

            recommendations:
                analysisData.recommendations ?? [],
        };
    },
};