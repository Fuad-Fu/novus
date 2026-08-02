import { useCallback } from "react";
import { resumeService } from "../services/resume.service";
import { useProfileStore } from "@/features/auth";
import type { Profile } from "@/features/auth/types/profile";
import { profileService } from "@/features/auth";
import { useResumeStore } from "../stores";


type UpdateProfileInput = Partial<
    Pick<
        Profile,
        | "full_name"
        | "avatar_url"
        | "onboarding_completed"
        | "job_titles"
        | "experience_level"
        | "employment_types"
        | "resume_url"
    >
>;

export function useResume() {

    const {
        setProfile,
    } = useProfileStore();

    const {
        uploading,
        setResume,
        setUploading,
        clear,
    } = useResumeStore();

    const updateProfile = useCallback(
        async (values: UpdateProfileInput) => {
            const updatedProfile = await profileService.updateProfile(values);

            setProfile(updatedProfile);
        },
        [setProfile]
    );

    const uploadResume = async (file: File) => {

        setUploading(true);
        try {
            const resumeUrl = await resumeService.uploadResume(file);

            await updateProfile({
                resume_url: resumeUrl
            });

            const metadata = await resumeService.getResumeMetadata();

            setResume(metadata);
        } finally {
            setUploading(false);
        }
    };

    const fetchResumeInfo = async () => {
        setUploading(true);

        try {
            const metadata = await resumeService.getResumeMetadata();

            setResume(metadata);
        } finally {
            setUploading(false);
        }
    };


    return {
        uploading,
        uploadResume,
        fetchResumeInfo,
        clear,
    };
}