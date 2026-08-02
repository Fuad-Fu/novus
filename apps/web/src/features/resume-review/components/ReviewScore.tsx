import { cn } from "@/lib/utils";
import type { ReviewScore } from "../types/resumeReview";

interface ReviewScoreProps {
    score: ReviewScore;
    className?: string;
}

const LEVEL_COLORS: Record<string, string> = {
    excellent: "var(--primary)",
    good: "#b8863b",
    fair: "#2f6f9e",
    needs_improvement: "var(--muted-foreground)",
};

const LEVEL_BADGE: Record<string, string> = {
    excellent: "bg-primary/10 text-primary",
    good: "bg-[#b8863b]/10 text-[#b8863b]",
    fair: "bg-[#2f6f9e]/10 text-[#2f6f9e]",
    needs_improvement: "bg-muted text-muted-foreground",
};

export function ReviewScore({ score, className }: ReviewScoreProps) {
    const ringColor = LEVEL_COLORS[score.level] || LEVEL_COLORS.good;
    const badgeClass = LEVEL_BADGE[score.level] || LEVEL_BADGE.good;

    return (
        <div className={cn("flex flex-col sm:flex-row items-center gap-4 sm:gap-5 p-5 bg-card border border-border rounded-xl", className)}>
            <div
                className="relative w-[84px] h-[84px] rounded-full flex-shrink-0 flex items-center justify-center"
                style={{
                    background: `conic-gradient(${ringColor} ${score.value * 3.6}deg, var(--muted) 0deg)`,
                }}
            >
                <div className="w-[66px] h-[66px] rounded-full bg-background flex items-center justify-center text-[22px] font-extrabold tracking-tight">
                    {score.value}
                </div>
            </div>

            <div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[15px] font-bold">Resume score</span>
                    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold", badgeClass)}>
                        {score.label}
                    </span>
                </div>
                <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed max-w-[440px]">
                    {score.summary}
                </p>
            </div>
        </div>
    );
}