import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { jobDigestService } from "../services/jobDigest.service";

export type AnalysisStatus = "idle" | "processing" | "completed" | "failed" | "rate_limited";

export interface RateLimitContext {
    message: string;
    isProUpsell: boolean;
    isPro: boolean;
}

export function useAnalysisStatus() {
    const [status, setStatus] = useState<AnalysisStatus>("idle");
    const [rateLimitInfo, setRateLimitInfo] = useState<RateLimitContext | null>(null);

    const startDigest = useCallback(async (isMounted: () => boolean) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!isMounted()) return;

            if (!user) {
                setStatus("failed");
                return;
            }

            // 1. Check eligibility before altering state
            const { shouldRun, activeMatchesCount, isPro, cooldown } =
                await jobDigestService.checkEligibility(user.id);

            if (!isMounted()) return;

            if (!shouldRun) {
                setStatus("idle");
                return;
            }

            // 2. Set processing state after eligibility check
            setStatus("processing");
            const result = await jobDigestService.triggerDigest();

            if (!isMounted()) return;

            if ("rateLimited" in result) {
                setStatus("rate_limited");

                if (activeMatchesCount === 0 && !isPro) {
                    setRateLimitInfo({
                        message: "Digest limit reached. Subscribe to Pro plan to get active job matches quickly!",
                        isProUpsell: true,
                        isPro: false,
                    });
                } else if (activeMatchesCount === 0 && isPro) {
                    setRateLimitInfo({
                        message: `Pro digest limit reached. Please wait ${cooldown.formatted || "a short while"} before requesting your next match batch.`,
                        isProUpsell: false,
                        isPro: true,
                    });
                } else {
                    setRateLimitInfo({
                        message: result.message || `Next digest available in ${cooldown.formatted}.`,
                        isProUpsell: false,
                        isPro,
                    });
                }
                return;
            }

            // 3. Listen for completion
            const cleanup = jobDigestService.listenForCompletion(
                user.id,
                result.startedAt,
                () => {
                    if (isMounted()) setStatus("completed");
                },
                (err) => {
                    console.error("Digest subscription error:", err);
                    if (isMounted()) setStatus("failed");
                }
            );

            return cleanup;
        } catch (err) {
            console.error("Failed to start job digest:", err);
            if (isMounted()) setStatus("failed");
        }
    }, []);

    useEffect(() => {
        let isMounted = true;
        let cleanupFn: (() => void) | undefined;

        const init = async () => {
            const cleanup = await startDigest(() => isMounted);
            if (isMounted && cleanup) {
                cleanupFn = cleanup;
            }
        };

        void init();

        return () => {
            isMounted = false;
            if (cleanupFn) cleanupFn();
        };
    }, [startDigest]);

    const retry = useCallback(() => {
        setRateLimitInfo(null);
        void startDigest(() => true);
    }, [startDigest]);

    return { status, rateLimitInfo, retry };
}