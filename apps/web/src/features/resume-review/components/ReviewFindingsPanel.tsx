import {
    AlertTriangle,
    CheckCircle2,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { useResumeReviewStore } from "../stores";

export function ReviewFindingsPanel() {
    const { data, error } = useResumeReviewStore();

    if (error) {
        return (
            <Card>
                <CardContent className="py-6">
                    <p className="text-sm text-destructive">
                        Unable to load resume findings.
                    </p>
                </CardContent>
            </Card>
        );
    }

    if (!data) {
        return null;
    }

    return (
        <div className="space-y-5">
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                        What You're Doing Well
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-2.5">
                    {data.strengths.length > 0 ? (
                        data.strengths.map((finding) => (
                            <div
                                key={finding.id}
                                className="flex items-start gap-2.5 text-sm"
                            >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />

                                <div className="min-w-0">
                                    <p className="font-medium text-foreground">
                                        {finding.title}
                                    </p>

                                    <p className="mt-0.5 leading-5 text-muted-foreground">
                                        {finding.description}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No strengths were identified.
                        </p>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                        Areas to Improve
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-2.5">
                    {data.improvements.length > 0 ? (
                        data.improvements.map((finding) => (
                            <div
                                key={finding.id}
                                className="flex items-start gap-2.5 text-sm"
                            >
                                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

                                <div className="min-w-0">
                                    <p className="font-medium text-foreground">
                                        {finding.title}
                                    </p>

                                    <p className="mt-0.5 leading-5 text-muted-foreground">
                                        {finding.description}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No improvement areas were identified.
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}