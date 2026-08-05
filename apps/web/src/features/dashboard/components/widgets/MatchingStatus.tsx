import { useEffect, useState } from "react";
import {
    AlertCircle,
    Briefcase,
    CheckCircle2,
    Loader2,
    RefreshCw,
    Sparkles,
    Target,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type AnalysisStatus = "processing" | "completed" | "failed";

interface MatchingStatusProps {
    status: AnalysisStatus;
    onRetry?: () => void;
    onDismiss?: () => void;
}

const steps = [
    { id: "criteria", label: "Analyzing job preferences & skills", icon: Target },
    { id: "matching", label: "Scanning & scoring open positions", icon: Sparkles },
    { id: "curating", label: "Curating your top job matches", icon: Briefcase },
] as const;

export function MatchingStatus({ status, onRetry, onDismiss }: MatchingStatusProps) {
    const [visible, setVisible] = useState(true);
    const [currentStep, setCurrentStep] = useState(0);

    // Simulate step progression during processing
    useEffect(() => {
        if (status !== "processing") return;
        const timers = [
            setTimeout(() => setCurrentStep(1), 1800),
            setTimeout(() => setCurrentStep(2), 3600),
        ];
        return () => timers.forEach(clearTimeout);
    }, [status]);

    // Auto-dismiss on completed after a brief moment
    useEffect(() => {
        if (status === "completed") {
            const t = setTimeout(() => {
                setVisible(false);
                onDismiss?.();
            }, 2500);
            return () => clearTimeout(t);
        }
    }, [status, onDismiss]);

    if (!visible) return null;

    const isProcessing = status === "processing";
    const isCompleted = status === "completed";
    const isFailed = status === "failed";

    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-500 sm:p-6",
                isProcessing && "bg-background/80 border-primary/20 dark:bg-background/60",
                isCompleted && "bg-emerald-50/50 border-emerald-200/60 dark:bg-emerald-950/20 dark:border-emerald-800/30",
                isFailed && "bg-destructive/5 border-destructive/20 dark:bg-destructive/10"
            )}
        >
            {/* Ambient glow */}
            {isProcessing && (
                <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
            )}

            <div className="relative flex items-start gap-4">
                {/* Icon */}
                <div
                    className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm",
                        isProcessing && "bg-primary/10 border-primary/20 text-primary",
                        isCompleted && "bg-emerald-100 border-emerald-200 text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-800/40 dark:text-emerald-400",
                        isFailed && "bg-destructive/10 border-destructive/20 text-destructive"
                    )}
                >
                    {isProcessing && <Loader2 className="h-5 w-5 animate-spin" />}
                    {isCompleted && <CheckCircle2 className="h-5 w-5" />}
                    {isFailed && <AlertCircle className="h-5 w-5" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                        <h3
                            className={cn(
                                "text-sm font-semibold",
                                isFailed && "text-destructive"
                            )}
                        >
                            {isProcessing && "Finding your job matches..."}
                            {isCompleted && "Job matching complete!"}
                            {isFailed && "Job matching failed"}
                        </h3>

                        {/* Dismiss button (not shown during processing) */}
                        {!isProcessing && (
                            <button
                                onClick={() => {
                                    setVisible(false);
                                    onDismiss?.();
                                }}
                                className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {isProcessing &&
                            "Our AI engine is matching live job opportunities to your profile. You can explore your dashboard while we work."}
                        {isCompleted &&
                            "We've found matching positions tailored to your skills and preferences."}
                        {isFailed &&
                            "We couldn't retrieve job matches right now. You can retry the search."}
                    </p>

                    {/* Processing steps */}
                    {isProcessing && (
                        <div className="mt-4 space-y-2.5">
                            {steps.map((step, index) => {
                                const isDone = index < currentStep;
                                const isActive = index === currentStep;

                                return (
                                    <div
                                        key={step.id}
                                        className={cn(
                                            "flex items-center gap-3 text-sm transition-all duration-500",
                                            isDone && "text-foreground",
                                            isActive && "text-foreground",
                                            !isDone && !isActive && "text-muted-foreground"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-500",
                                                isDone &&
                                                    "border-emerald-500 bg-emerald-500 text-white",
                                                isActive &&
                                                    "border-primary text-primary",
                                                !isDone &&
                                                    !isActive &&
                                                    "border-muted-foreground/30 text-muted-foreground"
                                            )}
                                        >
                                            {isDone ? (
                                                <CheckCircle2 className="h-3 w-3" />
                                            ) : isActive ? (
                                                <Loader2 className="h-3 w-3 animate-spin" />
                                            ) : (
                                                <span className="text-[10px] font-bold">
                                                    {index + 1}
                                                </span>
                                            )}
                                        </div>
                                        <span className="font-medium">{step.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Actions */}
                    {isFailed && (
                        <div className="mt-4 flex gap-3">
                            <Button
                                size="sm"
                                onClick={onRetry}
                                className="gap-2"
                            >
                                <RefreshCw className="h-3.5 w-3.5" />
                                Retry matching
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setVisible(false);
                                    onDismiss?.();
                                }}
                            >
                                Dismiss
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Progress bar for processing */}
            {isProcessing && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
                    <div
                        className="h-full bg-primary transition-all duration-1000 ease-out"
                        style={{
                            width: `${((currentStep + 1) / steps.length) * 100}%`,
                        }}
                    />
                </div>
            )}
        </div>
    );
}