import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export interface DigestJob {
    id: string;
    title: string;
    company: string;
    location: string;
    matchScore: number;
}

export function useApplyJob() {
    const [applyingId, setApplyingId] = useState<string | null>(null);

    const applyToJob = async (job: DigestJob) => {
        setApplyingId(job.id);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("User not authenticated");

            const { error } = await supabase.from("applications").insert({
                user_id: user.id,
                title: job.title,
                company: job.company,
                location: job.location,
                match_score: job.matchScore,
                status: "applied",
                notes: "Applied directly from Job Digest",
            });

            if (error) throw error;
            toast.success(`Applied to ${job.title} at ${job.company}!`);
            return true;
        } catch (err) {
            console.error("Error applying to job:", err);
            toast.error("Failed to submit application");
            return false;
        } finally {
            setApplyingId(null);
        }
    };

    return { applyToJob, applyingId };
}