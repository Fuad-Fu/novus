// features/applications/components/ApplicationEmptyState.tsx

import { Briefcase } from "lucide-react";

export function ApplicationEmptyState() {
    return (
        <div className="empty-state">
            <div className="icon">
                <Briefcase className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No applications yet</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
                Start tracking your job applications here. They'll appear once you approve matches in your Digest.
            </p>
        </div>
    );
}