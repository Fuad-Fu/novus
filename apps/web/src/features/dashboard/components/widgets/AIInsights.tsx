import {
    ArrowRight,
    Brain,
    Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AIInsights() {
    const insights = [
        "Add measurable achievements to your latest resume.",
        "Include more technical skills relevant to Frontend roles.",
        "Your profile is likely to attract more recruiters if completed.",
    ];

    return (
        <Card className="rounded-2xl p-6">
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-3">
                        <Brain className="size-5 text-primary" />
                    </div>

                    <div>
                        <h2 className="font-semibold">
                            AI Insights
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            Personalized recommendations.
                        </p>
                    </div>
                </div>

                <div className="space-y-3">
                    {insights.map((insight) => (
                        <div
                            key={insight}
                            className="flex items-start gap-3 rounded-xl border p-3"
                        >
                            <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />

                            <p className="text-sm leading-6">
                                {insight}
                            </p>
                        </div>
                    ))}
                </div>

                <Button className="w-full">
                    Improve Resume

                    <ArrowRight className="ml-2 size-4" />
                </Button>
            </div>
        </Card>
    );
}