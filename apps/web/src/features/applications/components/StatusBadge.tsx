import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "../types/application";

export function StatusBadge({ status }: { status: ApplicationStatus }) {
    const styles: Record<ApplicationStatus, string> = {
        applied: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
        interviewing: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
        offer: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
        rejected: "bg-muted text-muted-foreground border-border",
    };

    const labels: Record<ApplicationStatus, string> = {
        applied: "Applied",
        interviewing: "Interviewing",
        offer: "Offer",
        rejected: "Rejected",
    };

    return (
        <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold", styles[status])}>
            {labels[status]}
        </span>
    );
}