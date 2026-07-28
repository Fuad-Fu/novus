import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useProfileStore } from "@/features/auth/stores/profile.store";


export default function DashboardPage() {
    const { signOut } = useAuth();
    const navigate = useNavigate();
    const profile = useProfileStore((state) => state.profile);

    const handleSignout = async () => {
        await signOut();
        toast.success("Signed out successfully.");
        navigate("/");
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