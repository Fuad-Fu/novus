import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useProfileStore } from "@/features/auth";

export function PlanSection() {

    const profile = useProfileStore((state) => state.profile);

    const handleUpgrade = () => {
        toast.success("Coming Soon")
    }

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm transition-colors">
            <span className="text-sm font-semibold block mb-3.5">Plan &amp; billing</span>

            <div className="flex justify-between gap-3 py-2 text-sm border-b">
                <span className="text-muted-foreground">Current plan</span>
                <span className="font-semibold">{profile?.is_pro_user ? "Pro plan" :"Free plan"}</span>
            </div>


            {profile?.is_pro_user && <Progress value={50} className="mt-3.5 mb-4 h-1.5" />}

            {!profile?.is_pro_user &&
                <Button
                    className="w-full"
                    onClick={handleUpgrade}
                >
                    Upgrade to Premium
                </Button>
            }
        </div>
    );
}