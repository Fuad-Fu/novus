import type { JobSort } from "../types";

interface JobFiltersProps {
    sort: JobSort;

    onSortChange: (sort: JobSort) => void;
}

export function JobFilters({
    sort,
    onSortChange,
}: JobFiltersProps) {
    return (
        <select
            value={sort}
            onChange={(e) =>
                onSortChange(e.target.value as JobSort)
            }
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none transition-colors focus:border-primary"
        >
            <option value="match">
                Best Match
            </option>

            <option value="recent">
                Most Recent
            </option>
        </select>
    );
}