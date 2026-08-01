import { SearchX } from "lucide-react";

export function JobEmptyState() {
    return (
        <div className="rounded-xl border bg-card px-8 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <SearchX className="h-6 w-6 text-muted-foreground" />
            </div>

            <h2 className="mt-5 text-lg font-semibold">
                No matching jobs
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                We couldn't find any opportunities matching your current search.
                Try another keyword or check back later for new AI-curated matches.
            </p>
        </div>
    );
}