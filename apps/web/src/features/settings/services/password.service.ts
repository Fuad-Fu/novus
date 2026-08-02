import type { UpdatePasswordPayload } from "../types/settings";

export const passwordService = {
    async updatePassword(payload: UpdatePasswordPayload): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 700));
        // In real app: POST /api/auth/password
        console.log(payload);
    },
};