import { create } from "zustand";
import type { ResumeReviewData } from "../types/resumeReview";

interface ResumeReviewStore {
    data: ResumeReviewData | null;
    loading: boolean;
    error: string | null;
    isRerunning: boolean;

    setData: (data: ResumeReviewData) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setRerunning: (isRerunning: boolean) => void;
    clear: () => void;
}

export const useResumeReviewStore = create<ResumeReviewStore>((set) => ({
    data: null,
    loading: false,
    error: null,
    isRerunning: false,

    setData: (data) =>
        set({
            data,
            error: null,
        }),

    setLoading: (loading) => set({ loading }),

    setError: (error) => set({ error }),

    setRerunning: (isRerunning) => set({ isRerunning }),

    clear: () =>
        set({
            data: null,
            loading: false,
            error: null,
            isRerunning: false,
        }),
}));