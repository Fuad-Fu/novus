import { supabase } from "@/lib/supabase";

export interface InsightItem {
    id: string;
    category: "strength" | "improve" | "add";
    title: string;
    description: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const aiInsightsService = {
    async getOrGenerateInsights(): Promise<InsightItem[]> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("User not authenticated");

        // 1. Check database first
        const { data, error } = await supabase
            .from("resume_reviews")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle();

        if (error) {
            console.error("Error fetching resume_reviews for AI Insights:", error);
            throw error;
        }

        // 2. If DB record exists, safely map findings immediately
        if (data && data.analysis && this.hasValidAnalysis(data.analysis)) {
            return this.extractTopInsights(data.analysis);
        }

        // 3. If no DB record exists, trigger backend analysis
        await this.triggerAnalysis(user.id);

        // 4. Query DB again for the newly saved record
        const { data: newData, error: fetchError } = await supabase
            .from("resume_reviews")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle();

        if (fetchError) throw fetchError;
        if (!newData || !newData.analysis) return [];

        return this.extractTopInsights(newData.analysis);
    },

    async triggerAnalysis(userId: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: userId }),
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.detail || `Analysis server error (${response.status})`);
        }

        const result = await response.json();
        if (result.success === false) {
            throw new Error(result.error || "Failed to analyze resume");
        }
    },

    hasValidAnalysis(analysis: unknown): boolean {
        if (!analysis) return false;
        if (Array.isArray(analysis)) return analysis.length > 0;
        if (typeof analysis === "object") return Object.keys(analysis).length > 0;
        return false;
    },

    extractTopInsights(analysis: unknown): InsightItem[] {
        let raw = analysis;

        // Handle stringified JSON from database
        if (typeof raw === "string") {
            try {
                raw = JSON.parse(raw);
            } catch {
                raw = {};
            }
        }

        // Handle array vs object structures safely
        const analysisData = Array.isArray(raw) ? raw[0] : raw;
        const rawFindings = Array.isArray(analysisData?.findings) ? analysisData.findings : [];

        // Filter actionable insights ('improve' or 'add') and safely map properties
        const actionables = rawFindings.filter(
            (f: Record<string, unknown>) => f?.category === "improve" || f?.category === "add"
        );

        return actionables
            .map((f: Record<string, unknown>, idx: number) => ({
                id: (f.id as string) || `insight-${idx}`,
                category: (f.category as InsightItem["category"]) || "improve",
                title: (f.title as string) || "Recommendation",
                description: (f.description as string) || "",
            }))
            .slice(0, 3); // Take top 3 for dashboard widget
    },
};