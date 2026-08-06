import { CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Job } from "../types";
import { MatchScore } from "./MatchScore";

interface JobReviewDialogProps {
    job: Job | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onApply: (job: Job) => void;
}

export function JobReviewDialog({ job, open, onOpenChange, onApply }: JobReviewDialogProps) {
    if (!job) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-xl rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg">
                <DialogHeader className="p-0">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <DialogTitle className="text-lg font-bold tracking-tight text-foreground">
                                {job.title}
                            </DialogTitle>
                            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                                {job.companyName} • {job.location}
                            </p>
                        </div>
                        <MatchScore score={job.matchScore} size="lg" />
                    </div>
                </DialogHeader>

                <div className="mt-5 space-y-4">
                    {/* Match reasoning */}
                    <div className="rounded-lg border border-border/50 bg-muted/40 p-3.5 text-xs leading-relaxed text-muted-foreground">
                        {job.summary}
                    </div>

                    {/* Key Requirements */}
                    {job.keyRequirements && job.keyRequirements.length > 0 && (
                        <div>
                            <span className="text-xs font-semibold text-foreground">Key Requirements</span>
                            <ul className="mt-2 space-y-1.5">
                                {job.keyRequirements.map((req, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-2 text-xs text-muted-foreground"
                                    >
                                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Missing skills */}
                    {job.missingSkills && job.missingSkills.length > 0 && (
                        <div>
                            <span className="text-xs font-semibold text-foreground">Top missing skills</span>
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

                <div className="mt-6 flex items-center justify-end gap-2 border-t border-border pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => onOpenChange(false)}
                        className="h-9 text-xs font-medium text-muted-foreground hover:text-foreground"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={() => {
                            onApply(job);
                            onOpenChange(false);
                        }}
                        className="h-9 text-xs font-medium"
                    >
                        Apply Now
                        <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}