import { useState } from "react";
import {
    AlertCircle,
    Download,
    ExternalLink,
    Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useProfileStore } from "@/features/auth";

interface ResumeDocumentViewerProps {
    className?: string;
}

export function ResumeDocumentViewer({
    className,
}: ResumeDocumentViewerProps) {
    const { profile } = useProfileStore();

    const resumeUrl = profile?.resume_url ?? null;

    const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
    const [errorUrl, setErrorUrl] = useState<string | null>(null);

    const loading =
        Boolean(resumeUrl) &&
        loadedUrl !== resumeUrl &&
        errorUrl !== resumeUrl;

    const error = Boolean(resumeUrl) && errorUrl === resumeUrl;

    const handleLoad = () => {
        if (!resumeUrl) return;

        setLoadedUrl(resumeUrl);
        setErrorUrl(null);
    };

    const handleError = () => {
        if (!resumeUrl) return;

        setErrorUrl(resumeUrl);
        setLoadedUrl(null);
    };

    if (!resumeUrl) {
        return (
            <div
                className={cn(
                    "flex min-h-180 items-center justify-center rounded-2xl border border-border bg-muted/30",
                    className,
                )}
            >
                <div className="text-center">
                    <AlertCircle className="mx-auto h-8 w-8 text-muted-foreground" />

                    <p className="mt-3 text-sm font-medium">
                        Resume unavailable
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                        We couldn't find your uploaded resume.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "flex min-h-240 flex-col overflow-hidden rounded-2xl border border-border bg-muted/30",
                className,
            )}
        >
            {/* Viewer toolbar */}
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-3">
                <div>
                    <span className="text-xs font-medium text-muted-foreground">
                        Resume Preview
                    </span>
                </div>

                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        title="Open PDF in new tab"
                    >
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <ExternalLink className="h-4 w-4" />
                        </a>
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        title="Download PDF"
                    >
                        <a
                            href={resumeUrl}
                            download
                        >
                            <Download className="h-4 w-4" />
                        </a>
                    </Button>
                </div>
            </div>

            {/* PDF */}
            <div className="relative flex-1 overflow-hidden bg-muted/40">
                {loading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted/40">
                        <div className="flex flex-col items-center gap-3">
                            <Loader2 className="h-6 w-6 animate-spin text-primary" />

                            <p className="text-xs text-muted-foreground">
                                Loading resume...
                            </p>
                        </div>
                    </div>
                )}

                {error ? (
                    <div className="flex h-full min-h-170 items-center justify-center">
                        <div className="max-w-sm px-6 text-center">
                            <AlertCircle className="mx-auto h-8 w-8 text-destructive" />

                            <p className="mt-3 text-sm font-semibold">
                                Unable to display resume
                            </p>

                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                The PDF could not be loaded in the viewer.
                                Try opening it in a new tab instead.
                            </p>

                            <Button
                                variant="outline"
                                size="sm"
                                className="mt-4 gap-2 rounded-xl"
                            >
                                <a
                                    href={resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                    Open PDF
                                </a>
                            </Button>
                        </div>
                    </div>
                ) : (
                    <iframe
                        src={resumeUrl}
                        title="Resume PDF"
                        className="h-full min-h-240 w-full border-0"
                        onLoad={handleLoad}
                        onError={handleError}
                    />
                )}
            </div>
        </div>
    );
}