import { useState } from "react";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useProfileStore } from "@/features/auth/stores/profile.store";

interface PageHeaderProps {
    onRefresh?: () => Promise<void> | void;
    isRefreshing?: boolean;
}

export function PageHeader({ onRefresh, isRefreshing }: PageHeaderProps) {
    const profile = useProfileStore((state) => state.profile);
    const [localRefreshing, setLocalRefreshing] = useState(false);

    const firstName = profile?.full_name?.split(" ")[0] ?? "there";
    const greeting = "Good to see you";
    const title = "Here is your activity at a glance.";

    const isLoading = isRefreshing ?? localRefreshing;

    const handleRefresh = async () => {
        if (!onRefresh) return;
        setLocalRefreshing(true);
        try {
            await onRefresh();
        } finally {
            setLocalRefreshing(false);
        }
    };

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {greeting}, {firstName}
                </h1>

                <p className="text-sm text-muted-foreground">
                    {title}
                </p>
            </div>

            <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isLoading}
                className="h-9 gap-2 self-start font-medium shadow-xs transition-colors sm:self-auto"
            >
                <RefreshCw
                    className={`h-3.5 w-3.5 transition-transform ${
                        isLoading ? "animate-spin text-muted-foreground" : ""
                    }`}
                />
                <span>{isLoading ? "Refreshing..." : "Refresh"}</span>
            </Button>
        </div>
    );
}