import {
    JobEmptyState,
    JobFilters,
    JobSearch,
    JobSkeleton,
    MatchCard,
} from "../components";
import { useJobDigest } from "../hooks/useJobDigest";

export default function JobDigestPage() {
    const {
        jobs,
        loading,
        filters,
        setSearch,
        setSort,
    } = useJobDigest();

    const filteredJobs = jobs.filter((job) => {
        const query = filters.search.toLowerCase();

        if (!query) return true;

        return (
            job.title.toLowerCase().includes(query) ||
            job.company.name.toLowerCase().includes(query)
        );
    });

    return (
        <div className="mx-auto max-w-5xl space-y-8">
            <section>
                <h1 className="text-3xl font-bold tracking-tight">
                    Job Digest
                </h1>

                <p className="mt-2 text-muted-foreground">
                    Fresh matches scored against your profile and resume.
                </p>
            </section>

            <section className="flex flex-col gap-3 md:flex-row md:items-center">
                <JobSearch
                    value={filters.search}
                    onChange={setSearch}
                />

                <JobFilters
                    sort={filters.sort}
                    onSortChange={setSort}
                />
            </section>

            <section className="space-y-4">
                {loading &&
                    Array.from({ length: 4 }).map((_, index) => (
                        <JobSkeleton key={index} />
                    ))}

                {!loading && filteredJobs.length === 0 && (
                    <JobEmptyState />
                )}

                {!loading &&
                    filteredJobs.map((job) => (
                        <MatchCard
                            key={job.id}
                            job={job}
                        />
                    ))}
            </section>
        </div>
    );
}