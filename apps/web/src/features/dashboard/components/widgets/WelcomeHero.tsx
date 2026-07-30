import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { useProfileStore } from "@/features/auth/stores/profile.store";

export function WelcomeHero() {
    const profile = useProfileStore((state) => state.profile);

    const firstName =
        profile?.full_name?.split(" ")[0] ?? "there";

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good morning"
            : hour < 18
                ? "Good afternoon"
                : "Good evening";

    return (
        <Card className="overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background">
            <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">
                {/* Left */}
                <div className="max-w-2xl">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1">
                        <Sparkles className="size-4 text-primary" />

                        <span className="text-sm font-medium">
                            Welcome back
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
                        {greeting},{" "}
                        <span className="text-primary">
                            {firstName}
                        </span>{" "}
                        👋
                    </h1>

                    <p className="mt-4 max-w-xl text-muted-foreground">
                        Continue building your career with AI-powered resumes,
                        smarter applications, and personalized coaching.
                    </p>
                </div>

                {/* Right */}
                <div className="space-y-4 lg:text-right">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Profile Completion
                        </p>

                        <p className="text-5xl font-bold tracking-tight">
                            82%
                        </p>
                    </div>

                    <Button size="lg">
                        Complete Profile

                        <ArrowRight className="ml-2 size-4" />
                    </Button>
                </div>
            </div>
        </Card>
    );
}