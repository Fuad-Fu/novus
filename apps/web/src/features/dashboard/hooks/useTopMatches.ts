import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface TopMatchJob {
    id: string;
    title: string;
    company_name: string | null;
    location: string | null;
    match_score: number;
    missing_skills: string[] | null;
}

export function useTopMatches(limit = 5) {
    const [jobs, setJobs] = useState<TopMatchJob[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchTopMatches() {
            const { data, error } = await supabase
                .from("job_digest")
                .select("id, title, company_name, location, match_score, missing_skills")
                .gte("match_score", 80)
                .in("status", ["pending", "reviewed"])
                .order("match_score", { ascending: false })
                .limit(limit);

            if (!error && data) {
                setJobs(data);
            }
            setIsLoading(false);
        }

        fetchTopMatches();
    }, [limit]);

    return { jobs, isLoading };
}