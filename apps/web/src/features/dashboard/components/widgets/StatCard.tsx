import type { LucideIcon } from "lucide-react";

type StatCardProps = {
    title: string;
    value: number;
    icon: LucideIcon;
};

export function StatCard({
    title,
    value,
    icon: Icon,
}: StatCardProps) {
    return (
        <div className="rounded-xl border bg-card p-6">
            <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                    {title}
                </span>

                <Icon className="h-5 w-5 text-muted-foreground" />
            </div>

            <div className="mt-6 text-3xl font-bold">
                {value}
            </div>
        </div>
    );
}