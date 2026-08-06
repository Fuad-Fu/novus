import { Sparkles } from "lucide-react";

export function ReviewLoading() {
    return (
        <div className="w-full max-w-3xl mx-auto py-12 space-y-6">
            {/* Header Skeleton */}
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-muted animate-pulse" />
                <div className="space-y-2">
                    <div className="h-6 w-48 bg-muted rounded-md animate-pulse" />
                    <div className="h-4 w-32 bg-muted/60 rounded-md animate-pulse" />
                </div>
            </div>

            {/* Score Skeleton */}
            <div className="p-8 rounded-2xl bg-card border border-border/60 flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-muted animate-pulse shrink-0" />
                <div className="flex-1 space-y-3">
                    <div className="h-5 w-36 bg-muted rounded-md animate-pulse" />
                    <div className="h-4 w-full bg-muted/60 rounded-md animate-pulse" />
                    <div className="h-4 w-2/3 bg-muted/60 rounded-md animate-pulse" />
                </div>
            </div>

            {/* Content Loading State */}
            <div className="p-8 rounded-2xl border border-border/40 bg-muted/10 text-center flex flex-col items-center justify-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-bounce">
                    <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground">Analyzing Your Resume</h3>
                <p className="text-xs text-muted-foreground max-w-sm">
                    Evaluating formatting, key impact metrics, and ATS compatibility...
                </p>
            </div>
        </div>
    );
}