import { Sparkles } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { useResumeReviewStore } from "../stores";

function getScoreStyles(score: number) {
    if (score >= 85) {
        return {
            text: "text-emerald-600 dark:text-emerald-400",
            border: "border-emerald-500/25",
            background: "bg-emerald-500/10",
        };
    }

    if (score >= 70) {
        return {
            text: "text-orange-600 dark:text-orange-400",
            border: "border-orange-500/25",
            background: "bg-orange-500/10",
        };
    }

    if (score >= 50) {
        return {
            text: "text-orange-600 dark:text-orange-400",
            border: "border-orange-500/25",
            background: "bg-orange-500/10",
        };
    }

    return {
        text: "text-red-600 dark:text-red-400",
        border: "border-red-500/25",
        background: "bg-red-500/10",
    };
}

export function ReviewScoreSummary() {
    const { data, error } = useResumeReviewStore();

    const score = data?.score;

    if (error || !score) {
        return (
            <Card>
                <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <CardTitle className="text-base">
                                Resume Score
                            </CardTitle>

                            <p className="mt-1 text-xs text-muted-foreground">
                                Overall assessment of your resume.
                            </p>
                        </div>

                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-muted bg-muted/30">
                            <span className="text-sm font-medium text-muted-foreground">
                                —
                            </span>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="border-t pt-5">
                        <div className="flex items-center gap-2">
                            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <Sparkles className="h-3.5 w-3.5" />
                            </div>

                            <h3 className="text-sm font-semibold">
                                Review Summary
                            </h3>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                            Your resume hasn't been analyzed yet.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const scoreStyles = getScoreStyles(score.value);

    return (
        <Card>
            <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <CardTitle className="text-base">
                            Resume Score
                        </CardTitle>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Overall assessment of your resume.
                        </p>
                    </div>

                    <div
                        className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-4 ${scoreStyles.border} ${scoreStyles.background}`}
                    >
                        <span
                            className={`text-xl font-bold leading-none ${scoreStyles.text}`}
                        >
                            {score.value}
                        </span>

                        <span className="mt-1 text-[9px] font-medium text-muted-foreground">
                            / 100
                        </span>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <div className="border-t pt-5">
                    <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <Sparkles className="h-3.5 w-3.5" />
                        </div>

                        <h3 className="text-sm font-semibold">
                            Review Summary
                        </h3>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {score.summary}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}