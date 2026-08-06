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
        applyJob,
        dismissJob,
    } = useJobDigestStore();

    const [selectedJob, setSelectedJob] = useState<Job | null>(null);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    const filteredJobs = useMemo(() => {
        let data = [...jobs];

        if (filters.search.trim()) {
            const query = filters.search.toLowerCase();
            data = data.filter(
                (job) =>
                    job.title.toLowerCase().includes(query) ||
                    job.companyName.toLowerCase().includes(query) ||
                    job.location.toLowerCase().includes(query)
            );
        }

        switch (filters.sort) {
            case "match":
                data.sort((a, b) => b.matchScore - a.matchScore);
                break;

            case "recent":
                data.sort(
                    (a, b) =>
                        new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
                );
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
        applyJob,
        dismissJob,
        refresh: fetchJobs,
    };
}