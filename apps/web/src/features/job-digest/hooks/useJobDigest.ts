import { useCallback, useEffect } from "react";

import { jobDigestService } from "../services/jobDigest.service";
import { useJobDigestStore } from "../stores/jobDigest.store";

export function useJobDigest() {
    const {
        jobs,
        loading,
        filters,
        setJobs,
        setLoading,
        setSearch,
        setSort,
    } = useJobDigestStore();

    const fetchJobs = useCallback(async () => {
        setLoading(true);

        try {
            const data = await jobDigestService.getJobs();

            setJobs(data);
        } finally {
            setLoading(false);
        }
    }, [setJobs, setLoading]);

    useEffect(() => {
        void fetchJobs();
    }, [fetchJobs]);

    return {
        jobs,
        loading,
        filters,

        fetchJobs,

        setSearch,
        setSort,
    };
}