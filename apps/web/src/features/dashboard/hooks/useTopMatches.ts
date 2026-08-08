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
        let isMounted = true;

        async function fetchTopMatches() {
            try {
                // 1. Fetch active authenticated user
                const { data: { user } } = await supabase.auth.getUser();

                if (!isMounted) return;

                if (!user) {
                    setJobs([]);
                    setIsLoading(false);
                    return;
                }

                // 2. Query filtered by user_id
                const { data, error } = await supabase
                    .from("job_digest")
                    .select("id, title, company_name, location, match_score, missing_skills")
                    .eq("user_id", user.id)
                    .gte("match_score", 80)
                    .in("status", ["pending", "reviewed"])
                    .order("match_score", { ascending: false })
                    .limit(limit);

                if (!isMounted) return;

                if (!error && data) {
                    setJobs(data);
                }
            } catch {
                if (isMounted) {
                    setJobs([]);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        void fetchTopMatches();

        return () => {
            isMounted = false;
        };
    }, [limit]);

    return { jobs, isLoading };
}