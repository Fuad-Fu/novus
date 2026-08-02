// features/applications/components/ScorePill.tsx

import { cn } from "@/lib/utils";

interface ScorePillProps {
    score: number;
    className?: string;
}

function getScoreClass(score: number): string {
    if (score >= 80) return "bg-primary/10 text-primary";
    if (score >= 60) return "bg-[#b8863b]/10 text-[#b8863b]";
    return "bg-muted text-muted-foreground";
}

export function ScorePill({ score, className }: ScorePillProps) {
    return (
        <span
            className={cn(
                "font-mono text-xs font-bold px-2 py-0.5 rounded-full min-w-[40px] text-center",
                getScoreClass(score),
                className
            )}
        >
            {score}%
        </span>
    );
}