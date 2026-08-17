import {
    ArrowRight,
    Copy,
    Lightbulb,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { useResumeReviewStore } from "../stores";
import { toast } from "sonner";

export function ReviewRecommendations() {
    const { data, error } = useResumeReviewStore();

    const handleCopy = async (value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            toast.success("Copied")
        } catch {
            // Clipboard access may be unavailable in some browsers/contexts.
        }
    };

    if (error) {
        return (
            <Card>
                <CardContent className="py-6">
                    <p className="text-sm text-destructive">
                        Unable to load resume recommendations.
                    </p>
                </CardContent>
            </Card>
        );
    }

    if (!data) {
        return null;
    }

    const recommendations = data.recommendations ?? [];

    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Lightbulb className="h-4 w-4 text-primary" />
                            Recommendations
                        </CardTitle>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            Specific changes that can improve your resume.
                        </p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                {recommendations.length > 0 ? (
                    recommendations.map((recommendation) => (
                        <div
                            key={recommendation.id}
                            className="rounded-xl border bg-muted/20 p-4"
                        >
                            <div className="min-w-0">
                                <h4 className="text-sm font-semibold">
                                    {recommendation.title}
                                </h4>

                                <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-primary">
                                    {recommendation.section}
                                </p>
                            </div>

                            <p className="mt-3 text-xs leading-5 text-muted-foreground">
                                {recommendation.description}
                            </p>

                            <div className="mt-4 space-y-2">
                                <div className="rounded-lg border bg-background p-3">
                                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                                        Current
                                    </p>

                                    <p className="text-xs leading-5 text-muted-foreground">
                                        {recommendation.current}
                                    </p>
                                </div>

                                <div className="flex justify-center">
                                    <ArrowRight className="h-4 w-4 rotate-90 text-muted-foreground" />
                                </div>

                                <div className="rounded-lg border border-primary/20 bg-primary/3 p-3">
                                    <div className="mb-1 flex items-center justify-between gap-2">
                                        <p className="text-[10px] font-semibold uppercase tracking-wide text-primary">
                                            Suggested
                                        </p>

                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            onClick={() =>
                                                handleCopy(
                                                    recommendation.suggested,
                                                )
                                            }
                                            title="Copy suggestion"
                                        >
                                            <Copy className="h-3.5 w-3.5" />
                                        </Button>
                                    </div>

                                    <p className="text-xs font-medium leading-5 text-foreground">
                                        {recommendation.suggested}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="rounded-xl border border-dashed p-6 text-center">
                        <Lightbulb className="mx-auto h-5 w-5 text-muted-foreground" />

                        <p className="mt-2 text-sm font-medium">
                            No recommendations yet
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Your resume looks good. No specific changes were
                            identified.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}