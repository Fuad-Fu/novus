import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ActionCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    onClick?: () => void;
    className?: string;
}

export function ActionCard({
    title,
    description,
    icon: Icon,
    onClick,
    className,
}: ActionCardProps) {
    return (
        <Card
            onClick={onClick}
            className={cn(
                "group cursor-pointer rounded-2xl border p-5 transition-all duration-200",
                "hover:-translate-y-1 hover:border-primary hover:shadow-md",
                className
            )}
        >
            <div className="flex items-start justify-between">
                <div className="rounded-xl bg-primary/10 p-3">
                    <Icon className="size-5 text-primary" />
                </div>

                <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>

            <div className="mt-5">
                <h3 className="font-semibold">
                    {title}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                    {description}
                </p>
            </div>
        </Card>
    );
}