// features/applications/components/ApplicationFilters.tsx

import { Search } from "lucide-react";
import type { ApplicationStatus, ApplicationSort } from "../types/application";

const STATUS_OPTIONS: { value: ApplicationStatus | "all"; label: string }[] = [
    { value: "all", label: "All statuses" },
    { value: "applied", label: "Applied" },
    { value: "interviewing", label: "Interviewing" },
    { value: "offer", label: "Offer" },
    { value: "rejected", label: "Rejected" },
];

const SORT_OPTIONS: { value: ApplicationSort; label: string }[] = [
    { value: "recent", label: "Most recent" },
    { value: "score", label: "Match score" },
    { value: "company", label: "Company A–Z" },
];

interface ApplicationFiltersProps {
    search: string;
    status: ApplicationStatus | "all";
    sort: ApplicationSort;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: ApplicationStatus | "all") => void;
    onSortChange: (value: ApplicationSort) => void;
}

export function ApplicationFilters({
    search,
    status,
    sort,
    onSearchChange,
    onStatusChange,
    onSortChange,
}: ApplicationFiltersProps) {
    return (
        <div className="flex flex-wrap items-center gap-2.5 bg-card border border-border rounded-xl px-5 py-4 mb-5">
            <div className="flex-1 min-w-[180px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by title, company, or location…"
                    className="w-full h-9 pl-9 pr-3 rounded-lg border border-border bg-background text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors"
                />
            </div>

            <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value as ApplicationStatus | "all")}
                className="h-9 px-3.5 pr-9 rounded-lg border border-border bg-background text-sm appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_12px_center] bg-no-repeat focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors min-w-[130px]"
            >
                {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>

            <select
                value={sort}
                onChange={(e) => onSortChange(e.target.value as ApplicationSort)}
                className="h-9 px-3.5 pr-9 rounded-lg border border-border bg-background text-sm appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_12px_center] bg-no-repeat focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors min-w-[130px]"
            >
                {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
}