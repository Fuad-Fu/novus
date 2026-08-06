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

    applyJob: (job: Job) => Promise<void>;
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
            set({ jobs, loading: false });
        } catch (error) {
            console.error("Failed to fetch job digest:", error);
            set({ loading: false });
        }
    },

    refresh: async () => {
        await get().fetchJobs();
    },

    setSearch: (search) =>
        set((state) => ({
            filters: { ...state.filters, search },
        })),

    setSort: (sort) =>
        set((state) => ({
            filters: { ...state.filters, sort },
        })),

    applyJob: async (job) => {

        if (job.status == "pending") {
            if (job.jobLink && job.jobLink !== "#") {
                window.open(job.jobLink, "_blank", "noopener,noreferrer");
            }

            set((state) => ({
                jobs: state.jobs.map((j) =>
                    j.id === job.id ? { ...j, status: "reviewed" } : j
                ),
            }));
            

            try {
                await jobDigestService.reviewJob(job.id);
            } catch (error) {
                console.error("Failed to mark job as reviewed:", error);
                await get().fetchJobs();
            }

        } else {
            set((state) => ({
                jobs: state.jobs.filter((j) => j.id !== job.id),
            }));

            try {
                await jobDigestService.applyJob(job.id);
                
            } catch (error) {
                console.error("Failed to mark job as applied:", error);
                await get().fetchJobs();
            }
        }

    },

    dismissJob: async (id) => {
        set((state) => ({
            jobs: state.jobs.filter((job) => job.id !== id),
        }));

        try {
            await jobDigestService.dismissJob(id);
        } catch (error) {
            console.error("Failed to dismiss job:", error);
            await get().fetchJobs();
        }
    },
}));