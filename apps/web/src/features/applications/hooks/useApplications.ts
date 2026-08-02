// features/applications/hooks/useApplications.ts

import { useCallback, useEffect, useMemo } from "react";
import { applicationsService } from "../services/applications.service";
import { useApplicationsStore } from "../stores/applications.store";
import type { ApplicationStatus } from "../types/application";

export function useApplications() {
    const {
        applications,
        loading,
        error,
        filters,
        stats,
        setApplications,
        setLoading,
        setError,
        setSearch,
        setStatusFilter,
        setSort,
        updateStatus,
        updateNotes,
        deleteApplication,
    } = useApplicationsStore();

    const fetchApplications = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await applicationsService.getApplications();
            setApplications(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load applications");
        } finally {
            setLoading(false);
        }
    }, [setApplications, setLoading, setError]);

    const handleUpdateStatus = useCallback(
        async (id: string, status: ApplicationStatus) => {
            updateStatus(id, status);
            try {
                await applicationsService.updateStatus(id, status);
            } catch {
                await fetchApplications();
            }
        },
        [updateStatus, fetchApplications]
    );

    const handleUpdateNotes = useCallback(
        async (id: string, notes: string) => {
            updateNotes(id, notes);
            try {
                await applicationsService.updateNotes(id, notes);
            } catch {
                await fetchApplications();
            }
        },
        [updateNotes, fetchApplications]
    );

    const handleDelete = useCallback(
        async (id: string) => {
            deleteApplication(id);
            try {
                await applicationsService.deleteApplication(id);
            } catch {
                await fetchApplications();
            }
        },
        [deleteApplication, fetchApplications]
    );

    const filteredApplications = useMemo(() => {
        let result = [...applications];

        if (filters.search) {
            const q = filters.search.toLowerCase();
            result = result.filter(
                (a) =>
                    a.title.toLowerCase().includes(q) ||
                    a.company.toLowerCase().includes(q) ||
                    a.location.toLowerCase().includes(q)
            );
        }

        if (filters.status !== "all") {
            result = result.filter((a) => a.status === filters.status);
        }

        switch (filters.sort) {
            case "recent":
                result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                break;
            case "score":
                result.sort((a, b) => b.score - a.score);
                break;
            case "company":
                result.sort((a, b) => a.company.localeCompare(b.company));
                break;
        }

        return result;
    }, [applications, filters]);

    useEffect(() => {
        void fetchApplications();
    }, [fetchApplications]);

    return {
        applications: filteredApplications,
        loading,
        error,
        stats,
        filters,
        setSearch,
        setStatusFilter,
        setSort,
        updateStatus: handleUpdateStatus,
        updateNotes: handleUpdateNotes,
        deleteApplication: handleDelete,
        refresh: fetchApplications,
    };
}