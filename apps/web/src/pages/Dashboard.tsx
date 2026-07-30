import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks";
import { useProfile } from "@/features/auth/hooks/useProfile";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function DashboardPage() {
    const { signOut } = useAuth();
    const navigate = useNavigate();
    const { profile, loading } = useProfile();

    useEffect(() => {
        if (!loading && profile && !profile.onboarding_completed) {
            navigate("/onboarding", { replace: true });
        }
    }, [profile, loading, navigate]);

    const handleSignout = async () => {
        await signOut();
        toast.success("Signed out successfully.");
        navigate("/");
    };

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#14161b] border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Welcome back, {profile?.full_name ?? "User"} 👋
                </h1>
                <p className="text-muted-foreground">
                    {profile?.email}
                </p>
            </div>

            <pre className="rounded-lg bg-muted p-4 overflow-auto text-sm">
                {JSON.stringify(profile, null, 2)}
            </pre>

            <Button
                variant="outline"
                onClick={handleSignout}
            >
                Logout
            </Button>
        </div>
    );
}