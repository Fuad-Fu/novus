import { useCallback } from "react";

import { profileService } from "../services/profile.service";
import { useProfileStore } from "../stores/profile.store";

import type { Profile } from "../types/profile";

type UpdateProfileInput = Partial<
    Pick<
        Profile,
        | "full_name"
        | "avatar_url"
        | "onboarding_completed"
        | "job_titles"
        | "experience_level"
        | "employment_types"
        | "resume_parsed"
        | "resume_url"
        | "is_pro_user"
    >
>;

export function useProfile() {
    const {
        profile,
        loading,
        setProfile,
        clear,
    } = useProfileStore();

    const updateProfile = useCallback(
        async (values: UpdateProfileInput) => {
            const updatedProfile =
                await profileService.updateProfile(values);

            setProfile(updatedProfile);
        },
        [setProfile]
    );

    const uploadAvatar = async (file: File) => {
        const url = await profileService.uploadAvatar(file);

        await updateProfile({
            avatar_url: url,
        });
    };

    const updateName = async (fullName: string) => {
        const profile = await profileService.updateName(fullName);

        setProfile(profile);

        return profile;
    };

    return {
        profile,
        loading,
        updateProfile,
        uploadAvatar,
        updateName,
        clear,
    };
}