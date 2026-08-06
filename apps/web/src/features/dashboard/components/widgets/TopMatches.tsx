import { Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTopMatches } from "../../hooks";
import { useNavigate } from "react-router";

export function TopMatches() {
    const { jobs, isLoading } = useTopMatches(5);
    const navigate = useNavigate();

    return (
        <Card className="flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0">
                <div>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <Target className="h-5 w-5 text-primary" />
                        Top Matches
                    </CardTitle>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Jobs most aligned with your profile (80%+ score).
                    </p>
                </div>

                <Button variant="ghost" size="sm" onClick={()=> navigate("/dashboard/job-digest")}>
                    View all
                </Button>
            </CardHeader>

            <CardContent className="flex-1">
                {isLoading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="h-16 w-full animate-pulse rounded-lg bg-muted/50"
                            />
                        ))}
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="flex h-32 items-center justify-center rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                        No matches found with an 80%+ score.
                    </div>
                ) : (
                    <div className="space-y-3">
                        {jobs.map((job) => (
                            <div
                                key={job.id}
                                className="flex items-center justify-between gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                            >
                                <div className="space-y-1 min-w-0 flex-1">
                                    <p className="font-medium truncate">
                                        {job.title}
                                    </p>

                                    <div className="flex items-center gap-2 text-sm text-muted-foreground truncate">
                                        <span className="truncate">
                                            {job.company_name || "Unknown Company"}
                                        </span>

                                        {job.location && (
                                            <>
                                                <span>•</span>
                                                <span className="truncate">{job.location}</span>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <Badge
                                    variant="outline"
                                    className="font-semibold shrink-0"
                                >
                                    {job.match_score}%
                                </Badge>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}