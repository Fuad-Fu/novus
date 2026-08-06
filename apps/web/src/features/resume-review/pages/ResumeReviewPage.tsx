import { CheckCircle2, AlertTriangle, PlusCircle, FileUp } from "lucide-react";
import {
    ReviewHeader,
    ReviewScore,
    ReviewSection,
    ReviewLoading,
} from "../components";
import { useResumeReview } from "../hooks/useResumeReview";

export default function ResumeReviewPage() {
    const { data, loading, error } = useResumeReview();

    if (loading) {
        return (
            <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
                <ReviewLoading />
            </main>
        );
    }

    if (error || !data) {
        return (
            <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
                <div className="p-8 rounded-2xl bg-card border border-border shadow-xs flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                        <FileUp className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                        <h2 className="text-lg font-bold text-foreground">No Resume Review Found</h2>
                        <p className="text-sm text-muted-foreground max-w-md">
                            Upload a resume in your profile settings to trigger an automated ATS audit.
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-4 space-y-8">
            <ReviewHeader
                reviewedAt={data.reviewedAt}
            />

            <ReviewScore score={data.score} />

            <div className="space-y-8 pt-2">
                <ReviewSection
                    title="Strengths"
                    description="Strong resume points and key metrics working effectively."
                    findings={data.strengths}
                    icon={<CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                />

                <ReviewSection
                    title="Areas to Improve"
                    description="Existing points that need stronger action verbs or metric values."
                    findings={data.improvements}
                    icon={<AlertTriangle className="w-5 h-5 text-amber-500" />}
                />

                <ReviewSection
                    title="Recommended Additions"
                    description="Missing key sections or items that improve recruiter conversion."
                    findings={data.additions}
                    icon={<PlusCircle className="w-5 h-5 text-indigo-500" />}
                />
            </div>
        </main>
    );
}