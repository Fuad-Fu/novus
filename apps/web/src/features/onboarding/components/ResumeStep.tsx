import { useCallback } from "react";
import { FileText, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ResumeStepProps {
    file: File | null;
    onFileSelect: (file: File | null) => void;
}

const ACCEPTED_TYPES = [".pdf", ".docx"];
const MAX_BYTES = 5 * 1024 * 1024;

function formatSize(bytes: number) {
    const kb = bytes / 1024;

    if (kb < 1024) {
        return `${Math.round(kb)} KB`;
    }

    return `${(kb / 1024).toFixed(1)} MB`;
}

export function ResumeStep({
    file,
    onFileSelect,
}: ResumeStepProps) {
    const handleFile = useCallback(
        (selected: File | null) => {
            if (!selected) return;

            const ext = selected.name
                .split(".")
                .pop()
                ?.toLowerCase();

            if (
                !ext ||
                !ACCEPTED_TYPES.includes(`.${ext}`)
            ) {
                return;
            }

            if (selected.size > MAX_BYTES) {
                return;
            }

            onFileSelect(selected);
        },
        [onFileSelect]
    );

    function onDrop(
        e: React.DragEvent<HTMLDivElement>
    ) {
        e.preventDefault();

        const dropped =
            e.dataTransfer.files?.[0];

        if (dropped) {
            handleFile(dropped);
        }
    }

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">
                    Upload your resume
                </h1>

                <p className="text-muted-foreground">
                    Optional. Upload your master
                    resume and Novus will tailor it
                    for every application.
                </p>
            </div>

            {!file ? (
                <Card
                    onClick={() =>
                        document
                            .getElementById(
                                "resume-input"
                            )
                            ?.click()
                    }
                    onDragOver={(e) =>
                        e.preventDefault()
                    }
                    onDrop={onDrop}
                    tabIndex={0}
                    role="button"
                    className="cursor-pointer rounded-2xl border-2 border-dashed p-12 transition-colors hover:border-primary hover:bg-muted/30 focus-visible:outline-none"
                >
                    <div className="flex flex-col items-center gap-5 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                            <Upload className="h-7 w-7 text-primary" />
                        </div>

                        <div className="space-y-1">
                            <h3 className="font-semibold">
                                Drag & drop your
                                resume
                            </h3>

                            <p className="text-sm text-muted-foreground">
                                or click to browse
                            </p>

                            <p className="text-xs text-muted-foreground">
                                PDF or DOCX • Max
                                5 MB
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                        >
                            Choose File
                        </Button>
                    </div>

                    <input
                        id="resume-input"
                        type="file"
                        accept=".pdf,.docx"
                        className="hidden"
                        onChange={(e) =>
                            handleFile(
                                e.target.files?.[0] ??
                                    null
                            )
                        }
                    />
                </Card>
            ) : (
                <Card className="rounded-2xl p-5">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <FileText className="h-6 w-6 text-primary" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                                {file.name}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                {formatSize(
                                    file.size
                                )}
                            </p>
                        </div>

                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() =>
                                onFileSelect(null)
                            }
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </Card>
            )}

            <p className="text-sm text-muted-foreground">
                You can always upload or replace
                your resume later from Settings.
            </p>
        </div>
    );
}