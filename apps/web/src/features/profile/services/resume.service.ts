import { supabase } from "@/lib/supabase";
import type { Resume } from "../types/profile";

export const resumeService = {

    async uploadResume(file: File): Promise<string> {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            throw new Error("Not authenticated");
        }

        // Remove any existing resumes
        const { data: files } = await supabase.storage
            .from("resumes")
            .list(user.id);

        if (files && files.length > 0) {
            await supabase.storage
                .from("resumes")
                .remove(files.map((f) => `${user.id}/${f.name}`));
        }

        // Upload the new resume
        const extension = file.name.split(".").pop();
        const path = `${user.id}/resume-${Date.now()}.${extension}`;

        const { error: uploadError } = await supabase.storage
            .from("resumes")
            .upload(path, file);

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage
            .from("resumes")
            .getPublicUrl(path);



        return data.publicUrl;
    },

    async getResumeMetadata(): Promise<Resume | null> {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            throw new Error("Not authenticated");
        }

        const { data, error } = await supabase.storage
            .from("resumes")
            .list(user.id);

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            return null;
        }

        const file = data[0];

        return {
            name: file.name,
            size: file.metadata?.size ?? 0,
            uploadedAt: file.created_at,
            updatedAt: file.updated_at,
        };
    },
};