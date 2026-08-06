import { useState , useEffect} from "react";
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
    const { status, rateLimitInfo, retry } = useAnalysisStatus();
    const navigate = useNavigate();
    const { profile, loading } = useProfile();
    const isFailed = status === "failed";
    // Key state used to force remount & refetch on all widgets
    const [refreshKey, setRefreshKey] = useState(0);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        setRefreshKey((prev) => prev + 1);
        retry(); // Re-check matching eligibility & run status
        
        // Brief visual feedback timeout
        setTimeout(() => setIsRefreshing(false), 500);
    };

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
            <PageHeader onRefresh={handleRefresh} isRefreshing={isRefreshing} />

            {!isFailed &&
                <MatchingStatus
                    status={status}
                    rateLimitInfo={rateLimitInfo}
                    onRetry={retry}
                />
            }

            {/* Changing refreshKey forces React to unmount and remount all child widgets, re-running their data fetching hooks */}
            <div key={`widgets-${refreshKey}`} className="grid gap-8 xl:grid-cols-3">
                <div className="space-y-8 xl:col-span-2">
                    <StatsGrid />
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