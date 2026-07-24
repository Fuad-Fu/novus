import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';

import { registerSchema, type RegisterSchema } from '../services/validation';
import {
  AuthBackground,
  AuthCard,
  AuthCheckbox,
  AuthDivider,
  FormInput,
  GradientButton,
  PasswordInput,
  SocialButton,
} from '../components';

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

  const onSubmit = async (data: RegisterSchema) => {
    // TODO: Wire to backend / Supabase in a future step
    console.log('Register payload:', data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:px-6">
      <AuthBackground />

      <div className="mb-8 flex items-center gap-2 select-none">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/25" />
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Novus
        </span>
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

          <GradientButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </GradientButton>
        </form>

        <div className="mt-6">
          <AuthDivider />
        </div>

        <div className="mt-6">
          <SocialButton provider="google">Continue with Google</SocialButton>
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