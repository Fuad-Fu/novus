import { Briefcase } from "lucide-react";

export function ApplicationEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-12 text-center text-card-foreground">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-foreground">No applications found</h3>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                Applications you submit or mark from your Digest will appear here.
            </p>
        </div>
    );
}