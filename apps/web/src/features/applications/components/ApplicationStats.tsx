// features/applications/components/ApplicationStats.tsx

import type { ApplicationStats } from "../types/application";

interface ApplicationStatsProps {
    stats: ApplicationStats;
}

export function ApplicationStats({ stats }: ApplicationStatsProps) {
    const items = [
        { label: "Total applications", value: stats.total, color: "" },
        { label: "Interviewing", value: stats.interviewing, color: "text-[#b8863b]" },
        { label: "Offers", value: stats.offers, color: "text-[#2f6f9e]" },
        { label: "Rejected", value: stats.rejected, color: "text-muted-foreground" },
    ];

    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {items.map((item) => (
                <div
                    key={item.label}
                    className="relative bg-card border border-border rounded-xl px-4 py-4.5 hover:shadow-md hover:-translate-y-0.5 transition-all overflow-hidden"
                >
                    <div className={`text-2xl font-bold tracking-tight ${item.color}`}>{item.value}</div>
                    <div className="text-xs font-medium text-muted-foreground mt-0.5">{item.label}</div>
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary opacity-0 hover:opacity-100 transition-opacity" />
                </div>
            ))}
        </div>
    );
}