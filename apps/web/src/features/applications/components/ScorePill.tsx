import { cn } from "@/lib/utils";

export function ScorePill({ score }: { score: number }) {
    const color = score >= 80 
        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
        : score >= 60 
        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" 
        : "bg-muted text-muted-foreground";

    return (
        <span className={cn("inline-block font-mono text-xs font-bold px-2 py-0.5 rounded-md min-w-[42px] text-center", color)}>
            {score}%
        </span>
    );
}