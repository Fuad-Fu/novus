import { create } from "zustand";
import type { Plan, Usage, SettingsState } from "../types/settings";

interface SettingsStore extends SettingsState {
    setPlan: (plan: Plan) => void;
    setUsage: (usage: Usage) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clear: () => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
    plan: null,
    usage: null,
    loading: false,
    error: null,

    setPlan: (plan) =>
        set({
            plan,
            error: null,
        }),

    setUsage: (usage) =>
        set({
            usage,
            error: null,
        }),

    setLoading: (loading) => set({ loading }),

    setError: (error) => set({ error }),

    clear: () =>
        set({
            plan: null,
            usage: null,
            loading: false,
            error: null,
        }),
}));