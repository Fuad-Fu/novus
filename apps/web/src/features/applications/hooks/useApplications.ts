import { create } from "zustand";
import { useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import type { Application, ApplicationStatus, ApplicationSort, ApplicationStats } from "../types/application";

interface ApplicationsState {
    applications: Application[];
    loading: boolean;
    search: string;
    statusFilter: ApplicationStatus | "all";
    sort: ApplicationSort;
    setSearch: (search: string) => void;
    setStatusFilter: (status: ApplicationStatus | "all") => void;
    setSort: (sort: ApplicationSort) => void;
    fetchApplications: () => Promise<void>;
    updateStatus: (id: string, status: ApplicationStatus) => Promise<void>;
    updateNotes: (id: string, notes: string) => Promise<void>;
    deleteApplication: (id: string) => Promise<void>;
}

export const useApplicationsStore = create<ApplicationsState>((set) => ({
    applications: [],
    loading: true,
    search: "",
    statusFilter: "all",
    sort: "recent",

    setSearch: (search) => set({ search }),
    setStatusFilter: (statusFilter) => set({ statusFilter }),
    setSort: (sort) => set({ sort }),

    fetchApplications: async () => {
        set({ loading: true });
        const { data, error } = await supabase
            .from("applications")
            .select("*")
            .order("created_at", { ascending: false });

        if (!error && data) {
            const mapped: Application[] = data.map((item) => ({
                id: item.id,
                jobId: item.job_id,
                title: item.title,
                company: item.company,
                location: item.location || "Remote",
                status: item.status,
                score: item.match_score,
                notes: item.notes || "",
                createdAt: item.created_at,
                updatedAt: item.updated_at,
            }));
            set({ applications: mapped });
        }
        set({ loading: false });
    },

    updateStatus: async (id, status) => {
        // Optimistic local state update
        set((state) => ({
            applications: state.applications.map((a) =>
                a.id === id ? { ...a, status, updatedAt: new Date().toISOString() } : a
            ),
        }));
        await supabase
            .from("applications")
            .update({ status, updated_at: new Date().toISOString() })
            .eq("id", id);
    },

    updateNotes: async (id, notes) => {
        // Optimistic local state update
        set((state) => ({
            applications: state.applications.map((a) =>
                a.id === id ? { ...a, notes, updatedAt: new Date().toISOString() } : a
            ),
        }));
        await supabase
            .from("applications")
            .update({ notes, updated_at: new Date().toISOString() })
            .eq("id", id);
    },

    deleteApplication: async (id) => {
        set((state) => ({
            applications: state.applications.filter((a) => a.id !== id),
        }));
        await supabase.from("applications").delete().eq("id", id);
    },
}));

export function useApplications() {
    const store = useApplicationsStore();

    useEffect(() => {
        void store.fetchApplications();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const filteredApplications = useMemo(() => {
        let result = [...store.applications];

        if (store.search) {
            const q = store.search.toLowerCase();
            result = result.filter(
                (a) =>
                    a.title.toLowerCase().includes(q) ||
                    a.company.toLowerCase().includes(q) ||
                    a.location.toLowerCase().includes(q)
            );
        }

        if (store.statusFilter !== "all") {
            result = result.filter((a) => a.status === store.statusFilter);
        }

        switch (store.sort) {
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
    }, [store.applications, store.search, store.statusFilter, store.sort]);

    const stats: ApplicationStats = useMemo(() => {
        return {
            total: store.applications.length,
            interviewing: store.applications.filter((a) => a.status === "interviewing").length,
            offers: store.applications.filter((a) => a.status === "offer").length,
            rejected: store.applications.filter((a) => a.status === "rejected").length,
        };
    }, [store.applications]);

    return {
        ...store,
        applications: filteredApplications,
        stats,
    };
}