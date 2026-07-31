import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    description?: string;
}

export function StatCard({
    title,
    value,
    icon: Icon,
    description,
}: StatCardProps) {
    return (
        <Card className="rounded-2xl p-5 transition-all duration-200 hover:shadow-md">
            <div className="flex items-start justify-between">
                <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                        {title}
                    </p>

                    <h3 className="text-3xl font-bold tracking-tight">
                        {value}
                    </h3>

                    {description && (
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>

                <div className="rounded-xl bg-primary/10 p-3">
                    <Icon className="size-5 text-primary" />
                </div>
            </div>
        </Card>
    );
}