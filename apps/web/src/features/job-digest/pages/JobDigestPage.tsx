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
        
        applyJob,
        dismissJob,
    } = useJobDigest();

    return (
        <>
            <div className="mx-auto max-w-5xl space-y-8">
                <section>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Job Digest
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Fresh matches scored against your profile.
                    </p>
                </section>

                <section className="flex flex-col gap-3 md:flex-row">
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

                    {!loading && jobs.length === 0 && (
                        <JobEmptyState />
                    )}

                    {!loading &&
                        jobs.map((job) => (
                            <MatchCard
                                key={job.id}
                                job={job}
                                onDismiss={(job) => dismissJob(job.id)}
                                onApply={(job) => applyJob(job)}
                            />
                        ))}
                </section>
            </div>

        
        </>
    );
}