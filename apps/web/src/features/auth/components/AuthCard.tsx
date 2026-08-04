import React from "react";
import { cn } from "@/lib/utils";

interface AuthCardProps {
    children: React.ReactNode;
    className?: string;
    title: string;
    subtitle?: string;
}

export const AuthCard = ({ children, className, title, subtitle }: AuthCardProps) => {
    return (
        <div className={cn("relative mx-auto w-full max-w-105", className)}>
            {/* Ambient glow behind card */}
            <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-primary/5 via-primary/10 to-primary/5 blur-2xl dark:from-primary/10 dark:via-primary/15 dark:to-primary/10" />

            <div
                className={cn(
                    "relative rounded-3xl border bg-background/80 p-6 shadow-2xl shadow-black/5 backdrop-blur-xl",
                    "dark:bg-background/60 dark:shadow-black/20",
                    "sm:p-8"
                )}
            >
                <div className="mb-8 text-center">
                    <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {subtitle}
                        </p>
                    )}
                </div>

                {children}
            </div>
        </div>
    );
};