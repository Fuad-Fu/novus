import { supabase } from "@/lib/supabase";

export const authService = {
    async signUp(
        email: string,
        password: string,
        fullName: string,
    ) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });


        if (error) throw error;

        return data;
    },

    async signIn(email: string, password: string) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;

        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;
    },

    async getSession() {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        return data.session;
    },

    async getUser() {
        const { data, error } = await supabase.auth.getUser();

        if (error) throw error;

        return data.user;
    },
    async resetPassword(email: string) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });

        if (error) {
            throw error;
        }
    },
    async updatePassword(password: string) {
        const { error } = await supabase.auth.updateUser({
            password,
        });

        if (error) {
            throw error;
        }
    },
    async signInWithGoogle() {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/dashboard`,
            },
        });

        if (error) {
            throw error;
        }
    },
};