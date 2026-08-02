import { FileText, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResumeStore } from "../stores";
import { useEffect } from "react";
import { useProfileStore } from "@/features/auth";
import { useNavigate } from "react-router";

function formatFileSize(bytes: number): string {
    const kb = bytes / 1024;
    if (kb < 1024) {
        return `${Math.round(kb)} KB`;
    }
    return `${(kb / 1024).toFixed(1)} MB`;
}

function formatDate(date: string): string {
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

interface ResumeSectionProps {
    fetchResumeInfo: () => Promise<void>;
    onReplace: () => void;
}

export function ResumeSection({ fetchResumeInfo, onReplace }: ResumeSectionProps) {

    const { resume } = useResumeStore();
    const { profile } = useProfileStore();
    const navigate = useNavigate();

    const handleReview = () => navigate("../resume-review");

        useEffect(() => {
            if (resume) return;

            fetchResumeInfo().catch(console.error);

            // We intentionally fetch only once on initial mount.
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);



    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm">
            {profile?.resume_url &&
                <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold">Resume</span>

                    <div className="flex items-center gap-5">
                        <Button variant="outline" size="sm" onClick={handleReview}>
                            <Sparkles className="mr-1.5 h-3 w-3" />
                            AI Review
                        </Button>
                        <Button variant="outline" size="sm" onClick={onReplace}>
                            <FileText className="mr-1.5 h-3 w-3" />
                            Replace
                        </Button>
                    </div>
                </div>


            }

            {profile?.resume_url ? (
                <>
                    <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border bg-background">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-semibold">Your-Resume</div>
                            <div className="text-xs text-muted-foreground">
                                {formatFileSize(resume?.size ?? 0)} · Uploaded {formatDate(resume?.uploadedAt ?? "-")}
                            </div>
                        </div>
                    </div>

                </>
            ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                    <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">No resume uploaded yet</p>
                    <Button variant="outline" size="sm" className="mt-3" onClick={onReplace}>
                        Upload resume
                    </Button>
                </div>
            )}
        </div>
    );
}