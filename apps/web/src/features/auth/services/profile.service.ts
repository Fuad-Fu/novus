import { supabase } from "@/lib/supabase";
import type { Profile } from "../types/profile";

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
                | "resume_parsed"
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

    async uploadAvatar(file: File): Promise<string> {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            throw new Error("Not authenticated");
        }

        // Remove previous avatar(s)
        const { data: files } = await supabase.storage
            .from("avatars")
            .list(user.id);

        if (files && files.length > 0) {
            await supabase.storage
                .from("avatars")
                .remove(files.map((f) => `${user.id}/${f.name}`));
        }

        const extension = file.name.split(".").pop();

        const path = `${user.id}/avatar-${Date.now()}.${extension}`;


        const { error } = await supabase.storage
            .from("avatars")
            .upload(path, file, {
                upsert: true,
            });

        if (error) {
            throw error;
        }

        const { data } = supabase.storage
            .from("avatars")
            .getPublicUrl(path);

        return data.publicUrl;
    },

    async updateName(fullName: string): Promise<Profile> {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            throw new Error("Not authenticated");
        }

        const { data, error } = await supabase
            .from("profiles")
            .update({
                full_name: fullName,
            })
            .eq("id", user.id)
            .select()
            .single();

        if (error) {
            throw error;
        }

        return data;
    },
};