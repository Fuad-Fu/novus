import { Check, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewChecklistItem } from "../types/resumeReview";

interface ReviewChecklistProps {
    items: ReviewChecklistItem[];
    className?: string;
}

const STATUS_ICON = {
    pass: { icon: Check, color: "text-primary" },
    flag: { icon: AlertTriangle, color: "text-[#b8863b]" },
    fail: { icon: X, color: "text-destructive" },
};

const STATUS_BADGE = {
    pass: "bg-primary/10 text-primary",
    flag: "bg-[#b8863b]/10 text-[#b8863b]",
    fail: "bg-destructive/10 text-destructive",
};

const STATUS_LABEL = {
    pass: "Pass",
    flag: "Flag",
    fail: "Fail",
};

export function ReviewChecklist({ items, className }: ReviewChecklistProps) {
    return (
        <div className={cn("bg-card border border-border rounded-xl p-[18px]", className)}>
            <span className="text-[14.5px] font-bold block mb-0.5">ATS flags</span>
            <p className="text-[13px] text-muted-foreground mb-1">
                Basic checks on how cleanly your resume was read. Not a full layout scan.
            </p>

            {items.map((item) => {
                const Icon = STATUS_ICON[item.status].icon;
                const iconColor = STATUS_ICON[item.status].color;
                const badgeClass = STATUS_BADGE[item.status];

                return (
                    <div key={item.id} className="flex items-start justify-between gap-3 py-3 border-b border-border last:border-b-0">
                        <div className="flex items-start gap-2.5">
                            <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", iconColor)} />
                            <div>
                                <div className="text-[13px] font-semibold">{item.label}</div>
                                <div className="text-[12px] text-muted-foreground mt-0.5">{item.description}</div>
                            </div>
                        </div>
                        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold flex-shrink-0", badgeClass)}>
                            {STATUS_LABEL[item.status]}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}