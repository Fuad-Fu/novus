import { useCallback } from "react";
import { useProfileStore } from "@/features/auth";
import type { Profile } from "@/features/auth/types/profile";
import { profileService } from "@/features/auth";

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
    >
>;

export function usePreferences() {

    const {setProfile} = useProfileStore();

    const updateProfile = useCallback(
        async (values: UpdateProfileInput) => {
            const updatedProfile = await profileService.updateProfile(values);

            setProfile(updatedProfile);
        },
        [setProfile]
    );


    return {
        updateProfile
    };
}