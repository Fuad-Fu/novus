import { useCallback, useEffect } from "react";
import { resumeReviewService } from "../services/resumeReview.service";
import { useResumeReviewStore } from "../stores/resumeReview.store";

export function useResumeReview() {
    const { data, loading, error, setData, setLoading, setError } = useResumeReviewStore();

    const fetchReview = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await resumeReviewService.getReview();
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load resume review");
        } finally {
            setLoading(false);
        }
    }, [setData, setLoading, setError]);

    useEffect(() => {
        void fetchReview();
    }, [fetchReview]);

    return {
        data,
        loading,
        error,
        refetch: fetchReview,
    };
}