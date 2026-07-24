import React from 'react';
import { cn } from '@/lib/utils';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
}

export const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold',
          'transition-all duration-200 ease-out',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-950',
          'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100',
          variant === 'primary' && [
            'text-white',
            'bg-gradient-to-r from-indigo-600 to-violet-600',
            'hover:from-indigo-500 hover:to-violet-500',
            'hover:shadow-lg hover:shadow-indigo-500/25',
            'hover:scale-[1.02] active:scale-[0.98]',
            'focus:ring-indigo-500',
          ],
          variant === 'ghost' && [
            'text-slate-600 dark:text-slate-300',
            'hover:text-indigo-600 dark:hover:text-indigo-400',
            'hover:bg-indigo-50 dark:hover:bg-indigo-500/10',
            'focus:ring-indigo-500',
          ],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
GradientButton.displayName = 'GradientButton';