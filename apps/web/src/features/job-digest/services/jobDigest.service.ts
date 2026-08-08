import { supabase } from "@/lib/supabase";
import type { Job } from "../types";

interface RawJobDigest {
    id: string;
    title: string;
    company_name: string;
    company_logo: string | null;
    location: string;
    employment_type: string;
    posted_at: string;
    match_score: number;
    job_link: string;
    key_requirements: string[];
    summary: string;
    missing_skills: string[];
    status: "pending" | "applied" | "dismissed" | "reviewed";
}

export const jobDigestService = {
    async getJobs(): Promise<Job[]> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from("job_digest")
            .select(`
                id,
                title,
                location,
                employment_type,
                posted_at,
                match_score,
                job_link,
                summary,
                missing_skills,
                key_requirements,
                status,
                company_name,
                company_logo
            `)
            .eq("user_id", user.id)
            .in("status", ["pending", "reviewed"])
            .order("match_score", { ascending: false });

        if (error) throw error;

        return (data ?? []).map((job: RawJobDigest): Job => ({
            id: job.id,
            title: job.title,
            companyName: job.company_name ?? "Unknown Company",
            companyLogo: job.company_logo ?? null,
            location: job.location ?? "Remote",
            employmentType: job.employment_type ?? "Full-time",
            postedAt: job.posted_at ?? new Date().toISOString(),
            matchScore: job.match_score ?? 0,
            summary: job.summary ?? "",
            jobLink: job.job_link ?? "#",
            keyRequirements: job.key_requirements ?? [],
            missingSkills: job.missing_skills ?? [],
            status: job.status ?? "pending",
        }));
    },

    async applyJob(id: string) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("User not authenticated");

        const { error } = await supabase
            .from("job_digest")
            .update({ status: "applied" })
            .eq("id", id)
            .eq("user_id", user.id);
        
        if (error) throw error;
    },

    async reviewJob(id: string) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("User not authenticated");

        const { error } = await supabase
            .from("job_digest")
            .update({ status: "reviewed" })
            .eq("id", id)
            .eq("user_id", user.id);

        if (error) throw error;
    },

    async dismissJob(id: string) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("User not authenticated");

        const { error } = await supabase
            .from("job_digest")
            .update({ status: "dismissed" })
            .eq("id", id)
            .eq("user_id", user.id);

        if (error) throw error;
    },
};