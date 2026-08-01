import {
    Building2,
    MapPin,
    Sparkles,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import type { Job } from "../types";
import { MatchScore } from "./MatchScore";

interface JobReviewDialogProps {
    job: Job | null;

    open: boolean;

    onOpenChange: (open: boolean) => void;

    onApprove: (job: Job) => void;
}

export function JobReviewDialog({
    job,
    open,
    onOpenChange,
    onApprove,
}: JobReviewDialogProps) {
    if (!job) return null;

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                                <Building2 className="h-5 w-5 text-muted-foreground" />
                            </div>

                            <div>
                                <DialogTitle className="text-xl">
                                    {job.title}
                                </DialogTitle>

                                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                                    {job.companyName}

                                    <span>•</span>

                                    <MapPin className="h-3.5 w-3.5" />

                                    {job.location}
                                </p>
                            </div>
                        </div>

                        <MatchScore
                            score={job.matchScore}
                            size="lg"
                        />
                    </div>
                </DialogHeader>

                {/* AI Insight */}

                <section className="rounded-lg bg-muted/60 p-4">
                    <div className="mb-2 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />

                        <h3 className="font-semibold">
                            Why this is a good match
                        </h3>
                    </div>

                    <p className="text-sm leading-6 text-muted-foreground">
                        {job.summary}
                    </p>
                </section>

                {/* Missing Skills */}

                <section>
                    <h3 className="mb-3 font-semibold">
                        Missing Skills
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {job.missingSkills.map((skill) => (
                            <span
                                key={skill}
                                className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>

                <div className="flex justify-end gap-3">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                    >
                        Close
                    </Button>

                    <Button
                        onClick={() => onApprove(job)}
                    >
                        Approve & Queue
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}