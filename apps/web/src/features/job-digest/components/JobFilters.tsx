import type { JobSort } from "../types";

interface JobFiltersProps {
    sort: JobSort;
    onSortChange: (sort: JobSort) => void;
}

export function JobFilters({ sort, onSortChange }: JobFiltersProps) {
    return (
        <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as JobSort)}
            className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium text-foreground outline-none focus:ring-1 focus:ring-ring"
        >
            <option value="match">Sort: Match score</option>
            <option value="recent">Sort: Most recent</option>
        </select>
    );
}