import { create } from "zustand";

import type { Job, JobDigestFilters } from "../types/job";

interface JobDigestState {
    jobs: Job[];

    loading: boolean;

    filters: JobDigestFilters;

    setJobs: (jobs: Job[]) => void;

    setLoading: (loading: boolean) => void;

    setSearch: (search: string) => void;

    setSort: (sort: JobDigestFilters["sort"]) => void;

    clear: () => void;
}

const initialFilters: JobDigestFilters = {
    search: "",
    sort: "match",
};

export const useJobDigestStore = create<JobDigestState>((set) => ({
    jobs: [],

    loading: false,

    filters: initialFilters,

    setJobs: (jobs) => set({ jobs }),

    setLoading: (loading) => set({ loading }),

    setSearch: (search) =>
        set((state) => ({
            filters: {
                ...state.filters,
                search,
            },
        })),

    setSort: (sort) =>
        set((state) => ({
            filters: {
                ...state.filters,
                sort,
            },
        })),

    clear: () =>
        set({
            jobs: [],
            loading: false,
            filters: initialFilters,
        }),
}));