import { useRef } from "react";
import {
    Calendar,
    FileText,
    Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface ReviewHeaderProps {
    reviewedAt: string;
    onUploadNew: (file: File) => void;
    isUploading?: boolean;
}

export function ReviewHeader({
    reviewedAt,
    onUploadNew,
    isUploading,
}: ReviewHeaderProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = e.target.files?.[0];

        if (file) {
            onUploadNew(file);
        }
    };

    return (
        <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Resume Audit
                </h1>

                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5 font-medium text-foreground/80">
                        <FileText className="h-3.5 w-3.5 text-primary" />
                    </span>

                    <span>•</span>

                    <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        Uploaded at {reviewedAt}
                    </span>
                </div>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
            />

            <Button
                variant="outline"
                size="sm"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer gap-2 self-start rounded-xl text-xs font-semibold shadow-xs hover:bg-muted sm:self-auto"
            >
                <Upload className="h-3.5 w-3.5 text-primary" />

                <span>
                    {isUploading ? "Uploading..." : "Replace Resume"}
                </span>
            </Button>
        </div>
    );
}