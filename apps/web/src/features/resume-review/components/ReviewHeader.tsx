import { useRef } from "react";
import { FileText, Calendar, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ReviewHeaderProps {
    reviewedAt: string;
    onUploadNew: (file: File) => void;
    isUploading?: boolean;
}

export function ReviewHeader({ reviewedAt, onUploadNew, isUploading }: ReviewHeaderProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onUploadNew(file);
        }
    };

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
            <div className="flex items-center gap-4">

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

            {/* Hidden Input & Upload Button */}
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
                className="gap-2 rounded-xl text-xs font-semibold shadow-xs hover:bg-muted self-start sm:self-auto cursor-pointer"
            >
                <Upload className="w-3.5 h-3.5 text-primary" />
                <span>Replace Resume</span>
            </Button>
        </div>
    );
}