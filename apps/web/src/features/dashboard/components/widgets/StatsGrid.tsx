import {
    BriefcaseBusiness,
    Bot,
    FileText,
} from "lucide-react";

import { StatCard } from "./StatCard";

export function StatsGrid() {
    return (
        <section className="space-y-4">
            <div>
                <h2 className="text-lg font-semibold">
                    Overview
                </h2>

                <p className="text-sm text-muted-foreground">
                    Your activity at a glance.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                <StatCard
                    title="Resumes"
                    value={2}
                    icon={FileText}
                    description="Created"
                />

                <StatCard
                    title="Applications"
                    value={14}
                    icon={BriefcaseBusiness}
                    description="Tracked"
                />

                <StatCard
                    title="AI Sessions"
                    value={8}
                    icon={Bot}
                    description="Completed"
                />
            </div>
        </section>
    );
}