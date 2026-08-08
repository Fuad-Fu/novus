import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { Button } from "@/components/ui/button";
import { useAuth } from '../hooks';
import { getAuthErrorMessage } from '../utils/authErrors';

import { loginSchema, type LoginSchema } from '../services/validation';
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

  const { signIn, signInWithGoogle } = useAuth();


  const navigate = useNavigate();


  const onSubmit = async (data: LoginSchema) => {
    try {

      await signIn(data.email, data.password);

      toast.success("Welcome back!");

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

          <Button className="w-full" size="lg" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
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