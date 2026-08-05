import { Brain, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface Skill {
    name: string;
    demand: number;
    jobs: number;
}

const skills: Skill[] = [
    {
        name: "Docker",
        demand: 92,
        jobs: 126,
    },
    {
        name: "AWS",
        demand: 84,
        jobs: 94,
    },
    {
        name: "Kubernetes",
        demand: 73,
        jobs: 71,
    },
    {
        name: "GraphQL",
        demand: 61,
        jobs: 43,
    },
];

export function SkillsToFocus() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Brain className="h-5 w-5 text-primary" />
                    Skills to Focus On
                </CardTitle>

                <p className="text-sm text-muted-foreground">
                    Improve these skills to unlock more matching jobs.
                </p>
            </CardHeader>

            <CardContent className="space-y-5">
                {skills.map((skill) => (
                    <div
                        key={skill.name}
                        className="space-y-2 rounded-lg border p-3"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">
                                    {skill.name}
                                </p>

                                <p className="text-xs text-muted-foreground">
                                    {skill.jobs} matching jobs
                                </p>
                            </div>

                            <Badge
                                variant="secondary"
                                className="gap-1 rounded-full"
                            >
                                <TrendingUp className="h-3 w-3" />
                                High Demand
                            </Badge>
                        </div>

                        <Progress value={skill.demand} />

                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Market Demand</span>
                            <span>{skill.demand}%</span>
                        </div>
                    </div>
                ))}

                <div className="rounded-lg bg-primary/5 p-4 text-sm">
                    <span className="font-medium">
                        💡 AI Insight
                    </span>

                    <p className="mt-2 text-muted-foreground">
                        Learning <strong>Docker</strong> and{" "}
                        <strong>AWS</strong> could increase your
                        compatible job opportunities by approximately{" "}
                        <span className="font-semibold text-foreground">
                            28%
                        </span>
                        .
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}