import { cn } from "@/lib/utils";
import type { ReviewFinding as ReviewFindingType } from "../types/resumeReview";
import { ReviewFinding } from "./ReviewFinding";

interface ReviewSectionProps {
    title: string;
    description: string;
    findings: ReviewFindingType[];
    className?: string;
    icon?: React.ReactNode;
}

export function ReviewSection({ title, description, findings, className, icon }: ReviewSectionProps) {
    return (
        <div className={cn("bg-card border border-border rounded-xl p-[18px]", className)}>
            <div className="flex items-center gap-2 mb-0.5">
                {icon && <span className="text-[14.5px]">{icon}</span>}
                <span className="text-[14.5px] font-bold">{title}</span>
            </div>
            <p className="text-[13px] text-muted-foreground mb-1">{description}</p>

            {findings.map((finding) => (
                <ReviewFinding key={finding.id} finding={finding} />
            ))}
        </div>
    );
}