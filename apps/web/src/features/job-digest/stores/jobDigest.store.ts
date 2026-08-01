import { create } from "zustand";

import { jobDigestService } from "../services/jobDigest.service";
import type { Job, JobDigestFilters, JobSort } from "../types";

interface JobDigestState {
    jobs: Job[];
    loading: boolean;

    filters: JobDigestFilters;

    fetchJobs: () => Promise<void>;
    refresh: () => Promise<void>;

    setSearch: (search: string) => void;
    setSort: (sort: JobSort) => void;

    approveJob: (id: string) => Promise<void>;
    dismissJob: (id: string) => Promise<void>;
}

export const useJobDigestStore = create<JobDigestState>((set, get) => ({
    jobs: [],
    loading: false,

    filters: {
        search: "",
        sort: "match",
    },

    fetchJobs: async () => {
        set({ loading: true });

        try {
            const jobs = await jobDigestService.getJobs();

            set({
                jobs,
                loading: false,
            });
        } catch (error) {
            console.error("Failed to fetch jobs:", error);

            set({
                loading: false,
            });
        }
    },

    refresh: async () => {
        await get().fetchJobs();
    },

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

    approveJob: async (id) => {
        await jobDigestService.approveJob(id);

        set((state) => ({
            jobs: state.jobs.filter((job) => job.id !== id),
        }));
    },

    dismissJob: async (id) => {
        await jobDigestService.dismissJob(id);

        set((state) => ({
            jobs: state.jobs.filter((job) => job.id !== id),
        }));
    },
}));