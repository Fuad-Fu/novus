// features/dashboard/hooks/useAIInsights.ts

import { useState, useEffect, useCallback } from "react";
import { aiInsightsService, type InsightItem } from "../services/aiInsights.service";

export function useAIInsights() {
    const [insights, setInsights] = useState<InsightItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Initial fetch on mount using standard React promise chain
    useEffect(() => {
        let isMounted = true;

        aiInsightsService
            .getOrGenerateInsights()
            .then((data) => {
                if (isMounted) {
                    setInsights(data);
                    setError(null);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err instanceof Error ? err.message : "Failed to load AI insights");
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    // Manual refetch handler for user actions (e.g. button click)
    const refetch = useCallback(() => {
        setLoading(true);
        setError(null);

        aiInsightsService
            .getOrGenerateInsights()
            .then((data) => {
                setInsights(data);
                setError(null);
            })
            .catch((err) => {
                setError(err instanceof Error ? err.message : "Failed to load AI insights");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return {
        insights,
        loading,
        error,
        refetch,
    };
}