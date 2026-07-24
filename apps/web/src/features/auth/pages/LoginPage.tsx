import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';

import { loginSchema, type LoginSchema } from '../services/validation';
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

export const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginSchema) => {
    // TODO: Wire to backend / Supabase in a future step
    console.log('Login payload:', data);
    await new Promise((resolve) => setTimeout(resolve, 1200));
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:px-6">
      <AuthBackground />

      {/* Optional top logo mark */}
      <div className="mb-8 flex items-center gap-2 select-none">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/25" />
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Novus
        </span>
      </div>

      <AuthCard title="Welcome back" subtitle="Sign in to your account to continue">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <FormInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="space-y-1">
            <PasswordInput
              label="Password"
              placeholder="••••••••"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <div className="flex justify-end pt-0.5">
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <AuthCheckbox
            label="Remember me for 30 days"
            error={errors.rememberMe?.message}
            {...register('rememberMe')}
          />

          <GradientButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </GradientButton>
        </form>

        <div className="mt-6">
          <AuthDivider />
        </div>

        <div className="mt-6">
          <SocialButton provider="google">Continue with Google</SocialButton>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
          >
            Create an account
          </Link>
        </p>
      </AuthCard>
    </div>
  );
};
export default LoginPage;