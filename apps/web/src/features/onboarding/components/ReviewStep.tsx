import {
    Briefcase,
    CheckCircle2,
    FileText,
    Mail,
    Pencil,
    Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ReviewStepProps {
    jobTitles: string[];
    experienceLevel: string;
    employmentTypes: string[];
    resumeFile: File | null;
    onEdit: (stepIndex: number) => void;
}

const EXP_LABELS: Record<string, string> = {
    entry: "Entry",
    junior: "Junior",
    mid: "Mid",
    senior: "Senior",
    lead: "Lead",
};

const EMP_LABELS: Record<string, string> = {
    fulltime: "Full-time",
    parttime: "Part-time",
    remote: "Remote",
    internship: "Internship",
};

export function ReviewStep({
    jobTitles,
    experienceLevel,
    employmentTypes,
    resumeFile,
    onEdit,
}: ReviewStepProps) {
    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">
                    Review your profile
                </h1>

                <p className="text-muted-foreground">
                    Everything looks good. Review your preferences before
                    entering Novus.
                </p>
            </div>

            {/* Resume */}

            <Card className="rounded-2xl p-6">
                <div className="flex items-start justify-between gap-6">
                    <div className="flex gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <FileText className="h-6 w-6 text-primary" />
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                Resume
                            </h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {resumeFile
                                    ? resumeFile.name
                                    : "No resume uploaded"}
                            </p>
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(2)}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                    </Button>
                </div>
            </Card>

            {/* Preferences */}

            <Card className="rounded-2xl p-6">
                <div className="flex items-start justify-between gap-6">
                    <div className="flex gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <Briefcase className="h-6 w-6 text-primary" />
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold">
                                    Preferences
                                </h3>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    {EXP_LABELS[
                                        experienceLevel
                                    ] ??
                                        "No experience selected"}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {jobTitles.map((title) => (
                                    <Badge
                                        key={title}
                                        variant="secondary"
                                    >
                                        {title}
                                    </Badge>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {employmentTypes.length > 0 ? (
                                    employmentTypes.map((type) => (
                                        <Badge
                                            key={type}
                                            variant="outline"
                                        >
                                            {EMP_LABELS[type]}
                                        </Badge>
                                    ))
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        No employment types selected
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(1)}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                    </Button>
                </div>
            </Card>

            {/* Gmail */}

            <Card className="rounded-2xl border-dashed p-6">
                <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Mail className="h-6 w-6 text-primary" />
                    </div>

                    <div>
                        <h3 className="font-semibold">
                            Gmail Connection
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            Gmail will be connected later before your first
                            automated application. Nothing is sent without your
                            approval.
                        </p>
                    </div>
                </div>
            </Card>

            {/* Tip */}

            <Card className="rounded-2xl border-primary/20 bg-primary/5 p-5">
                <div className="flex gap-3">
                    <div className="mt-0.5">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>

                    <div>
                        <h4 className="font-medium">
                            You're almost ready
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            Once onboarding is complete, Novus will begin
                            matching jobs to your profile, generate optimized
                            resumes, and prepare personalized applications.
                        </p>
                    </div>
                </div>
            </Card>

            {/* Feature teaser */}

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-primary" />

                <span>
                    AI-powered job matching begins immediately after onboarding.
                </span>
            </div>
        </div>
    );
}