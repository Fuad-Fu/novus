import type { ReviewFinding as ReviewFindingType } from "../types/resumeReview";
import { ReviewFinding } from "./ReviewFinding";

interface ReviewSectionProps {
    title: string;
    description: string;
    findings: ReviewFindingType[];
    icon?: React.ReactNode;
}

export function ReviewSection({
    title,
    description,
    findings,
    icon,
}: ReviewSectionProps) {
    return (
        <section className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2.5">
                    {icon}
                    <h3 className="text-base font-bold text-foreground">{title}</h3>
                </div>
            </div>
            
            <p className="text-xs text-muted-foreground px-1">{description}</p>

            <div className="space-y-2.5">
                {findings.length === 0 ? (
                    <div className="p-6 text-center text-xs text-muted-foreground border border-dashed rounded-xl">
                        No observations reported for this category.
                    </div>
                ) : (
                    findings.map((finding) => (
                        <ReviewFinding key={finding.id} finding={finding} />
                    ))
                )}
            </div>
        </section>
    );
}