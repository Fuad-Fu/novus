import { ArrowLeft, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { cn } from "@/lib/utils";

interface ReviewHeaderProps {
    onRerun: () => void;
    isRerunning: boolean;
}

export function ReviewHeader({ onRerun, isRerunning }: ReviewHeaderProps) {
    return (
        <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6">
            <div className="flex items-start gap-3">
                <Link
                    to="../profile"
                    className="w-9 h-9 mt-0.5 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex-shrink-0"
                    aria-label="Back to Profile"
                >
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <div>
                    <h1 className="text-2xl sm:text-[22px] font-bold tracking-tight">Resume Review</h1>
                    
                </div>
            </div>

            <Button
                variant="outline"
                size="sm"
                onClick={onRerun}
                disabled={isRerunning}
                className="h-9 px-3.5 text-xs font-semibold flex items-center gap-1.5 flex-shrink-0"
            >
                <RotateCw className={cn("w-3.5 h-3.5", isRerunning && "animate-spin")} />
                {isRerunning ? "Reviewing..." : "Re-run review"}
            </Button>
        </div>
    );
}