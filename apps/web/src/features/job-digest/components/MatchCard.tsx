import { Clock, Check, Building2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Job } from "../types";
import { MatchScore } from "./MatchScore";
import { useApplyJob } from "../hooks";
interface MatchCardProps {
    job: Job;
    onApply?: (job: Job) => void;
    onDismiss?: (job: Job) => void;
}


function formatTimeAgo(dateString: string) {
    try {
        const date = new Date(dateString);
        const diffMs = Date.now() - date.getTime();
        
        // Guard: if future-dated (even by 1ms), treat as today
        if (diffMs < 0) return "Today";
        
        const diffInDays = Math.floor(diffMs / (1000 * 3600 * 24));
        
        if (diffInDays === 0) return "Today";
        if (diffInDays === 1) return "1d ago";
        if (diffInDays < 30) return `${diffInDays}d ago`;
        
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch {
        return "Recently";
    }
}

export function MatchCard({ job, onApply, onDismiss }: MatchCardProps) {

    const { applyToJob} = useApplyJob();

    const handleApply = async () => {

        onApply?.(job);
        await applyToJob({
            id: job.id,
            title: job.title,
            company: job.companyName,
            location: job.location,
            matchScore: job.matchScore,
        });

    };


    return (
        <article className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm text-card-foreground transition-all hover:border-border/80">
            <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xs">
                            <Building2 />
                        </div>

                        <div className="min-w-0">
                            <h3 className="truncate text-base font-semibold tracking-tight text-foreground">
                                {job.title}
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-muted-foreground truncate">
                                {job.companyName} • {job.location}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-[11.5px] text-muted-foreground/80">
                                <Clock className="h-3 w-3" />
                                {formatTimeAgo(job.postedAt)}
                            </p>
                        </div>
                    </div>

                    <MatchScore score={job.matchScore} size="md" />
                </div>

                {/* AI Summary */}
                <div className="mt-4 rounded-lg border border-border/50 bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
                    {job.summary}
                </div>

                {/* Missing Skills */}
                {job.missingSkills.length > 0 && (
                    <div className="mt-3.5">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Top missing skills
                        </span>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {job.missingSkills.map((skill) => (
                                <span
                                    key={skill}
                                    className="inline-flex items-center rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="mt-5 flex items-center justify-end border-t border-border/60 pt-3.5">


                <div className="flex items-center gap-2">

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDismiss?.(job)}
                        className="h-8 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                        Not interested
                    </Button>

                    {job.status === "reviewed" ?

                        (<Button
                            size="sm"
                            variant="outline"
                            onClick={handleApply}
                            className="h-8 text-xs font-medium"
                        >
                            Mark as Applied
                            <Check className="ml-1.5 h-3 w-3" />
                        </Button>)
                        :
                        (<Button
                            size="sm"
                            onClick={() => onApply?.(job)}
                            className="h-8 text-xs font-medium"
                        >
                            Apply Now
                            <ExternalLink className="ml-1.5 h-3 w-3" />
                        </Button>)

                    }
                </div>
            </div>
        </article>
    );
}