import { useRef } from "react";
import {
    FileUp,
    Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    ReviewHeader,
    ReviewLoading,
    ResumeDocumentViewer,
    ReviewInspector,
} from "../components";

import { useResumeReview } from "../hooks/useResumeReview";

export default function ResumeReviewPage() {
    const {
        data,
        loading,
        error,
        uploadAndReanalyze,
    } = useResumeReview();



    const emptyFileInputRef =
        useRef<HTMLInputElement>(null); 
    if (loading) {
        return (
            <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
                <ReviewLoading />
            </main>
        );
    }

    if (error || !data) {
        return (
            <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
                <input
                    ref={emptyFileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (file) {
                            void uploadAndReanalyze(file);
                        }
                    }}
                />

                <div className="flex flex-col items-center justify-center space-y-4 rounded-2xl border border-border bg-card p-8 text-center shadow-xs">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <FileUp className="h-6 w-6" />
                    </div>

                    <div className="space-y-1">
                        <h2 className="text-lg font-bold text-foreground">
                            No Resume Review Found
                        </h2>

                        <p className="max-w-md text-sm text-muted-foreground">
                            Upload a resume to generate an AI-powered review
                            with ATS insights and actionable recommendations.
                        </p>
                    </div>

                    <Button
                        size="sm"
                        onClick={() =>
                            emptyFileInputRef.current?.click()
                        }
                        className="cursor-pointer gap-2 rounded-xl"
                    >
                        <Upload className="h-4 w-4" />
                        Upload Resume
                    </Button>
                </div>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
            <ReviewHeader
                reviewedAt={data.reviewedAt}
                onUploadNew={uploadAndReanalyze}
                isUploading={loading}
            />

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_430px]">
                <section className="min-w-0">
                    <ResumeDocumentViewer/>
                </section>

                <aside className="min-w-0 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto lg:pr-1">
                    <ReviewInspector />
                </aside>
            </div>
        </main>
    );
}