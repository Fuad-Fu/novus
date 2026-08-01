import {
    JobEmptyState,
    JobFilters,
    JobReviewDialog,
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

        selectedJob,
        setSelectedJob,

        approveJob,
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
                                onReview={setSelectedJob}
                                onDismiss={(job) => dismissJob(job.id)}
                                onApprove={(job) => approveJob(job.id)}
                            />
                        ))}
                </section>
            </div>

            <JobReviewDialog
                open={!!selectedJob}
                job={selectedJob}
                onOpenChange={(open) => {
                    if (!open) setSelectedJob(null);
                }}
                onApprove={(job) => {
                    approveJob(job.id);
                    setSelectedJob(null);
                }}
            />
        </>
    );
}