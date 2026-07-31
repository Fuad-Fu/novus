import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

interface WelcomeStepProps {
    onStart: () => void;
}

export function WelcomeStep({
    onStart,
}: WelcomeStepProps) {
    return (
        <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Sparkles className="size-8 text-primary" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
                Welcome to Novus
            </h1>

            <p className="mt-3 max-w-lg text-muted-foreground leading-7">
                Let's personalize your experience so Novus can recommend better
                jobs, tailor your resumes, and help you land interviews faster.
            </p>

            <Button
                size="lg"
                className="mt-8"
                onClick={onStart}
            >
                Get Started

                <ArrowRight className="ml-2 size-4" />
            </Button>
        </div>
    );
}