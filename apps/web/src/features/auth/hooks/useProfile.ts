import { useCallback } from "react";

import { profileService } from "../services/profile.service";
import { useProfileStore } from "../stores/profile.store";

export function useProfile() {
    const {
        profile,
        loading,
        setProfile,
        clear,
    } = useProfileStore();

    const updateProfile = useCallback(
        async (values: {
            full_name?: string;
            avatar_url?: string;
            onboarding_completed?: boolean;
        }) => {
            const updatedProfile = await profileService.updateProfile(values);

            setProfile(updatedProfile);
        },
        [setProfile]
    );

    return {
        profile,
        loading,
        updateProfile,
        clear,
    };
}