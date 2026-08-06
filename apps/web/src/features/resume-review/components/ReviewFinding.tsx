import { CheckCircle2, AlertTriangle, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewFinding as ReviewFindingType } from "../types/resumeReview";

interface ReviewFindingProps {
    finding: ReviewFindingType;
}

const CATEGORY_STYLES = {
    strength: {
        icon: CheckCircle2,
    },
    improve: {
        icon: AlertTriangle,
    },
    add: {
        icon: PlusCircle,
    },
};

export function ReviewFinding({ finding }: ReviewFindingProps) {
    const { icon: Icon } = CATEGORY_STYLES[finding.category];

    return (
        <div className="p-4 sm:p-5 rounded-xl bg-card border border-border/80 hover:border-border transition-all flex items-start gap-4">
            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5")}>
                <Icon className="w-5 h-5"/>
            </div>

            <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h4 className="text-md font-semibold text-foreground">{finding.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {finding.description}
                </p>
            </div>
        </div>
    );
}