import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { usePassword } from "../hooks/usePassword";
import type { PasswordFormValues } from "../types/settings";

export function PasswordSection() {
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        form: { register, handleSubmit, formState },
        isSubmitting,
        error,
        updatePassword,
    } = usePassword();

    const { errors } = formState;

    const onSubmit = async (data: PasswordFormValues) => {
        const result = await updatePassword(data);
        if (result.success) {
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 4000);
        }
    };

    return (
        <Card className="border border-border bg-card p-5 shadow-xs sm:p-6">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-foreground tracking-tight">Password</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                    Update your account password to maintain security.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-1.5">
                    <Label htmlFor="currentPassword" className="text-xs font-medium text-foreground">
                        Current password
                    </Label>
                    <Input
                        id="currentPassword"
                        type="password"
                        placeholder="••••••••"
                        {...register("currentPassword")}
                        className={cn("h-9 text-sm", errors.currentPassword && "border-destructive")}
                    />
                    {errors.currentPassword && (
                        <p className="text-xs text-destructive">
                            {errors.currentPassword.message}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="newPassword" className="text-xs font-medium text-foreground">
                        New password
                    </Label>
                    <Input
                        id="newPassword"
                        type="password"
                        placeholder="At least 8 characters"
                        {...register("newPassword")}
                        className={cn("h-9 text-sm", errors.newPassword && "border-destructive")}
                    />
                    {errors.newPassword && (
                        <p className="text-xs text-destructive">
                            {errors.newPassword.message}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="confirmPassword" className="text-xs font-medium text-foreground">
                        Confirm new password
                    </Label>
                    <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Re-enter new password"
                        {...register("confirmPassword")}
                        className={cn("h-9 text-sm", errors.confirmPassword && "border-destructive")}
                    />
                    {errors.confirmPassword && (
                        <p className="text-xs text-destructive">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                {error && (
                    <div className="rounded-md bg-destructive/10 border border-destructive/20 p-2.5 text-xs text-destructive font-medium">
                        {error}
                    </div>
                )}

                {showSuccess && (
                    <div className="flex items-center gap-2 rounded-md bg-secondary border border-border p-2.5 text-xs text-foreground font-medium">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>Password updated successfully</span>
                    </div>
                )}

                <Button
                    type="submit"
                    size="sm"
                    className="w-full h-9 font-medium"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                            Updating...
                        </>
                    ) : (
                        "Update password"
                    )}
                </Button>
            </form>
        </Card>
    );
}