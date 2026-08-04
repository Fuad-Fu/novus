import { supabase } from "@/lib/supabase";

import type { Job } from "../types";
import type { JobData } from "@/types/api";

// Helper to convert raw job data to Job type
const mapJobData = (job: JobData): Job => ({
    id: job.id,
    title: job.title || "Unknown Position",
    companyName: job.company || "Unknown Company",
    companyLogo: null,
    location: job.location || "",
    employmentType: "Full-time",
    experienceLevel: "",
    postedAt: job.posted_at || "",
    matchScore: job.match_score || 0,
    summary: job.description ? job.description.slice(0, 200) : "",
    missingSkills: job.missing_skills || ["GraphQL", "Jest", "CI/CD"],
    status: "pending",
});

export const jobDigestService = {
    // ============================================================
    // Use raw jobs table (direct from Supabase)
    // ============================================================
    async getJobs(): Promise<Job[]> {
        const { data, error } = await supabase
            .from("raw_jobs")
            .select("*")
            .eq("ai_processed", true)
            .order("scraped_at", { ascending: false });

        if (error) {
            console.error("Error fetching jobs:", error);
            throw error;
        }

        return (data ?? []).map((job: JobData) => mapJobData(job));
    },

    // ============================================================
    // Use backend API (recommended!)
    // ============================================================
    async getJobsFromAPI(): Promise<Job[]> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        try {
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;

            const response = await fetch(`${API_URL}/api/v1/jobs/digest?limit=20`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json() as { jobs: JobData[] };
            
            return result.jobs.map((job: JobData) => mapJobData(job));
        } catch (error) {
            console.error("Error fetching jobs from API:", error);
            return this.getJobs();
        }
    },

    async approveJob(id: string): Promise<void> {
        const { error } = await supabase
            .from("raw_jobs")
            .update({ ai_processed: true })
            .eq("id", id);

        if (error) throw error;
    },

    async dismissJob(id: string): Promise<void> {
        console.log(`Dismissed job ${id}`);
    },
};