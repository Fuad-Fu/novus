import React from 'react';
import { cn } from '@/lib/utils';

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
  title: string;
  subtitle?: string;
}

export const AuthCard = ({ children, className, title, subtitle }: AuthCardProps) => {
  return (
    <div
      className={cn(
        'relative w-full max-w-[420px] mx-auto p-6 sm:p-8 rounded-2xl',
        'bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl',
        'border border-white/40 dark:border-white/10',
        'shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]',
        'transition-all duration-300',
        className
      )}
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
};