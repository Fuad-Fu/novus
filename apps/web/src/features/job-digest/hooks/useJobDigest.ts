import { useEffect, useMemo, useState } from "react";

import { useJobDigestStore } from "../stores/jobDigest.store";
import type { Job } from "../types";

export function useJobDigest() {
    const {
        jobs,
        loading,
        filters,
        fetchJobs,
        setSearch,
        setSort,
        approveJob,
        dismissJob,
    } = useJobDigestStore();

    const [selectedJob, setSelectedJob] = useState<Job | null>(null);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    const filteredJobs = useMemo(() => {
        let data = [...jobs];

        if (filters.search) {
            const query = filters.search.toLowerCase();

            data = data.filter(
                (job) =>
                    job.title.toLowerCase().includes(query) ||
                    job.companyName.toLowerCase().includes(query)
            );
        }

        switch (filters.sort) {
            case "match":
                data.sort((a, b) => b.matchScore - a.matchScore);
                break;

            case "recent":
                // TODO: Replace with actual date sorting once postedAt becomes a Date/timestamp.
                break;
        }

        return data;
    }, [jobs, filters]);

    return {
        jobs: filteredJobs,
        loading,

        filters,

        setSearch,
        setSort,

        selectedJob,
        setSelectedJob,

        approveJob,
        dismissJob,

        refresh: fetchJobs,
    };
}