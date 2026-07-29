import {
    PageHeader,
} from "../components";

import { StatsGrid, QuickActions, ProfileCompletion, RecentActivity } from "../components/widgets";
import { Button } from "@/components/ui/button";


export default function DashboardPage() {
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