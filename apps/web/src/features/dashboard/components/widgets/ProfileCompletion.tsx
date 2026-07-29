import { CheckCircle2, Circle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

import { useProfileStore } from "@/features/auth/stores/profile.store";

export function ProfileCompletion() {
    const profile = useProfileStore((state) => state.profile);

    const items = [
        {
            label: "Profile created",
            completed: true,
        },
        {
            label: "Full name added",
            completed: !!profile?.full_name,
        },
        {
            label: "Avatar uploaded",
            completed: !!profile?.avatar_url,
        },
        {
            label: "Onboarding completed",
            completed: !!profile?.onboarding_completed,
        },
    ];

    const completed = items.filter((item) => item.completed).length;

    const percentage = Math.round(
        (completed / items.length) * 100
    );

    return (
        <div className="rounded-xl border bg-card p-6">
            <div className="space-y-2">
                <h2 className="text-lg font-semibold">
                    Complete Your Profile
                </h2>

                <p className="text-sm text-muted-foreground">
                    Complete your profile to unlock the full Novus experience.
                </p>
            </div>

            <Progress
                value={percentage}
                className="mt-6"
            />

            <p className="mt-2 text-sm text-muted-foreground">
                {percentage}% completed
            </p>

            <div className="mt-6 space-y-3">
                {items.map((item) => (
                    <div
                        key={item.label}
                        className="flex items-center justify-between"
                    >
                        <span className="text-sm">
                            {item.label}
                        </span>

                        {item.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : (
                            <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                    </div>
                ))}
            </div>

            <Button className="mt-6 w-full">
                Complete Profile
            </Button>
        </div>
    );
}