import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { passwordService } from "../services/password.service";
import type { PasswordFormValues } from "../types/settings";

const passwordSchema = z
    .object({
        currentPassword: z.string().min(1, "Current password is required"),
        newPassword: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[a-z]/, "Password must contain at least one lowercase letter")
            .regex(/[0-9]/, "Password must contain at least one number"),
        confirmPassword: z.string().min(1, "Please confirm your password"),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

type PasswordSchema = z.infer<typeof passwordSchema>;

export function usePassword() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<PasswordSchema>({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const updatePassword = useCallback(
        async (data: PasswordFormValues) => {
            setIsSubmitting(true);
            setError(null);
            try {
                await passwordService.updatePassword({
                    currentPassword: data.currentPassword,
                    newPassword: data.newPassword,
                });
                form.reset();
                return { success: true };
            } catch (err) {
                const message = err instanceof Error ? err.message : "Failed to update password";
                setError(message);
                return { success: false, error: message };
            } finally {
                setIsSubmitting(false);
            }
        },
        [form]
    );

    return {
        form,
        isSubmitting,
        error,
        updatePassword,
        reset: form.reset,
    };
}