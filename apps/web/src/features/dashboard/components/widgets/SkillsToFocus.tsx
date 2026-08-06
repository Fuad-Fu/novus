import { Brain, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useSkillsToFocus } from "../../hooks";

export function SkillsToFocus() {
    const { skills, isLoading } = useSkillsToFocus(4);

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Brain className="h-5 w-5 text-primary" />
                    Skills to Focus On
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Improve these skills to unlock more matching jobs.
                </p>
            </CardHeader>

            <CardContent className="space-y-4">
                {isLoading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-16 animate-pulse rounded-lg bg-muted/50" />
                        ))}
                    </div>
                ) : skills.length === 0 ? (
                    <div className="flex h-32 items-center justify-center rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                        No skill gaps identified in your current matches.
                    </div>
                ) : (
                    skills.map((skill) => (
                        <div key={skill.name} className="space-y-2 rounded-lg border p-3">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm text-foreground">{skill.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        Missing in {skill.jobs} {skill.jobs === 1 ? "match" : "matches"}
                                    </p>
                                </div>

                                <Badge variant="secondary" className="gap-1 text-[11px] rounded-full">
                                    <TrendingUp className="h-3 w-3" />
                                    {skill.demand}% Impact
                                </Badge>
                            </div>

                            <Progress value={skill.demand} className="h-1.5" />
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}