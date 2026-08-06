import { Bot, Mail } from "lucide-react";
import { StatCard } from "./StatCard";
import { useDashboardStats } from "../../hooks";

export function StatsGrid() {
    const { activeMatches, avgScore, isLoading } = useDashboardStats();

    return (
        <section className="w-full space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <StatCard
                    title="Active job matches"
                    value={isLoading ? "—" : activeMatches}
                    icon={Mail}
                    description="Ready to review"
                />

                <StatCard
                    title="Average match score"
                    value={isLoading ? "—" : `${avgScore}%`}
                    icon={Bot}
                    description="Across all matches"
                />
            </div>
        </section>
    );
}