import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface PipelineCounts {
    applied: number;
    interviewing: number;
    offer: number;
    rejected: number;
    total: number;
}

export function useApplicationPipeline() {
    const [counts, setCounts] = useState<PipelineCounts>({
        applied: 0,
        interviewing: 0,
        offer: 0,
        rejected: 0,
        total: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchPipeline = async () => {
            const { data, error } = await supabase
                .from("applications")
                .select("status");

            if (!isMounted) return;

            if (!error && data) {
                const stats = {
                    applied: 0,
                    interviewing: 0,
                    offer: 0,
                    rejected: 0,
                    total: data.length,
                };

                data.forEach((item) => {
                    if (item.status in stats) {
                        stats[item.status as keyof Omit<PipelineCounts, "total">]++;
                    }
                });

                setCounts(stats);
            }
            setIsLoading(false);
        };

        void fetchPipeline();

        const channel = supabase
            .channel("applications_pipeline_changes")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "applications" },
                () => {
                    void fetchPipeline();
                }
            )
            .subscribe();

        return () => {
            isMounted = false;
            supabase.removeChannel(channel);
        };
    }, []);

    return { counts, isLoading };
}