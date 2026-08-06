import { create } from "zustand";
import type { ResumeReviewData } from "../types/resumeReview";

interface ResumeReviewStore {
    data: ResumeReviewData | null;
    loading: boolean;
    error: string | null;

    setData: (data: ResumeReviewData | null) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clear: () => void;
}

export const useResumeReviewStore = create<ResumeReviewStore>((set) => ({
    data: null,
    loading: true,
    error: null,

    setData: (data) => set({ data, error: null }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
    clear: () => set({ data: null, loading: false, error: null }),
}));