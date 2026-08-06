// features/dashboard/hooks/useResumeParse.ts
import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";

import { useProfile } from "@/features/auth/hooks/useProfile";
import { triggerResumeParse } from "../services/resumeParse.service";

export type ParseStatus = "processing" | "completed" | "failed";

export function useResumeParse() {
    const { profile, loading: profileLoading, updateProfile } = useProfile();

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

    const isParsed = profile?.resume_parsed;
    const resumeUrl = profile?.resume_url;

    // Trigger parsing when profile is unparsed and mutation is ready
    useEffect(() => {
        if (profileLoading || !profile) return;

        // If parsed, reset mutation state so it is clean for any future resume updates
        if (isParsed) {
            if (mutation.isSuccess) {
                mutation.reset();
            }
            return;
        }

        // If unparsed and has a valid resume URL:
        if (resumeUrl) {
            if (mutation.isIdle) {
                mutation.mutate();
            } else if (mutation.isSuccess) {
                // If mutation was success from a previous run, reset to trigger a new parse
                mutation.reset();
            }
        }
    }, [profile, profileLoading, isParsed, resumeUrl, mutation]);

    const retry = () => {
        mutation.reset();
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