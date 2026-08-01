import { create } from "zustand";
import type { Resume } from "../types/profile";

interface ResumeState {
    resume: Resume | null;

    uploading: boolean;

    setResume: (resume: Resume | null) => void;

    setUploading: (uploading: boolean) => void;

    clear: () => void;
}

export const useResumeStore = create<ResumeState>((set) => ({
    resume: null,

    uploading: false,

    setResume: (resume) =>
        set({
            resume,
        }),

    setUploading: (uploading) =>
        set({
            uploading,
        }),

    clear: () =>
        set({
            resume: null,
            uploading: false,
        }),
}));