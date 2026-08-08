import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { Button } from "@/components/ui/button";
import { useAuth } from '../hooks';

import { registerSchema, type RegisterSchema } from '../services/validation';
import {
  AuthBackground,
  AuthCard,
  AuthCheckbox,
  AuthDivider,
  FormInput,
  PasswordInput,
  SocialButton,
} from '../components';
import { useNavigate } from "react-router";

import { toast } from 'sonner';
import { getAuthErrorMessage } from '../utils/authErrors';


export const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
    },
  });

  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterSchema) => {
    try {


      await signUp(
        data.fullName,
        data.email,
        data.password,
      );

      toast.success(
        "Account created successfully."
      );

      navigate("/dashboard");

    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    }
  };



  return (
    <div className="dark relative min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:px-6">
      <AuthBackground />

      <div className='mb-5'>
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

      <AuthCard title="Create an account" subtitle="Start applying smarter with AI">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <FormInput
            label="Full Name"
            type="text"
            placeholder="Jane Doe"
            autoComplete="name"
            error={errors.fullName?.message}
            {...register('fullName')}
          />

          <FormInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />

          <PasswordInput
            label="Password"
            placeholder="••••••••"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password')}
          />

          <PasswordInput
            label="Confirm Password"
            placeholder="••••••••"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <AuthCheckbox
            label={
              <span>
                I agree to the{' '}
                <Link
                  to="/terms"
                  className="underline underline-offset-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300"
                >
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  to="/privacy"
                  className="underline underline-offset-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300"
                >
                  Privacy Policy
                </Link>
              </span>
            }
            error={errors.termsAccepted?.message}
            {...register('termsAccepted')}
          />

          <Button className="w-full" size="lg" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </Button>
        </form>

        <div className="mt-6">
          <AuthDivider />
        </div>

        <div className="mt-6">
          <SocialButton
            provider="google"
            onClick={signInWithGoogle}
          >
            Continue with Google
          </SocialButton>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </div>
  );
};