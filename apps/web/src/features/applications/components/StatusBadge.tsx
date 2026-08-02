// features/applications/components/StatusBadge.tsx

import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "../types/application";

const STATUS_LABELS: Record<ApplicationStatus, string> = {
    applied: "Applied",
    interviewing: "Interviewing",
    offer: "Offer",
    rejected: "Rejected",
};

const STATUS_CLASSES: Record<ApplicationStatus, string> = {
    applied: "bg-primary text-primary-foreground",
    interviewing: "bg-[#b8863b] text-white",
    offer: "bg-[#2f6f9e] text-white",
    rejected: "bg-muted text-muted-foreground",
};

interface StatusBadgeProps {
    status: ApplicationStatus;
    className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold",
                STATUS_CLASSES[status],
                className
            )}
        >
            {STATUS_LABELS[status]}
        </span>
    );
}