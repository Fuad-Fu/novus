import { Search } from "lucide-react";
import type { ApplicationStatus, ApplicationSort } from "../types/application";

interface ApplicationFiltersProps {
    search: string;
    statusFilter: ApplicationStatus | "all";
    sort: ApplicationSort;
    onSearchChange: (v: string) => void;
    onStatusChange: (v: ApplicationStatus | "all") => void;
    onSortChange: (v: ApplicationSort) => void;
}

export function ApplicationFilters({
    search,
    statusFilter,
    sort,
    onSearchChange,
    onStatusChange,
    onSortChange,
}: ApplicationFiltersProps) {
    return (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-card border border-border rounded-xl p-3 mb-5">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by title, company, or location..."
                    className="w-full h-9 pl-9 pr-3 rounded-md border border-input bg-background text-xs text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-ring outline-none"
                />
            </div>

            <div className="flex items-center gap-2">
                <select
                    value={statusFilter}
                    onChange={(e) => onStatusChange(e.target.value as ApplicationStatus | "all")}
                    className="h-9 flex-1 sm:flex-none px-3 rounded-md border border-input bg-background text-xs font-medium text-foreground outline-none focus:ring-1 focus:ring-ring"
                >
                    <option value="all">All Statuses</option>
                    <option value="applied">Applied</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => onSortChange(e.target.value as ApplicationSort)}
                    className="h-9 flex-1 sm:flex-none px-3 rounded-md border border-input bg-background text-xs font-medium text-foreground outline-none focus:ring-1 focus:ring-ring"
                >
                    <option value="recent">Most Recent</option>
                    <option value="score">Match Score</option>
                    <option value="company">Company A–Z</option>
                </select>
            </div>
        </div>
    );
}