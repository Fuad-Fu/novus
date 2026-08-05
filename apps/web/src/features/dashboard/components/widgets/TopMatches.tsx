import {
    Target,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface JobMatch {
    id: string;
    title: string;
    company: string;
    location: string;
    match: number;
    missingSkills: string[];
}

const matches: JobMatch[] = [
    {
        id: "1",
        title: "Senior Frontend Engineer",
        company: "Google",
        location: "Remote",
        match: 92,
        missingSkills: ["Docker"],
    },
    {
        id: "2",
        title: "Frontend Engineer",
        company: "Stripe",
        location: "Remote",
        match: 88,
        missingSkills: ["GraphQL"],
    },
    {
        id: "3",
        title: "React Developer",
        company: "Vercel",
        location: "Remote",
        match: 84,
        missingSkills: ["AWS"],
    },
];

export function TopMatches() {

    return (
        <Card className="flex">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <Target className="h-5 w-5 text-primary" />
                        Top Matches
                    </CardTitle>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Jobs most aligned with your profile.
                    </p>
                </div>

                <Button variant="ghost" size="sm">
                    View all
                </Button>
            </CardHeader>

            <CardContent>
                {/* Other Matches */}
                <div className="space-y-3">
                    {matches.slice(1).map((job) => (
                        <div
                            key={job.id}
                            className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                        >
                            <div className="space-y-1">
                                <p className="font-medium">
                                    {job.title}
                                </p>

                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <span>{job.company}</span>

                                    <span>•</span>

                                    <span>{job.location}</span>
                                </div>
                            </div>

                            <Badge
                                variant="outline"
                                className="font-semibold"
                            >
                                {job.match}%
                            </Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}