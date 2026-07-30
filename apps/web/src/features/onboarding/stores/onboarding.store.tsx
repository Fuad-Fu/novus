import { create } from "zustand";

interface OnboardingState {
  currentStep: number;
  jobTitles: string[];
  experienceLevel: string;
  employmentTypes: string[];
  resumeFile: File | null;
  isSubmitting: boolean;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  addJobTitle: (title: string) => void;
  removeJobTitle: (title: string) => void;
  setExperienceLevel: (level: string) => void;
  toggleEmploymentType: (type: string) => void;
  setResumeFile: (file: File | null) => void;
  setSubmitting: (val: boolean) => void;
  reset: () => void;
}

const initialState = {
  currentStep: 0,
  jobTitles: [],
  experienceLevel: "",
  employmentTypes: [],
  resumeFile: null,
  isSubmitting: false,
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  ...initialState,
  setStep: (step) => set({ currentStep: step }),
  nextStep: () =>
    set((state) => ({ currentStep: Math.min(state.currentStep + 1, 3) })),
  prevStep: () =>
    set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),
  addJobTitle: (title) =>
    set((state) => {
      const trimmed = title.trim();
      if (!trimmed) return state;
      if (state.jobTitles.some((t) => t.toLowerCase() === trimmed.toLowerCase()))
        return state;
      return { jobTitles: [...state.jobTitles, trimmed] };
    }),
  removeJobTitle: (title) =>
    set((state) => ({
      jobTitles: state.jobTitles.filter((t) => t !== title),
    })),
  setExperienceLevel: (level) => set({ experienceLevel: level }),
  toggleEmploymentType: (type) =>
    set((state) => ({
      employmentTypes: state.employmentTypes.includes(type)
        ? state.employmentTypes.filter((t) => t !== type)
        : [...state.employmentTypes, type],
    })),
  setResumeFile: (file) => set({ resumeFile: file }),
  setSubmitting: (val) => set({ isSubmitting: val }),
  reset: () => set(initialState),
}));