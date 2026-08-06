import { cn } from "@/lib/utils";
import type { ReviewScore as ReviewScoreType } from "../types/resumeReview";

interface ReviewScoreProps {
    score: ReviewScoreType;
    className?: string;
}

const LEVEL_STYLES: Record<string, { stroke: string; badge: string }> = {
    excellent: {
        stroke: "#10b981",
        badge: " text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    },
    good: {
        stroke: "#f59e0b",
        badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    },
    fair: {
        stroke: "#3b82f6",
        badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    },
    needs_improvement: {
        stroke: "#ef4444",
        badge: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    },
};

export function ReviewScore({ score, className }: ReviewScoreProps) {
    const style = LEVEL_STYLES[score.level] || LEVEL_STYLES.good;

    return (
        <div className={cn("p-4 sm:p-6 bg-card border border-border rounded-2xl shadow-xs flex flex-col sm:flex-row items-center gap-6 sm:gap-8", className)}>
            {/* Score Ring */}
            <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                        className="text-muted/40"
                        strokeWidth="3.2"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                        strokeWidth="3.2"
                        strokeDasharray={`${score.value}, 100`}
                        strokeLinecap="round"
                        stroke={style.stroke}
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-extrabold tracking-tight text-foreground">
                        {score.value}
                    </span>
                    <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                        / 100
                    </span>
                </div>
            </div>

            {/* Summary */}
            <div className="flex-1 text-center sm:text-left min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-3 flex-wrap">
                    <h2 className="text-lg font-bold text-foreground">Overall ATS Score</h2>
                    <span className={cn("px-3 py-0.5 rounded-full text-sm font-semibold border", style.badge)}>
                        {score.label}
                    </span>
                </div>
                <p className="text-md text-muted-foreground mt-2.5 leading-relaxed">
                    {score.summary}
                </p>
            </div>
        </div>
    );
}