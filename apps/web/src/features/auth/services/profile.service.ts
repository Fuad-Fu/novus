import { supabase } from "@/lib/supabase";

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
        values: {
            full_name?: string;
            avatar_url?: string;
            onboarding_completed?: boolean;
            job_titles?: string[];
            experience_level?: string;
            employment_types?: string[];
            resume_url?: string | null;
        }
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