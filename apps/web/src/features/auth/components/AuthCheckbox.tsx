import React from 'react';
import { cn } from '@/lib/utils';
import { useId } from '../hooks/useId';

interface AuthCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  error?: string;
}

export const AuthCheckbox = React.forwardRef<HTMLInputElement, AuthCheckboxProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const generatedId = useId('checkbox');   // ← ALWAYS called, unconditionally
    const checkboxId = id ?? generatedId;
    const errorId = `${checkboxId}-error`;

    return (
      <div className={cn('flex items-start gap-3', className)}>
        <div className="relative flex items-center mt-0.5">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              'peer h-4 w-4 cursor-pointer appearance-none rounded border transition-all duration-200',
              'border-slate-300 dark:border-white/20 bg-white dark:bg-white/5',
              'checked:border-indigo-500 checked:bg-indigo-500',
              'focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
              'disabled:cursor-not-allowed disabled:opacity-50'
            )}
            {...props}
          />
          <svg
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="flex-1">
          <label
            htmlFor={checkboxId}
            className="text-sm text-slate-600 dark:text-slate-300 cursor-pointer select-none"
          >
            {label}
          </label>
          {error && (
            <p id={errorId} role="alert" className="mt-1 text-xs font-medium text-red-500 dark:text-red-400">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }
);
AuthCheckbox.displayName = 'AuthCheckbox';