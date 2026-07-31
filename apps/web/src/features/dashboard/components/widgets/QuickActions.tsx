import {
    Bot,
    BriefcaseBusiness,
    FileText,
} from "lucide-react";

import { ActionCard } from "./ActionCard";

export function QuickActions() {
    return (
        <section className="space-y-4">
            <div>
                <h2 className="text-lg font-semibold">
                    Quick Actions
                </h2>

                <p className="text-sm text-muted-foreground">
                    Start your next task.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                <ActionCard
                    title="New Resume"
                    description="Create a professional resume."
                    icon={FileText}
                />

                <ActionCard
                    title="Applications"
                    description="Track your applications."
                    icon={BriefcaseBusiness}
                />

                <ActionCard
                    title="AI Coach"
                    description="Practice interviews."
                    icon={Bot}
                />
            </div>
        </section>
    );
}