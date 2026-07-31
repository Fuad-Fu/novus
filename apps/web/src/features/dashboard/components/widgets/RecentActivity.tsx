import {
    Bot,
    BriefcaseBusiness,
    FileText,
} from "lucide-react";

import { Card } from "@/components/ui/card";

import type { Activity } from "../../types/activity";

const activities: Activity[] = [
    {
        id: "1",
        title: "Resume updated",
        description: "Frontend Developer Resume",
        time: "2 hours ago",
        icon: FileText,
    },
    {
        id: "2",
        title: "Application submitted",
        description: "Google • Frontend Engineer",
        time: "Yesterday",
        icon: BriefcaseBusiness,
    },
    {
        id: "3",
        title: "AI Coach session",
        description: "Behavioral Interview Practice",
        time: "3 days ago",
        icon: Bot,
    },
];

export function RecentActivity() {
    return (
        <Card className="rounded-2xl p-6">
            <div className="space-y-6">
                <div>
                    <h2 className="font-semibold">
                        Recent Activity
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Your latest actions across Novus.
                    </p>
                </div>

                <div className="space-y-6">
                    {activities.map((activity, index) => {
                        const Icon = activity.icon;

                        return (
                            <div
                                key={activity.id}
                                className="relative flex gap-4"
                            >
                                {index !== activities.length - 1 && (
                                    <div className="absolute left-5 top-11 h-full w-px bg-border" />
                                )}

                                <div className="relative z-10 rounded-full border bg-background p-2">
                                    <Icon className="size-4 text-primary" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 className="font-medium">
                                            {activity.title}
                                        </h3>

                                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                                            {activity.time}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {activity.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}