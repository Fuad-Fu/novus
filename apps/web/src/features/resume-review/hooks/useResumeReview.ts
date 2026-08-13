// features/resume-review/hooks/useResumeReview.ts

import { useCallback, useEffect } from "react";
import { resumeReviewService } from "../services/resumeReview.service";
import { useResumeReviewStore } from "../stores/resumeReview.store";
import { useResume } from "@/features/profile";

import { triggerResumeParse } from "@/features/dashboard/services/resumeParse.service";
import { useProfile } from "@/features/auth";
import { supabase } from "@/lib/supabase";

export function useResumeReview() {
    const { data, loading, error, setData, setLoading, setError } = useResumeReviewStore();
    const { uploadResume } = useResume();
    const { profile } = useProfile();

    const parseResume = useCallback(async (overrideUrl?: string) => {
        const userId = profile?.id;
        if (!userId) throw new Error("User ID not found");

        let url = overrideUrl;

        if (!url) {
            const { data, error } = await supabase
                .from("profiles")
                .select("resume_url")
                .eq("id", userId)
                .maybeSingle();

            if (error || !data) {
                console.error("Failed to fetch user resume URL:", error?.message);
            }
            url = data?.resume_url;
        }

        if (!url) throw new Error("No resume URL available to parse");

        await triggerResumeParse({ user_id: userId, url });
    }, [profile?.id]);

    const fetchReview = useCallback(async (forceRefresh = false) => {
        setLoading(true);
        setError(null);
        try {
            const result = await resumeReviewService.getReview(forceRefresh);
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load resume review");
        } finally {
            setLoading(false);
        }
    }, [setData, setLoading, setError]);

    const uploadAndReanalyze = useCallback(async (file: File) => {
        setLoading(true);
        setError(null);
        try {
            const newResumeUrl = await uploadResume(file, true);
            await parseResume(newResumeUrl);
            setData(null);
            const result = await resumeReviewService.getReview(true);
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to re-analyze resume");
        } finally {
            setLoading(false);
        }
    }, [uploadResume, parseResume, setData, setLoading, setError]);

    useEffect(() => {
        void fetchReview();
    }, [fetchReview]);

    return {
        data,
        loading,
        error,
        refetch: () => fetchReview(true),
        uploadAndReanalyze,
    };
}