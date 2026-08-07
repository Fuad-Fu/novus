import { supabase } from "@/lib/supabase";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export interface DigestStartResult {
    startedAt: string;
}

export interface DigestRateLimitedResult {
    rateLimited: true;
    message: string;
}

export function getDigestCooldown(lastDigestAt: string | null, isPro: boolean) {
    // 1. Config (must match backend: 3h for Pro, 6h for Free)
    const COOLDOWN_HOURS = isPro ? 3 : 6;
    const COOLDOWN_MS = COOLDOWN_HOURS * 60 * 60 * 1000;

    // 2. If never digested, allow immediately
    if (!lastDigestAt) {
        return { allowed: true, minutesLeft: 0, formatted: "" };
    }

    // 3. Parse Supabase timestamptz
    const last = new Date(lastDigestAt).getTime();
    const now = Date.now();
    const nextAllowed = last + COOLDOWN_MS;
    const diff = nextAllowed - now;

    // 4. If cooldown expired, allow
    if (diff <= 0) {
        return { allowed: true, minutesLeft: 0, formatted: "" };
    }

    // 5. Calculate remaining time
    const totalMinutes = Math.ceil(diff / (1000 * 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return {
        allowed: false,
        minutesLeft: totalMinutes,
        formatted: hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`,
    };
}

export const jobDigestService = {
    async checkEligibility(userId: string) {
        const { data: profile } = await supabase
            .from("profiles")
            .select("last_digest_at, is_pro_user")
            .eq("id", userId)
            .maybeSingle();

        // Count ACTIVE job matches instead of all historical matches
        const { count } = await supabase
            .from("job_digest")
            .select("id", { count: "exact", head: true })
            .eq("user_id", userId)
            .in("status", ["pending", "reviewed"]);

        const isPro = Boolean(profile?.is_pro_user);
        const activeMatchesCount = count ?? 0;
        const cooldown = getDigestCooldown(profile?.last_digest_at ?? null, isPro);

        const shouldRun = activeMatchesCount === 0 || cooldown.allowed;

        return {
            shouldRun,
            activeMatchesCount,
            isPro,
            cooldown,
        };
    },

    async triggerDigest(): Promise<DigestStartResult | DigestRateLimitedResult> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("User not authenticated");

        const response = await fetch(`${API_BASE_URL}/digest-jobs`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: user.id }),
        });

        if (response.status === 429 || response.status === 402) {
            const errData = await response.json().catch(() => ({}));
            return {
                rateLimited: true,
                message: errData.detail || "Rate limit reached.",
            };
        }

        if (!response.ok) {
            throw new Error(`Server returned status code ${response.status}`);
        }

        const data = await response.json();
        return {
            startedAt: data.started_at || new Date().toISOString(),
        };
    },

    listenForCompletion(
        userId: string,
        startedAt: string,
        onComplete: () => void,
        onError: (err: Error) => void
    ) {
        const channel = supabase
            .channel(`job_digest:${userId}`)
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "job_digest",
                    filter: `user_id=eq.${userId}`,
                },
                () => {
                    onComplete();
                }
            )
            .subscribe();

        // Buffer timestamp by 10s to account for client/server clock drift
        const bufferedStartTime = new Date(
            new Date(startedAt).getTime() - 10000
        ).toISOString();

        const startTime = Date.now();
        const interval = setInterval(async () => {
            if (Date.now() - startTime > 90000) {
                clearInterval(interval);
                void supabase.removeChannel(channel);
                onError(new Error("Job matching timed out. Please try again."));
                return;
            }

            const { data, error } = await supabase
                .from("job_digest")
                .select("created_at")
                .eq("user_id", userId)
                .gte("created_at", bufferedStartTime)
                .limit(1);

            if (!error && data && data.length > 0) {
                clearInterval(interval);
                void supabase.removeChannel(channel);
                onComplete();
            }
        }, 3000);

        return () => {
            clearInterval(interval);
            void supabase.removeChannel(channel);
        };
    },
};