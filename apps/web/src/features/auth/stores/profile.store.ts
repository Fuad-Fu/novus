import { create } from "zustand";

interface Profile {
    id: string;
    email: string;
    full_name: string | null;
    avatar_url: string | null;
    onboarding_completed: boolean;
}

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