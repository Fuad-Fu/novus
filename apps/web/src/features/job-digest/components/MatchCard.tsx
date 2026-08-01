import {
    Building2,
    Clock3,
    MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type { Job } from "../types";
import { MatchScore } from "./MatchScore";

interface MatchCardProps {
    job: Job;

    onApprove?: (job: Job) => void;

    onReview?: (job: Job) => void;

    onDismiss?: (job: Job) => void;
}

export function MatchCard({
    job,
    onApprove,
    onReview,
    onDismiss,
}: MatchCardProps) {
    return (
        <article className="rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 gap-4">
                    {/* Company Avatar */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted">
                        <Building2 className="h-5 w-5 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold">
                            {job.title}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {job.company.name}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" />

                                {job.location}
                            </span>

                            <span className="flex items-center gap-1">
                                <Clock3 className="h-3.5 w-3.5" />

                                {job.postedAt}
                            </span>
                        </div>
                    </div>
                </div>

                <MatchScore score={job.matchScore} />
            </div>

            {/* Missing Skills */}
            <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Missing Skills
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                    {job.insight.missingSkills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            {/* AI Insight */}
            <div className="mt-5 rounded-lg bg-muted/60 p-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                    {job.insight.summary}
                </p>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap justify-end gap-2">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDismiss?.(job)}
                >
                    Dismiss
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onReview?.(job)}
                >
                    Review
                </Button>

                <Button
                    size="sm"
                    onClick={() => onApprove?.(job)}
                >
                    Approve
                </Button>
            </div>
        </article>
    );
}