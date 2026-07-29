import {
    Briefcase,
    FileText,
    CalendarDays,
    Trophy,
} from "lucide-react";

import { StatCard } from "./StatCard";

export function StatsGrid() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
                title="Applications"
                value={0}
                icon={Briefcase}
            />

            <StatCard
                title="Interviews"
                value={0}
                icon={CalendarDays}
            />

            <StatCard
                title="Offers"
                value={0}
                icon={Trophy}
            />

            <StatCard
                title="Resumes"
                value={0}
                icon={FileText}
            />
        </div>
    );
}