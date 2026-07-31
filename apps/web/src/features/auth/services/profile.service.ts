import { supabase } from "@/lib/supabase";
import type{ Profile } from "../types/profile";

export const profileService = {
    async getProfile(userId: string) {
        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .single();

        if (error) {
            throw error;
        }

        return data;
    },

    async updateProfile(
        values: Partial<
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
        >
    ) {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            throw new Error("Not authenticated");
        }

        const { data, error } = await supabase
            .from("profiles")
            .update(values)
            .eq("id", user.id)
            .select()
            .single();

        if (error) {
            throw error;
        }

        return data;
    },
};