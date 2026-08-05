import { useEffect } from "react";
import { useNavigate } from "react-router";

import { useProfile } from "@/features/auth/hooks/useProfile";
import { PageHeader } from "../components";
import { useAnalysisStatus } from "../hooks/useAnalysisStatus";

import {
    AIInsights,
    ApplicationPipeline,
    MatchingStatus,
    SkillsToFocus,
    StatsGrid,
    TopMatches,
} from "../components/widgets";

export default function DashboardPage() {
    const { status, retry } = useAnalysisStatus();
    const navigate = useNavigate();
    const { profile, loading } = useProfile();

    useEffect(() => {
        if (!loading && profile && !profile.onboarding_completed) {
            navigate("/onboarding", { replace: true });
        }
    }, [profile, loading, navigate]);

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <PageHeader />

            <MatchingStatus status={status} onRetry={retry} />

            <StatsGrid />

            <div className="grid gap-8 xl:grid-cols-3">
                <div className="space-y-8 xl:col-span-2">
                    <TopMatches />
                    <ApplicationPipeline />
                </div>

                <div className="space-y-8">
                    <AIInsights />
                    <SkillsToFocus />
                </div>
            </div>
        </div>
    );
}