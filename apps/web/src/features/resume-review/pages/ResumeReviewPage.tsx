import { CheckCircle, Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import {
    ReviewHeader,
    ReviewScore,
    ReviewSection,
    ReviewChecklist,
    ReviewLoading,
} from "../components";
import { useResumeReview } from "../hooks/useResumeReview";

export default function ResumeReviewPage() {
    const { data, loading,isRerunning, reRunReview } = useResumeReview();

    const handleRerun = async () => {
        try {
            await reRunReview();
            toast.success("Review updated");
        } catch {
            toast.error("Failed to re-run review");
        }
    };

    if (loading) {
        return (
            <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-7 sm:py-8 pb-16">
                <ReviewLoading />
            </div>
        );
    }

    if (!data) {
        return (
            <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-7 sm:py-8 pb-16">
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No resume review data available.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-7 sm:py-8 pb-16">
            <ReviewHeader
                onRerun={handleRerun}
                isRerunning={isRerunning}
            />

            <ReviewScore score={data.score} className="mb-3.5" />

            <ReviewSection
                title="Strengths"
                description="What's already working well."
                findings={data.strengths}
                className="mb-3.5"
                icon={<CheckCircle className="w-4 h-4 text-primary" />}
            />

            <ReviewSection
                title="Improve"
                description="Things already on your resume that could be stronger."
                findings={data.improvements}
                className="mb-3.5"
                icon={<Pencil className="w-4 h-4 text-[#b8863b]" />}
            />

            <ReviewSection
                title="Add"
                description="Things that would genuinely help but aren't there yet."
                findings={data.additions}
                className="mb-3.5"
                icon={<Plus className="w-4 h-4 text-[#2f6f9e]" />}
            />

            <ReviewChecklist items={data.atsFlags} />
        </div>
    );
}