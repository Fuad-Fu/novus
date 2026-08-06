import { supabase } from "@/lib/supabase";
import type { UpdatePasswordPayload } from "../types/settings";

export const passwordService = {
    async updatePassword(payload: UpdatePasswordPayload): Promise<void> {
        // 1. Get active session user
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user || !user.email) {
            throw new Error("User session not found. Please log in again.");
        }

        // 2. Verify current password by attempting re-authentication
        const { error: verifyError } = await supabase.auth.signInWithPassword({
            email: user.email,
            password: payload.currentPassword,
        });

        if (verifyError) {
            throw new Error("Current password is incorrect.");
        }

        // 3. Update Supabase user password
        const { error: updateError } = await supabase.auth.updateUser({
            password: payload.newPassword,
        });

        if (updateError) {
            throw new Error(updateError.message || "Failed to update password.");
        }
    },
};