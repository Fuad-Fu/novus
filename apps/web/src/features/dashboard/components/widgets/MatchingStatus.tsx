import { useEffect, useState } from "react";
import {
    AlertCircle,
    Briefcase,
    CheckCircle2,
    Clock,
    Loader2,
    RefreshCw,
    Sparkles,
    Target,
    X,
    Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AnalysisStatus, RateLimitContext } from "../../hooks";

interface MatchingStatusProps {
    status: AnalysisStatus;
    rateLimitInfo?: RateLimitContext | null;
    onRetry?: () => void;
    onDismiss?: () => void;
}

const steps = [
    { id: "criteria", label: "Mapping skill vectors", icon: Target },
    { id: "matching", label: "Matching open opportunities", icon: Sparkles },
    { id: "curating", label: "Ranking optimal fit scores", icon: Briefcase },
] as const;

export function MatchingStatus({
    status,
    rateLimitInfo,
    onRetry,
    onDismiss,
}: MatchingStatusProps) {
    const [visible, setVisible] = useState(true);
    const [currentStep, setCurrentStep] = useState(0);

    // Reset visibility and steps whenever analysis restarts
    useEffect(() => {
        if (status === "processing" || status === "failed" || status === "rate_limited") {
            const timer = setTimeout(() => {
                setVisible(true);
                setCurrentStep(0);
            }, 0);

            return () => clearTimeout(timer);
        }
    }, [status]);

    useEffect(() => {
        if (status !== "processing") return;
        const timers = [
            setTimeout(() => setCurrentStep(1), 2500),
            setTimeout(() => setCurrentStep(2), 5000),
        ];
        return () => timers.forEach(clearTimeout);
    }, [status]);

    useEffect(() => {
        if (status === "completed") {
            const t = setTimeout(() => {
                setVisible(false);
                onDismiss?.();
            }, 3000);
            return () => clearTimeout(t);
        }
    }, [status, onDismiss]);

    if (!visible || status === "idle") return null;

    const isProcessing = status === "processing";
    const isCompleted = status === "completed";
    const isFailed = status === "failed";
    const isRateLimited = status === "rate_limited";

    return (
        <Card className="relative overflow-hidden border border-border bg-card p-5 shadow-xs transition-all duration-300 sm:p-6">
            {/* Minimal top progress indicator line */}
            {isProcessing && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-muted">
                    <div
                        className="h-full bg-primary transition-all duration-700 ease-in-out"
                        style={{
                            width: `${((currentStep + 1) / steps.length) * 100}%`,
                        }}
                    />
                </div>
            )}

            <div className="flex items-start gap-4">
                {/* Status Indicator Icon */}
                <div
                    className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isProcessing && "bg-primary/10 border-primary/20 text-primary",
                        isCompleted && "bg-secondary border-border text-foreground",
                        isFailed && "bg-destructive/10 border-destructive/20 text-destructive",
                        isRateLimited && "bg-muted border-border text-muted-foreground"
                    )}
                >
                    {isProcessing && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isCompleted && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                    {isFailed && <AlertCircle className="h-4 w-4 text-destructive" />}
                    {isRateLimited && <Clock className="h-4 w-4" />}
                </div>

                <div className="flex-1 min-w-0">
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <h3 className="text-md font-semibold tracking-tight text-foreground">
                                {isProcessing && "Finding your job matches"}
                                {isCompleted && "Job matching complete"}
                                {isFailed && "Job matching failed"}
                                {isRateLimited &&
                                    (rateLimitInfo?.isProUpsell
                                        ? "Digest limit reached"
                                        : "No active matches found")}
                            </h3>

                            {isProcessing && (
                                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                                    Processing
                                </span>
                            )}
                        </div>

                        {!isProcessing && (
                            <button
                                onClick={() => {
                                    setVisible(false);
                                    onDismiss?.();
                                }}
                                className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                aria-label="Dismiss banner"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>

                    {/* Subtitle Message */}
                    <p className="mt-1 text-md text-muted-foreground leading-relaxed">
                        {isProcessing &&
                            "Our AI engine is scoring live job postings against your profile."}
                        {isCompleted &&
                            "We found new matched positions based on your latest preferences and skills."}
                        {isFailed &&
                            "We couldn't connect to the matching engine right now. Please try again."}
                        {isRateLimited && rateLimitInfo?.message}
                    </p>

                    {/* Micro Stepper Cards */}
                    {isProcessing && (
                        <div className="mt-4 grid gap-2 sm:grid-cols-3">
                            {steps.map((step, index) => {
                                const isDone = index < currentStep;
                                const isActive = index === currentStep;

                                return (
                                    <div
                                        key={step.id}
                                        className={cn(
                                            "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-all duration-300",
                                            isDone && "bg-muted/40 border-border text-foreground",
                                            isActive && "bg-primary/5 border-primary/30 text-foreground font-medium",
                                            !isDone && !isActive && "bg-transparent border-border/40 text-muted-foreground/60"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px]",
                                                isDone && "bg-primary text-primary-foreground",
                                                isActive && "border border-primary text-primary",
                                                !isDone && !isActive && "border border-border text-muted-foreground"
                                            )}
                                        >
                                            {isDone ? (
                                                <CheckCircle2 className="h-2.5 w-2.5 stroke-[3]" />
                                            ) : isActive ? (
                                                <Loader2 className="h-2.5 w-2.5 animate-spin" />
                                            ) : (
                                                <span>{index + 1}</span>
                                            )}
                                        </div>
                                        <span className="truncate">{step.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Action Footer */}
                    {isRateLimited && rateLimitInfo?.isProUpsell && (
                        <div className="mt-3.5 flex items-center gap-2">
                            <Button size="sm" className="h-8 gap-1.5 text-xs font-medium">
                                <Zap className="h-3.5 w-3.5 fill-current text-primary-foreground" />
                                Upgrade to Pro
                            </Button>
                        </div>
                    )}

                    {isFailed && (
                        <div className="mt-3.5 flex items-center gap-2">
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={onRetry}
                                className="h-8 gap-1.5 text-xs"
                            >
                                <RefreshCw className="h-3.5 w-3.5" />
                                Retry Matching
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
}