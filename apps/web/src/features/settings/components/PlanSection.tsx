import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Plan, Usage } from "../types/settings";

interface PlanSectionProps {
    plan: Plan | null;
    usage: Usage | null;
    loading: boolean;
    onUpgrade: () => Promise<void>;
}

function formatPlanName(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
}

export function PlanSection({ plan, usage, loading, onUpgrade }: PlanSectionProps) {
    if (!plan || !usage) {
        return (
            <div className="rounded-xl border bg-card p-4 shadow-sm transition-colors">
                <div className="h-5 w-32 animate-pulse rounded bg-muted" />
                <div className="mt-3 h-4 w-48 animate-pulse rounded bg-muted" />
                <div className="mt-4 h-2 w-full animate-pulse rounded bg-muted" />
                <div className="mt-4 h-10 w-full animate-pulse rounded bg-muted" />
            </div>
        );
    }

    const isFree = plan.name === "free";

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm transition-colors">
            <span className="text-sm font-semibold block mb-3.5">Plan &amp; billing</span>

            <div className="flex justify-between gap-3 py-2 text-sm border-b">
                <span className="text-muted-foreground">Current plan</span>
                <span className="font-semibold">{formatPlanName(plan.name)}</span>
            </div>

            <div className="flex justify-between gap-3 py-2 text-sm">
                <span className="text-muted-foreground">Applications this month</span>
                <span className="font-semibold">
                    {usage.used} / {usage.limit}
                </span>
            </div>

            <Progress value={usage.percentage} className="mt-3.5 mb-4 h-1.5" />

            <Button
                className="w-full"
                onClick={onUpgrade}
                disabled={loading || !isFree}
            >
                {isFree ? "Upgrade to Premium" : "Current plan"}
            </Button>
        </div>
    );
}