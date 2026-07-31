import { create } from "zustand";

import type { Profile } from "../types/profile";

interface ProfileState {
    profile: Profile | null;

    loading: boolean;

    setProfile: (profile: Profile | null) => void;

    setLoading: (loading: boolean) => void;

    clear: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
    profile: null,

    loading: false,

    setProfile: (profile) => set({ profile }),

    setLoading: (loading) => set({ loading }),

    clear: () =>
        set({
            profile: null,
            loading: false,
        }),
}));