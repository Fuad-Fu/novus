import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function useDashboardStats() {
    const [stats, setStats] = useState({
        activeMatches: 0,
        avgScore: 0,
        isLoading: true,
    });

    const fetchStats = useCallback(async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            setStats((prev) => ({ ...prev, isLoading: false }));
            return;
        }

        const { data, error } = await supabase
            .from("job_digest")
            .select("match_score")
            .eq("user_id", user.id)
            .in("status", ["pending", "reviewed"]);

        if (error || !data) {
            setStats((prev) => ({ ...prev, isLoading: false }));
            return;
        }

        const activeMatches = data.length;
        const totalScore = data.reduce((acc, item) => acc + (item.match_score || 0), 0);
        const avgScore = activeMatches > 0 ? Math.round(totalScore / activeMatches) : 0;

        setStats({
            activeMatches,
            avgScore,
            isLoading: false,
        });
    }, []);

    useEffect(() => {
        let isMounted = true;

        const loadStats = async () => {
            if (isMounted) {
                await fetchStats();
            }
        };

        void loadStats();

        // Subscribe to real-time changes on the job_digest table
        const channel = supabase
            .channel("dashboard_stats_sync")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "job_digest",
                },
                () => {
                    void loadStats();
                }
            )
            .subscribe();

        return () => {
            isMounted = false;
            void supabase.removeChannel(channel);
        };
    }, [fetchStats]);

    return { ...stats, refetch: fetchStats };
}