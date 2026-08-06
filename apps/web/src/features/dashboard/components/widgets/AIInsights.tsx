import { Brain, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useResumeReview } from "@/features/resume-review";
import { useNavigate } from "react-router";

export function AIInsights() {
    const { data, loading, error, refetch } = useResumeReview();
    const navigate = useNavigate();
    // Extract top 3 actionable recommendations (improvements & additions)
    const insights = data
        ? [...data.improvements, ...data.additions].slice(0, 3)
        : [];

    return (
        <Card className="rounded-2xl p-6 border border-border bg-card shadow-xs">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-primary/10 p-3 text-primary shrink-0">
                            <Brain className="size-5" />
                        </div>

                        <div>
                            <h2 className="font-semibold text-foreground leading-tight">
                                AI Insights
                            </h2>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                Personalized resume recommendations
                            </p>
                        </div>
                    </div>

                </div>

                {/* Content States */}
                {loading ? (
                    <div className="py-8 flex flex-col items-center justify-center space-y-3 rounded-xl border border-dashed border-border/60 bg-muted/20">
                        <Loader2 className="size-5 animate-spin text-primary" />
                        <p className="text-xs font-medium text-muted-foreground">
                            Analyzing your resume...
                        </p>
                    </div>
                ) : error ? (
                    <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/10 text-center space-y-2">
                        <div className="flex items-center justify-center gap-2 text-destructive text-xs font-semibold">
                            <AlertCircle className="size-4" />
                            <span>Failed to load insights</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => void refetch()}
                            className="text-xs h-7 hover:bg-destructive/20"
                        >
                            Try Again
                        </Button>
                    </div>
                ) : insights.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border/80 p-6 text-center text-xs text-muted-foreground">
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
                                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}


                <Button
                    size="lg"
                    className="w-full font-semibold shadow-xs"
                    onClick={()=> navigate("/dashboard/resume-review")}>
                    View Full Resume Audit
                </Button>

                
            </div>
        </Card>
    );
}