import { useCallback } from "react";
import { resumeService } from "../services/resume.service";
import { useProfileStore } from "@/features/auth";
import type { Profile } from "@/features/auth/types/profile";
import { profileService } from "@/features/auth";
import { useResumeStore } from "../stores";
import { supabase } from "@/lib/supabase";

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

export function useResume() {

    const {
        profile,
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

    const deleteOldReview = async () => {
        const { error } = await supabase
            .from("resume_reviews")
            .delete()
            .eq("user_id", profile?.id);

        if (error) {
            console.error("Error deleting old resume review:", error.message);
            throw error;
        }
    };

    const uploadResume = async (file: File, parsed: boolean) => {

        setUploading(true);
        try {
            const resumeUrl = await resumeService.uploadResume(file);

            if (!parsed) {
                await updateProfile({
                    resume_url: resumeUrl,
                    resume_parsed: false,
                });
                
            } else {
                await updateProfile({
                    resume_url: resumeUrl,
                });
            }

            await deleteOldReview();

            

            const metadata = await resumeService.getResumeMetadata();
            setResume(metadata);
            
            return resumeUrl;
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