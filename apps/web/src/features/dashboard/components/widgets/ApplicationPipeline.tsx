import {
    BriefcaseBusiness,
    Clock3,
    Trophy,
    XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApplicationPipeline } from "../../hooks";

export function ApplicationPipeline() {
    const { counts, isLoading } = useApplicationPipeline();

    const pipeline = [
        {
            label: "Applied",
            count: counts.applied,
            color: "bg-blue-500",
            textColor: "text-blue-500",
            icon: BriefcaseBusiness,
        },
        {
            label: "Interviewing",
            count: counts.interviewing,
            color: "bg-amber-500",
            textColor: "text-amber-500",
            icon: Clock3,
        },
        {
            label: "Offer",
            count: counts.offer,
            color: "bg-emerald-500",
            textColor: "text-emerald-500",
            icon: Trophy,
        },
        {
            label: "Rejected",
            count: counts.rejected,
            color: "bg-slate-400 dark:bg-slate-600",
            textColor: "text-slate-400 dark:text-slate-600",
            icon: XCircle,
        },
    ];

    const total = counts.total;

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <BriefcaseBusiness className="h-5 w-5 text-primary" />
                    Application Pipeline
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Track your hiring journey across every stage.
                </p>
            </CardHeader>

            <CardContent className="space-y-6">
                {isLoading ? (
                    <div className="space-y-3">
                        <div className="h-3 w-full animate-pulse rounded-full bg-muted" />
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-16 w-full animate-pulse rounded-lg bg-muted/50" />
                        ))}
                    </div>
                ) : total === 0 ? (
                    <div className="flex h-32 items-center justify-center rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                        No applications tracked yet.
                    </div>
                ) : (
                    <>
                        {/* Pipeline Bar */}
                        <div className="overflow-hidden rounded-full flex h-3 w-full bg-muted">
                            {pipeline.map((stage) => {
                                const percentage = total > 0 ? (stage.count / total) * 100 : 0;
                                if (percentage === 0) return null;
                                return (
                                    <div
                                        key={stage.label}
                                        className={stage.color}
                                        style={{ width: `${percentage}%` }}
                                    />
                                );
                            })}
                        </div>

                        {/* Stage Cards */}
                        <div className="space-y-3">
                            {pipeline.map((stage) => {
                                const Icon = stage.icon;
                                const percentage = total > 0 ? Math.round((stage.count / total) * 100) : 0;

                                return (
                                    <div
                                        key={stage.label}
                                        className="flex items-center justify-between rounded-lg border p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-10 w-10 items-center justify-center rounded-lg bg-muted ${stage.textColor}`}
                                            >
                                                <Icon className="h-5 w-5" />
                                            </div>

                                            <div>
                                                <p className="font-medium text-sm text-foreground">
                                                    {stage.label}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {percentage}% of applications
                                                </p>
                                            </div>
                                        </div>

                                        <span className="text-xl font-bold text-foreground">
                                            {stage.count}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}