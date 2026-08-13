import { supabase } from "@/lib/supabase";
import type { ResumeReviewData, RawAnalysisItem, ReviewLevel } from "../types/resumeReview";

const LEVEL_LABELS: Record<ReviewLevel, string> = {
    excellent: "Excellent",
    good: "Good",
    fair: "Fair",
    needs_improvement: "Needs Improvement",
};

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const resumeReviewService = {
    async triggerAnalysis(userId: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ user_id: userId }),
        });

        if (!response.ok) {
            throw new Error(`Analysis server error (Status ${response.status})`);
        }

        const result = await response.json();
        if (!result.success) {
            throw new Error(result.error || "Failed to analyze resume");
        }
    },

    async getReview(forceRefresh = false): Promise<ResumeReviewData | null> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("User not authenticated");

        // 1. Check cached review if forceRefresh is false
        if (!forceRefresh) {
            const { data, error } = await supabase
                .from("resume_reviews")
                .select("*")
                .eq("user_id", user.id)
                .maybeSingle();

            if (error) throw error;

            if (data && data.analysis && (Array.isArray(data.analysis) ? data.analysis.length > 0 : Boolean(data.analysis))) {
                return this.mapFromDatabase(data);
            }
        }

        // 2. Trigger fresh backend analysis
        await this.triggerAnalysis(user.id);

        // 3. Fetch newly saved record
        const { data: newData, error: fetchError } = await supabase
            .from("resume_reviews")
            .select("*")
            .eq("user_id", user.id)
            .single();

        if (fetchError) throw fetchError;
        if (!newData || !newData.analysis) return null;

        return this.mapFromDatabase(newData);
    },

    mapFromDatabase(dbRow: { id: string; updated_at: string; analysis: RawAnalysisItem[] | RawAnalysisItem }): ResumeReviewData {
        const analysisData: RawAnalysisItem = Array.isArray(dbRow.analysis)
            ? dbRow.analysis[0]
            : dbRow.analysis;

        const findings = analysisData?.findings || [];
        const level = analysisData?.score_level || "good";

        return {
            id: dbRow.id,
            reviewedAt: new Date(dbRow.updated_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            }),
            score: {
                value: analysisData?.score ?? 0,
                level,
                label: LEVEL_LABELS[level] || "Good",
                summary: analysisData?.score_summary || "",
            },
            strengths: findings.filter((f) => f.category === "strength"),
            improvements: findings.filter((f) => f.category === "improve"),
            additions: findings.filter((f) => f.category === "add"),
        };
    },
};