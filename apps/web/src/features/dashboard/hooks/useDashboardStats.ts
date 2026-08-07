import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const POLLING_INTERVAL_MS = 5000;

export function useDashboardStats() {
    const [stats, setStats] = useState({
        activeMatches: 0,
        avgScore: 0,
        isLoading: true,
    });

    const fetchStats = useCallback(async (isMounted?: () => boolean) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (isMounted && !isMounted()) return;

            if (!user) {
                setStats((prev) => ({ ...prev, isLoading: false }));
                return;
            }

            const { data, error } = await supabase
                .from("job_digest")
                .select("match_score")
                .eq("user_id", user.id)
                .in("status", ["pending", "reviewed"]);

            if (isMounted && !isMounted()) return;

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
        } catch {
            if (!isMounted || isMounted()) {
                setStats((prev) => ({ ...prev, isLoading: false }));
            }
        }
    }, []);

    useEffect(() => {
        let isMounted = true;
        const checkMounted = () => isMounted;

        // 1. Initial Fetch scheduled off the synchronous execution stack
        const initTimer = setTimeout(() => {
            if (isMounted) {
                void fetchStats(checkMounted);
            }
        }, 0);

        // 2. Sync immediately when tab regains focus
        const handleFocusOrVisibility = () => {
            if (document.visibilityState === "visible") {
                void fetchStats(checkMounted);
            }
        };

        window.addEventListener("focus", handleFocusOrVisibility);
        document.addEventListener("visibilitychange", handleFocusOrVisibility);

        // 3. Smart polling interval (only runs when tab is active)
        const intervalId = setInterval(() => {
            if (document.visibilityState === "visible") {
                void fetchStats(checkMounted);
            }
        }, POLLING_INTERVAL_MS);

        // 4. Supabase Realtime channel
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
                    void fetchStats(checkMounted);
                }
            )
            .subscribe();

        return () => {
            isMounted = false;
            clearTimeout(initTimer);
            clearInterval(intervalId);
            window.removeEventListener("focus", handleFocusOrVisibility);
            document.removeEventListener("visibilitychange", handleFocusOrVisibility);
            void supabase.removeChannel(channel);
        };
    }, [fetchStats]);

    return { ...stats, refetch: () => fetchStats() };
}