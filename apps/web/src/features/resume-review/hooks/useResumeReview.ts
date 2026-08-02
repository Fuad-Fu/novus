import { useCallback, useEffect } from "react";
import { resumeReviewService } from "../services/resumeReview.service";
import { useResumeReviewStore } from "../stores/resumeReview.store";

export function useResumeReview() {
    const { data, loading, error, isRerunning, setData, setLoading, setError, setRerunning } =
        useResumeReviewStore();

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

    const reRunReview = useCallback(async () => {
        setRerunning(true);
        setError(null);
        try {
            const result = await resumeReviewService.reRunReview();
            setData(result);
            return result;
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to re-run review");
            throw err;
        } finally {
            setRerunning(false);
        }
    }, [setData, setRerunning, setError]);

    useEffect(() => {
        void fetchReview();
    }, [fetchReview]);

    return {
        data,
        loading,
        error,
        isRerunning,
        fetchReview,
        reRunReview,
    };
}