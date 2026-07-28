import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function DashboardPage() {
    const { signOut } = useAuth();
    const navigate = useNavigate();

    const handleSignout = async ()=> {
        await signOut();
        toast.success("Signed out successfully.");
        navigate("/");
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>

            <Button
                className="mt-6"
                variant="outline"
                onClick={handleSignout}
            >
                Logout
            </Button>
        </div>
    );
}