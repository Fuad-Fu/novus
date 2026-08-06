import { cn } from "@/lib/utils";

interface MatchScoreProps {
    score: number;
    size?: "sm" | "md" | "lg";
}

function getScoreColorClass(score: number) {
    if (score >= 80) return "text-emerald-600 dark:text-emerald-400";
    if (score >= 60) return "text-amber-600 dark:text-amber-400";
    return "text-muted-foreground";
}

export function MatchScore({ score, size = "md" }: MatchScoreProps) {
    const colorClass = getScoreColorClass(score);
    const dims = size === "lg" 
        ? { outer: 60, stroke: 4, text: "text-sm font-bold" }
        : { outer: 48, stroke: 3.5, text: "text-xs font-bold" };

    const radius = (dims.outer - dims.stroke * 2) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className={cn("relative flex shrink-0 items-center justify-center", colorClass)}>
            <svg width={dims.outer} height={dims.outer} className="-rotate-90">
                <circle
                    cx={dims.outer / 2}
                    cy={dims.outer / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={dims.stroke}
                    className="text-border opacity-60"
                    fill="transparent"
                />
                <circle
                    cx={dims.outer / 2}
                    cy={dims.outer / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={dims.stroke}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-500 ease-out"
                />
            </svg>
            <span className={cn("absolute font-mono tracking-tight", dims.text)}>
                {score}%
            </span>
        </div>
    );
}