import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import {
    AuthBackground,
    AuthCard,
    PasswordInput,
} from "../components";

import {
    resetPasswordSchema,
    type ResetPasswordSchema,
} from "../services/validation";

import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";


export const ResetPasswordPage = () => {
    const { updatePassword } = useAuth();

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordSchema>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data: ResetPasswordSchema) => {
        try {
            await updatePassword(data.password);

            toast.success("Password updated successfully.");

            navigate("/login", { replace: true });
        } catch (error) {
            toast.error("Unable to update password.");
            console.log(error);
        }
    };

    return (
        <div className="dark relative flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6">
            <AuthBackground />

            <div className="mb-5">
                <Link
                    to="/"
                    className="flex items-center gap-2 text-lg font-semibold tracking-tight"
                >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                        N
                    </span>

                    <span className="text-white">Novus</span>
                </Link>
            </div>

            <AuthCard
                title="Create a new password"
                subtitle="Choose a strong password for your Novus account."
            >
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                >
                    <PasswordInput
                        label="New Password"
                        placeholder="••••••••"
                        autoComplete="new-password"
                        error={errors.password?.message}
                        {...register("password")}
                    />

                    <PasswordInput
                        label="Confirm Password"
                        placeholder="••••••••"
                        autoComplete="new-password"
                        error={errors.confirmPassword?.message}
                        {...register("confirmPassword")}
                    />

                    <Button
                        className="w-full"
                        size="lg"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "Updating Password..."
                            : "Update Password"}
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-primary hover:underline"
                    >
                        Back to Sign in
                    </Link>
                </p>
            </AuthCard>
        </div>
    );
};

export default ResetPasswordPage;