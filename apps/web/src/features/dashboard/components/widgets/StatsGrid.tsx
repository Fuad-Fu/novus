import {
    Briefcase,
    Bot,
    FileText,
    Mail,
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

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <StatCard
                    title="Active matches in your digest"
                    value={5}
                    icon={Mail}
                    description="Ready to review"
                />

                <StatCard
                    title="Applications sent"
                    value={4}
                    icon={Briefcase}
                    description="Tracked by Novus"
                />

                <StatCard
                    title="Response rate"
                    value="25%"
                    icon={FileText}
                    description="Companies replied"
                />

                <StatCard
                    title="Average match score"
                    value="75%"
                    icon={Bot}
                    description="Across all matches"
                />
            </div>
        </section>
    );
}