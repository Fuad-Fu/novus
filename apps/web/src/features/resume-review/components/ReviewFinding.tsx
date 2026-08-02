import { Check, Pencil, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewFinding as ReviewFindingType } from "../types/resumeReview";

interface ReviewFindingProps {
    finding: ReviewFindingType;
    className?: string;
}

const ICON_MAP = {
    strength: { icon: Check, color: "bg-primary/10 text-primary" },
    improve: { icon: Pencil, color: "bg-[#b8863b]/10 text-[#b8863b]" },
    add: { icon: Plus, color: "bg-[#2f6f9e]/10 text-[#2f6f9e]" },
};

export function ReviewFinding({ finding, className }: ReviewFindingProps) {
    const Icon = ICON_MAP[finding.category].icon;
    const iconColor = ICON_MAP[finding.category].color;

    return (
        <div className={cn("flex items-start gap-3 py-3.5 border-b border-border last:border-b-0", className)}>
            <div className={cn("w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", iconColor)}>
                <Icon className="w-3.5 h-3.5" />
            </div>

            <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13.5px] font-bold">{finding.title}</span>
                    {finding.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                            {tag}
                        </span>
                    ))}
                </div>
                <p className="text-[13px] text-muted-foreground mt-0.5 leading-relaxed">
                    {finding.description}
                </p>
            </div>
        </div>
    );
}