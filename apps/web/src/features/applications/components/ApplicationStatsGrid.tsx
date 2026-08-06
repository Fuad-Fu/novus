import { cn } from "@/lib/utils";
import type { ApplicationStats } from "../types/application";

export function ApplicationStatsGrid({ stats }: { stats: ApplicationStats }) {
    const items = [
        { label: "Total Applications", value: stats.total, color: "text-foreground" },
        { label: "Interviewing", value: stats.interviewing, color: "text-amber-600 dark:text-amber-400" },
        { label: "Offers Received", value: stats.offers, color: "text-emerald-600 dark:text-emerald-400" },
        { label: "Rejected", value: stats.rejected, color: "text-muted-foreground" },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-6">
            {items.map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-card p-4 shadow-xs">
                    <div className={cn("text-2xl font-bold tracking-tight", item.color)}>{item.value}</div>
                    <div className="text-xs font-medium text-muted-foreground mt-1">{item.label}</div>
                </div>
            ))}
        </div>
    );
}