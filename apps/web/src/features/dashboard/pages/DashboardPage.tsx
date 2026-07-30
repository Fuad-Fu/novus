import {
    PageHeader,
} from "../components";

import { StatsGrid, QuickActions, ProfileCompletion, RecentActivity } from "../components/widgets";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/features/auth/hooks/useProfile";
import { useNavigate } from "react-router";
import { useEffect } from "react";

export default function DashboardPage() {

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
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#14161b] border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <PageHeader
                title="Dashboard"
                description="Welcome back! Here's your job search overview."
                actions={
                    <Button>
                        New Resume
                    </Button>
                }
            />

            <StatsGrid />

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-8 lg:col-span-2">
                    <QuickActions />

                    <RecentActivity />
                </div>

                <ProfileCompletion />
            </div>
        </div>
    );
}