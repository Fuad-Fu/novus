// features/dashboard/components/layouts/DashboardLayout.tsx
import { Outlet } from "react-router";

import { useResumeParse } from "@/features/dashboard/hooks/useResumeParse";
import { AnalysisStatus } from "@/features/dashboard/components/widgets";
import { useProfileStore } from "@/features/auth";
import { Header, Sidebar } from "@/features/dashboard/components";
import { useNavigate } from "react-router";
export default function DashboardLayout() {
    const { status, retry } = useResumeParse();
    const isReady = status === "completed";
    const { profile } = useProfileStore();
    const navigate = useNavigate();
    
    if (!profile?.onboarding_completed){
        navigate("/onboarding")
        return
    }
    // Full-screen analysis state
    if (!isReady) {
        return (
            <div className="flex h-screen w-screen items-center justify-center bg-background p-6">
                <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
                    <AnalysisStatus status={status} onRetry={retry} />
                </div>
            </div>
        );
    }

    // Normal dashboard shell
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}