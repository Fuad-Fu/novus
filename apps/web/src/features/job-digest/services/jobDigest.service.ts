import { supabase } from "@/lib/supabase";

import type { Job } from "../types";

interface RawJobDigest {
    id: string;
    title: string;
    company_name: string | null;
    company_logo: string | null;
    location: string | null;
    employment_type: string | null;
    experience_level: string | null;
    posted_at: string | null;
    match_score: number;
    summary: string | null;
    missing_skills: string[] | null;
    status:  "pending" | "approved" | "dismissed";
}

export const jobDigestService = {
    async getJobs(): Promise<Job[]> {
        const { data, error } = await supabase
            .from("job_digest")
            .select(`
        id,
        title,
        location,
        employment_type,
        experience_level,
        posted_at,
        match_score,
        summary,
        missing_skills,
        status,
        company_name,
        company_logo
    `)
            .eq("status", "pending")
            .order("match_score", { ascending: false });

        if (error) {
            throw error;
        }

        return (data ?? []).map((job: RawJobDigest): Job => ({
            id: job.id,
            title: job.title,
            companyName: job.company_name ?? "Unknown Company",
            companyLogo: job.company_logo ?? null,
            location: job.location ?? "",
            employmentType: job.employment_type ?? "",
            experienceLevel: job.experience_level ?? "",
            postedAt: job.posted_at ?? "",
            matchScore: job.match_score ?? 0,
            summary: job.summary ?? "",
            missingSkills: job.missing_skills ?? [],
            status: job.status ?? "pending",
        }));
    },

    async approveJob(id: string) {
        const { error } = await supabase
            .from("job_matches")
            .update({
                status: "approved",
            })
            .eq("id", id);

        if (error) throw error;
    },

    async dismissJob(id: string) {
        const { error } = await supabase
            .from("job_matches")
            .update({
                status: "dismissed",
            })
            .eq("id", id);

        if (error) throw error;
    },
};