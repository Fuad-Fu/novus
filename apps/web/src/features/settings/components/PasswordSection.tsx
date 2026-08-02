import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePassword } from "../hooks/usePassword";
import { cn } from "@/lib/utils";
import type { PasswordFormValues } from "../types/settings";

export function PasswordSection() {
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        form: { register, handleSubmit, formState},
        isSubmitting,
        error,
        updatePassword,
    } = usePassword();

    const { errors } = formState;

    const onSubmit = async (data: PasswordFormValues) => {
        const result = await updatePassword(data);
        if (result.success) {
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }
    };

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm transition-colors">
            <span className="text-sm font-semibold block mb-3.5">Password</span>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
                <div className="space-y-1.5">
                    <Label htmlFor="currentPassword" className="text-sm font-semibold">
                        Current password
                    </Label>
                    <Input
                        id="currentPassword"
                        type="password"
                        placeholder="••••••••"
                        {...register("currentPassword")}
                        className={cn(errors.currentPassword && "border-destructive")}
                    />
                    {errors.currentPassword && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.currentPassword.message}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="newPassword" className="text-sm font-semibold">
                        New password
                    </Label>
                    <Input
                        id="newPassword"
                        type="password"
                        placeholder="At least 8 characters"
                        {...register("newPassword")}
                        className={cn(errors.newPassword && "border-destructive")}
                    />
                    {errors.newPassword && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.newPassword.message}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="confirmPassword" className="text-sm font-semibold">
                        Confirm new password
                    </Label>
                    <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Re-enter new password"
                        {...register("confirmPassword")}
                        className={cn(errors.confirmPassword && "border-destructive")}
                    />
                    {errors.confirmPassword && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                {error && (
                    <p className="text-sm font-medium text-destructive">{error}</p>
                )}

                {showSuccess && (
                    <p className="text-sm font-medium text-primary">Password updated successfully</p>
                )}

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Updating...
                        </>
                    ) : (
                        "Update password"
                    )}
                </Button>
            </form>
        </div>
    );
}