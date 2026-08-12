import { useState, useEffect, useCallback } from "react";
import { aiInsightsService, type InsightItem } from "../services/aiInsights.service";

export function useAIInsights() {
    const [insights, setInsights] = useState<InsightItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchInsights = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await aiInsightsService.getOrGenerateInsights();
            setInsights(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load AI insights");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchInsights();
    }, [fetchInsights]);

    return {
        insights,
        loading,
        error,
        refetch: fetchInsights,
    };
}