import {
    CheckCircle2,
    Circle,
    ArrowRight,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { useProfileStore } from "@/features/auth/stores/profile.store";

export function ProfileCompletion() {
    const profile = useProfileStore((state) => state.profile);

    const sections = [
        {
            title: "Personal Information",
            completed: !!profile?.full_name,
        },
        {
            title: "Career Preferences",
            completed:
                !!profile?.job_titles?.length &&
                !!profile?.experience_level,
        },
        {
            title: "Resume Uploaded",
            completed: !!profile?.resume_url,
        },
        {
            title: "Skills",
            completed: false,
        },
        {
            title: "Portfolio",
            completed: false,
        },
    ];

    const completed = sections.filter(
        (section) => section.completed
    ).length;

    const percentage = Math.round(
        (completed / sections.length) * 100
    );

    return (
        <Card className="rounded-2xl p-6">
            <div className="space-y-6">
                <div>
                    <h2 className="font-semibold">
                        Profile Completion
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Complete your profile to unlock the best recommendations.
                    </p>
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Progress
                        </span>

                        <span className="font-semibold">
                            {percentage}%
                        </span>
                    </div>

                    <div className="h-2 rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{
                                width: `${percentage}%`,
                            }}
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    {sections.map((section) => (
                        <div
                            key={section.title}
                            className="flex items-center gap-3"
                        >
                            {section.completed ? (
                                <CheckCircle2 className="size-5 text-primary" />
                            ) : (
                                <Circle className="size-5 text-muted-foreground" />
                            )}

                            <span className="text-sm">
                                {section.title}
                            </span>
                        </div>
                    ))}
                </div>

                <Button
                    className="w-full"
                    variant="outline"
                >
                    Complete Profile

                    <ArrowRight className="ml-2 size-4" />
                </Button>
            </div>
        </Card>
    );
}