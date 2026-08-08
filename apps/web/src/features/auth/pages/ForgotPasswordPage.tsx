import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { useAuth } from "../hooks/useAuth";

import { toast } from "sonner";

import {
    AuthBackground,
    AuthCard,
    FormInput,
} from "../components";

import {
    forgotPasswordSchema,
    type ForgotPasswordSchema,
} from "../services/validation";


export const ForgotPasswordPage = () => {
    const { resetPassword } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordSchema>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: ForgotPasswordSchema) => {
        try {
            await resetPassword(data.email);

            toast.success(
                "If an account exists, we've sent a password reset link."
            );

        } catch (error) {

            toast.error("Unable to send reset email. Please try again.");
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
                title="Forgot your password?"
                subtitle="Enter your email and we'll send you a password reset link."
            >
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                >
                    <FormInput
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        error={errors.email?.message}
                        {...register("email")}
                    />

                    <Button
                        className="w-full"
                        size="lg"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Sending..." : "Send Reset Link"}
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-primary hover:underline"
                    >
                        Sign in
                    </Link>
                </p>
            </AuthCard>
        </div>
    );
};

export default ForgotPasswordPage;