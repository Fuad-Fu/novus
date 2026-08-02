import { useState, useRef, useCallback, useEffect } from "react";
import { Upload, X, FileText, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ResumeUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpload: (file: File) => Promise<void>;
    isUploading: boolean;
}

export function ResumeUploadModal({
    isOpen,
    onClose,
    onUpload,
    isUploading,
}: ResumeUploadModalProps) {
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFile = useCallback((selected: File | null) => {
        setError(null);
        if (!selected) return;

        const ext = selected.name.split(".").pop()?.toLowerCase();
        if (!ext || !["pdf", "docx"].includes(ext)) {
            setError("Please upload a PDF or DOCX file.");
            return;
        }

        if (selected.size > 5 * 1024 * 1024) {
            setError("File size must be less than 5 MB.");
            return;
        }

        setFile(selected);
    }, []);

    const handleUpload = async () => {
        if (!file) return;
        try {
            await onUpload(file);
            setFile(null);
            onClose();
        } catch {
            // Error is handled by the hook
        }
    };

    const handleClose = useCallback(() => {
        setFile(null);
        setError(null);
        setIsDragging(false);
        onClose();
    }, [onClose]);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const dropped = e.dataTransfer.files?.[0];
        if (dropped) {
            handleFile(dropped);
        }
    };

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") handleClose();
        };
        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, handleClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm"
            onClick={(e) => {
                if (e.target === e.currentTarget) handleClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
        >
            <div className="w-full max-w-120 rounded-xl bg-card shadow-2xl">
                <div className="flex items-start justify-between gap-3 p-5">
                    <div>
                        <h2 id="resume-modal-title" className="text-lg font-bold">
                            Replace your resume
                        </h2>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            Novus re-reads your new resume.
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        aria-label="Close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="p-5 pt-0">
                    <div
                        onClick={() => inputRef.current?.click()}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        tabIndex={0}
                        role="button"
                        className={cn(
                            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input p-8 text-center transition-colors hover:border-muted-foreground focus:border-primary focus:outline-none",
                            isDragging && "border-primary bg-primary/5",
                            file && "border-primary bg-primary/5"
                        )}
                    >
                        {file ? (
                            <>
                                <FileText className="h-8 w-8 text-primary" />
                                <div className="space-y-0.5">
                                    <div className="text-sm font-semibold">{file.name}</div>
                                    <div className="text-xs text-muted-foreground">
                                        {(file.size / 1024).toFixed(0)} KB
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <Upload className="h-8 w-8 text-muted-foreground" />
                                <div>
                                    <div className="text-sm font-semibold">
                                        Drag your resume here, or click to browse
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-0.5">
                                        PDF or DOCX, up to 5 MB
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <input
                        ref={inputRef}
                        type="file"
                        accept=".pdf,.docx"
                        className="sr-only"
                        onChange={(e) => handleFile(e.target.files?.[0] || null)}
                    />

                    {error && (
                        <div className="mt-3 flex items-start gap-2 rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            <p>{error}</p>
                        </div>
                    )}

                    {file && (
                        <div className="mt-3 flex items-center gap-2 rounded-lg bg-muted p-3">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium truncate flex-1">{file.name}</span>
                            <span className="text-xs text-muted-foreground">
                                {(file.size / 1024).toFixed(0)} KB
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex justify-end gap-2 border-t p-4">
                    {!isUploading &&
                        <Button variant="ghost" onClick={handleClose}>
                            Cancel
                        </Button>
                    }
                    <Button onClick={handleUpload} disabled={!file || isUploading}>
                        {isUploading ? "Uploading..." : "Replace resume"}
                    </Button>
                </div>
            </div>
        </div>
    );
}