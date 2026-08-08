// features/dashboard/components/widgets/AnalysisStatus.tsx
import { useEffect, useState } from "react";
import {
    AlertCircle,
    CheckCircle2,
    FileText,
    Loader2,
    RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type AnalysisStatus = "processing" | "completed" | "failed";

interface AnalysisStatusProps {
    status: AnalysisStatus;
    onRetry?: () => void;
}

export function AnalysisStatus({ status, onRetry }: AnalysisStatusProps) {
    const [showContent, setShowContent] = useState(false);
    const [dots, setDots] = useState("");

    useEffect(() => {
        const t = setTimeout(() => setShowContent(true), 100);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (status !== "processing") return;
        const interval = setInterval(() => {
            setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
        }, 500);
        return () => clearInterval(interval);
    }, [status]);

    const isProcessing = status === "processing";
    const isCompleted = status === "completed";
    const isFailed = status === "failed";

    return (
        <div
            className={cn(
                "relative mx-auto w-full max-w-md px-4 sm:px-0 transition-all duration-1000",
                showContent
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95"
            )}
        >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -inset-16 sm:-inset-32 flex items-center justify-center overflow-hidden">
                <div
                    className={cn(
                        "h-64 w-64 sm:h-96 sm:w-96 rounded-full blur-[80px] sm:blur-[100px] transition-all duration-[2000ms]",
                        isFailed
                            ? "bg-destructive/[0.03]"
                            : isCompleted
                            ? "bg-emerald-500/[0.05]"
                            : "bg-primary/[0.06]"
                    )}
                />
            </div>
            <div className="pointer-events-none absolute -inset-8 sm:-inset-16 flex items-center justify-center overflow-hidden">
                <div
                    className={cn(
                        "h-48 w-48 sm:h-64 sm:w-64 rounded-full blur-[40px] sm:blur-[60px] transition-all duration-[2000ms]",
                        isFailed
                            ? "bg-destructive/[0.04]"
                            : isCompleted
                            ? "bg-emerald-500/[0.06]"
                            : "bg-primary/[0.08]"
                    )}
                />
            </div>

            {/* Main card */}
            <div
                className={cn(
                    "relative overflow-hidden rounded-2xl sm:rounded-[2rem] border bg-background/60 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-2xl",
                    "dark:bg-background/40",
                    isProcessing && "shadow-primary/5"
                )}
            >
                {/* Animated top border */}
                <div className="absolute left-0 right-0 top-0 h-px">
                    <div
                        className={cn(
                            "h-full w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent transition-opacity duration-1000",
                            isProcessing ? "opacity-100" : "opacity-0"
                        )}
                    />
                </div>

                {/* Floating particles */}
                {isProcessing && (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl sm:rounded-[2rem]">
                        {[...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute h-1 w-1 rounded-full bg-primary/20 animate-float"
                                style={{
                                    left: `${20 + i * 12}%`,
                                    top: `${30 + (i % 3) * 20}%`,
                                    animationDelay: `${i * 0.8}s`,
                                    animationDuration: `${3 + i * 0.5}s`,
                                }}
                            />
                        ))}
                    </div>
                )}

                {/* Content */}
                <div className="relative flex flex-col items-center text-center">
                    {/* Orbital icon */}
                    <div className="relative mb-6 sm:mb-8 md:mb-10">
                        <div
                            className={cn(
                                "absolute -inset-3 sm:-inset-4 rounded-full border-2 border-dashed transition-all duration-1000",
                                isProcessing
                                    ? "border-primary/20 animate-[spin_8s_linear_infinite]"
                                    : "border-transparent scale-90 opacity-0"
                            )}
                        />
                        <div
                            className={cn(
                                "absolute -inset-1.5 sm:-inset-2 rounded-full border border-primary/10 transition-all duration-1000",
                                isProcessing
                                    ? "animate-[spin_6s_linear_infinite_reverse]"
                                    : "scale-90 opacity-0"
                            )}
                        />

                        <div
                            className={cn(
                                "relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl sm:rounded-[1.75rem] border-2 shadow-xl transition-all duration-700",
                                isProcessing &&
                                    "border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5 text-primary shadow-primary/20",
                                isCompleted &&
                                    "border-emerald-200/60 bg-emerald-50 text-emerald-600 shadow-emerald-500/10 dark:border-emerald-800/30 dark:bg-emerald-950/20 dark:text-emerald-400",
                                isFailed &&
                                    "border-destructive/20 bg-destructive/5 text-destructive shadow-destructive/10"
                            )}
                        >
                            {isProcessing && <FileText className="h-8 w-8 sm:h-10 sm:w-10" />}
                            {isCompleted && <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10" />}
                            {isFailed && <AlertCircle className="h-8 w-8 sm:h-10 sm:w-10" />}

                            {isProcessing && (
                                <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 sm:h-4 sm:w-4">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
                                    <span className="relative inline-flex h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-primary" />
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Headline */}
                    <h1
                        className={cn(
                            "text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl",
                            isFailed && "text-destructive"
                        )}
                    >
                        {isProcessing && `Parsing your experience${dots}`}
                        {isCompleted && "Profile ready"}
                        {isFailed && "Parse failed"}
                    </h1>

                    {/* Subheadline */}
                    <p className="mt-3 sm:mt-4 max-w-xs text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {isProcessing &&
                            "We're mapping your skills, roles, and qualifications to build your professional profile."}
                        {isCompleted &&
                            "Your resume has been parsed. Your profile is live and your dashboard is ready."}
                        {isFailed &&
                            "We couldn't read your resume. Please check the file format and try again."}
                    </p>

                    {/* Processing detail card */}
                    {isProcessing && (
                        <div className="mt-6 sm:mt-8 md:mt-10 w-full max-w-xs overflow-hidden rounded-xl sm:rounded-2xl border border-primary/10 bg-primary/[0.03]">
                            <div className="flex items-center gap-3 sm:gap-4 px-4 py-3 sm:px-5 sm:py-4">
                                <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-primary/10">
                                    <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin text-primary" />
                                </div>
                                <div className="text-left min-w-0">
                                    <p className="truncate text-xs sm:text-sm font-semibold text-foreground">
                                        Structuring your profile
                                    </p>
                                    <p className="truncate text-[11px] sm:text-xs text-muted-foreground">
                                        Skills · Experience · Education
                                    </p>
                                </div>
                            </div>
                            <div className="h-0.5 w-full bg-primary/10">
                                <div className="h-full w-[60%] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-[shimmer_2s_ease-in-out_infinite]" />
                            </div>
                        </div>
                    )}

                    {/* Failed retry action */}
                    {isFailed && (
                        <div className="mt-6 sm:mt-8 md:mt-10 w-full sm:w-auto">
                            <Button
                                size="lg"
                                onClick={onRetry}
                                className="w-full sm:w-auto gap-2 rounded-xl px-6 sm:px-8 shadow-lg shadow-primary/10 transition-all hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <RefreshCw className="h-4 w-4" />
                                Re-upload resume
                            </Button>
                        </div>
                    )}

                    {/* Completed redirect hint */}
                    {isCompleted && (
                        <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-muted-foreground">
                            Redirecting to your dashboard...
                        </p>
                    )}
                </div>
            </div>

            {/* Bottom signature */}
            <p className="mt-6 sm:mt-8 text-center text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-muted-foreground/60">
                {isProcessing
                    ? "Usually takes 10–30 seconds"
                    : isCompleted
                    ? "Novus AI"
                    : ""}
            </p>
        </div>
    );
}