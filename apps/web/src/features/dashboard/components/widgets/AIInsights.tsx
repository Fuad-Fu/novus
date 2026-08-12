import { Brain, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAIInsights } from "../../hooks/useAIInsights";

export function AIInsights() {
    const navigate = useNavigate();
    const { insights, loading, error, refetch } = useAIInsights();

    return (
        <Card className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="shrink-0 rounded-xl bg-primary/10 p-3 text-primary">
                            <Brain className="size-5" />
                        </div>
                        <div>
                            <h2 className="font-semibold leading-tight text-foreground">
                                AI Insights
                            </h2>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                Personalized resume recommendations
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content States */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center space-y-3 rounded-xl border border-dashed border-border/60 bg-muted/20 py-8">
                        <Loader2 className="size-5 animate-spin text-primary" />
                        <p className="text-xs font-medium text-muted-foreground">
                            Checking AI insights...
                        </p>
                    </div>
                ) : error ? (
                    <div className="space-y-2 rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-center">
                        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-destructive">
                            <AlertCircle className="size-4" />
                            <span>Failed to load insights</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => void refetch()}
                            className="h-7 text-xs hover:bg-destructive/20 cursor-pointer"
                        >
                            Try Again
                        </Button>
                    </div>
                ) : insights.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border/80 bg-muted/10 p-6 text-center text-xs text-muted-foreground">
                        ✨ No pending improvements found. Your resume is in great shape!
                    </div>
                ) : (
                    <div className="space-y-3">
                        {insights.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/30 p-3.5 transition-colors hover:border-border"
                            >
                                <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-foreground">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <Button
                    size="lg"
                    className="w-full font-semibold shadow-xs cursor-pointer"
                    onClick={() => navigate("/dashboard/resume-review")}
                >
                    View Full Resume Audit
                </Button>
            </div>
        </Card>
    );
}