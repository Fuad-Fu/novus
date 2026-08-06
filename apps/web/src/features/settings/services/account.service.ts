import { supabase } from "@/lib/supabase";

export const accountService = {
    async deleteAccount(): Promise<void> {
        // 1. Trigger database account deletion via RPC
        const { error } = await supabase.rpc("delete_user_account");

        if (error) {
            console.error("Account deletion failed:", error.message);
            throw new Error(error.message || "Failed to delete account.");
        }

        // 2. Clear active client session
        await supabase.auth.signOut();
    },
};