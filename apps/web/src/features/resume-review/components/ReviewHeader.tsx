import { ArrowLeft, FileText, Calendar } from "lucide-react";
import { Link } from "react-router";

interface ReviewHeaderProps {
    reviewedAt: string;
}

export function ReviewHeader({ reviewedAt }: ReviewHeaderProps) {
    return (
        <div className="flex items-center justify-between pb-6 border-b border-border/60">
            <div className="flex items-center gap-4">
                <Link
                    to="../profile"
                    className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all shadow-xs"
                    aria-label="Back to Profile"
                >
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Resume Audit
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1.5 font-medium text-foreground/80">
                            <FileText className="w-3.5 h-3.5 text-primary" />
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {reviewedAt}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}