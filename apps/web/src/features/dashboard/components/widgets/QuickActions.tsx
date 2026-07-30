import {
    FilePlus,
    BriefcaseBusiness,
    Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const actions = [
    {
        title: "Create Resume",
        description: "Build a professional resume",
        icon: FilePlus,
    },
    {
        title: "Track Application",
        description: "Add a job application",
        icon: BriefcaseBusiness,
    },
    {
        title: "AI Resume Review",
        description: "Improve your resume",
        icon: Sparkles,
    },
];

export function QuickActions() {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-semibold">
                Quick Actions
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <div
                            key={action.title}
                            className="rounded-xl border bg-card p-5 transition hover:shadow-sm"
                        >
                            <div className="flex items-start gap-4">
                                <div className="rounded-lg bg-muted p-2">
                                    <Icon className="h-5 w-5" />
                                </div>

                                <div className="flex-1">
                                    <h3 className="font-medium">
                                        {action.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {action.description}
                                    </p>
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                className="mt-5 w-full"
                            >
                                Open
                            </Button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}