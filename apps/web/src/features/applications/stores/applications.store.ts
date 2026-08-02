// features/applications/stores/applications.store.ts

import { create } from "zustand";
import type {
    Application,
    ApplicationFilters,
    ApplicationStats,
    ApplicationStatus,
    ApplicationSort,
} from "../types/application";

interface ApplicationsState {
    applications: Application[];
    loading: boolean;
    error: string | null;
    filters: ApplicationFilters;
    stats: ApplicationStats;

    setApplications: (applications: Application[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setSearch: (search: string) => void;
    setStatusFilter: (status: ApplicationFilters["status"]) => void;
    setSort: (sort: ApplicationSort) => void;

    updateStatus: (id: string, status: ApplicationStatus) => void;
    updateNotes: (id: string, notes: string) => void;
    deleteApplication: (id: string) => void;

    clear: () => void;
}

function calculateStats(applications: Application[]): ApplicationStats {
    return {
        total: applications.length,
        interviewing: applications.filter((a) => a.status === "interviewing").length,
        offers: applications.filter((a) => a.status === "offer").length,
        rejected: applications.filter((a) => a.status === "rejected").length,
    };
}

const initialFilters: ApplicationFilters = {
    search: "",
    status: "all",
    sort: "recent",
};

const initialStats: ApplicationStats = {
    total: 0,
    interviewing: 0,
    offers: 0,
    rejected: 0,
};

export const useApplicationsStore = create<ApplicationsState>((set) => ({
    applications: [],
    loading: false,
    error: null,
    filters: initialFilters,
    stats: initialStats,

    setApplications: (applications) =>
        set({
            applications,
            error: null,
            stats: calculateStats(applications),
        }),

    setLoading: (loading) => set({ loading }),

    setError: (error) => set({ error }),

    setSearch: (search) =>
        set((state) => ({
            filters: { ...state.filters, search },
            error: null,
        })),

    setStatusFilter: (status) =>
        set((state) => ({
            filters: { ...state.filters, status },
            error: null,
        })),

    setSort: (sort) =>
        set((state) => ({
            filters: { ...state.filters, sort },
            error: null,
        })),

    updateStatus: (id, status) =>
        set((state) => {
            const updated = state.applications.map((app) =>
                app.id === id
                    ? {
                        ...app,
                        status,
                        date: `Updated ${new Date().toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                        })}`,
                        updatedAt: new Date().toISOString(),
                    }
                    : app
            );
            return {
                applications: updated,
                stats: calculateStats(updated),
                error: null,
            };
        }),

    updateNotes: (id, notes) =>
        set((state) => ({
            applications: state.applications.map((app) =>
                app.id === id ? { ...app, notes, updatedAt: new Date().toISOString() } : app
            ),
            error: null,
        })),

    deleteApplication: (id) =>
        set((state) => {
            const filtered = state.applications.filter((app) => app.id !== id);
            return {
                applications: filtered,
                stats: calculateStats(filtered),
                error: null,
            };
        }),

    clear: () =>
        set({
            applications: [],
            loading: false,
            error: null,
            filters: initialFilters,
            stats: initialStats,
        }),
}));