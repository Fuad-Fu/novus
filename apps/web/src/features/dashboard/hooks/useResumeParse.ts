// features/dashboard/hooks/useResumeParse.ts
import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";

import { useProfile } from "@/features/auth/hooks/useProfile";
import { triggerResumeParse } from "../services/resumeParse.service";

export type ParseStatus = "processing" | "completed" | "failed";

export function useResumeParse() {
    const { profile, loading: profileLoading, updateProfile } = useProfile();
    const hasTriggered = useRef(false);

    const mutation = useMutation({
        mutationFn: async () => {
            if (!profile?.id || !profile?.resume_url) {
                throw new Error("Missing profile data");
            }
            return triggerResumeParse({
                user_id: profile.id,
                url: profile.resume_url,
            });
        },
        onSuccess: () => {
            updateProfile({ resume_parsed: true });

        },
    });

    // Auto-trigger once when profile loads
    useEffect(() => {
        if (hasTriggered.current) return;
        if (profileLoading || !profile || profile.resume_parsed || !profile.resume_url) return;
        if (mutation.isPending) return;

        hasTriggered.current = true;
        mutation.mutate();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [profile, profileLoading]);

    const retry = () => {
        mutation.reset();
        hasTriggered.current = false;
        mutation.mutate();
    };

    if (profileLoading || !profile) {
        return { status: "processing" as ParseStatus };
    }

    if (profile.resume_parsed) {
        return { status: "completed" as ParseStatus };
    }

    if (mutation.isError) {
        return {
            status: "failed" as ParseStatus,
            retry,
            error: (mutation.error as Error)?.message,
        };
    }

    return { status: "processing" as ParseStatus };
}