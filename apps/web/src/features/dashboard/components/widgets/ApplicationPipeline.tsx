import {
    BriefcaseBusiness,
    Circle,
    Clock3,
    FileCheck,
    Trophy,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PipelineStage {
    label: string;
    count: number;
    color: string;
    icon: React.ElementType;
}

const pipeline: PipelineStage[] = [
    {
        label: "Applied",
        count: 18,
        color: "bg-blue-500",
        icon: BriefcaseBusiness,
    },
    {
        label: "Reviewing",
        count: 7,
        color: "bg-amber-500",
        icon: Clock3,
    },
    {
        label: "Interview",
        count: 3,
        color: "bg-violet-500",
        icon: FileCheck,
    },
    {
        label: "Offer",
        count: 1,
        color: "bg-emerald-500",
        icon: Trophy,
    },
];

const total = pipeline.reduce((sum, item) => sum + item.count, 0);

export function ApplicationPipeline() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <BriefcaseBusiness className="h-5 w-5 text-primary" />
                    Application Pipeline
                </CardTitle>

                <p className="text-sm text-muted-foreground">
                    Track your hiring journey across every stage.
                </p>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* Pipeline Bar */}
                <div className="overflow-hidden rounded-full flex h-3 w-full bg-muted">
                    {pipeline.map((stage) => (
                        <div
                            key={stage.label}
                            className={stage.color}
                            style={{
                                width: `${(stage.count / total) * 100}%`,
                            }}
                        />
                    ))}
                </div>

                {/* Stage Cards */}
                <div className="space-y-3">
                    {pipeline.map((stage) => {
                        const Icon = stage.icon;

                        return (
                            <div
                                key={stage.label}
                                className="flex items-center justify-between rounded-lg border p-3"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${stage.color}/10`}
                                    >
                                        <Icon
                                            className={`h-5 w-5 ${stage.color.replace(
                                                "bg",
                                                "text"
                                            )}`}
                                        />
                                    </div>

                                    <div>
                                        <p className="font-medium">
                                            {stage.label}
                                        </p>

                                        <p className="text-xs text-muted-foreground">
                                            {Math.round(
                                                (stage.count / total) * 100
                                            )}
                                            % of applications
                                        </p>
                                    </div>
                                </div>

                                <span className="text-xl font-bold">
                                    {stage.count}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Insight */}
                <div className="rounded-lg bg-primary/5 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                        <Circle className="h-2 w-2 fill-emerald-500 text-emerald-500" />
                        AI Insight
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        You currently have{" "}
                        <span className="font-semibold text-foreground">
                            {pipeline[2].count}
                        </span>{" "}
                        active interviews. Keep applying while preparing for
                        these opportunities to maximize your chances of landing
                        an offer.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}