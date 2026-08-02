// features/applications/components/ApplicationModal.tsx

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Application, ApplicationStatus } from "../types/application";

interface ApplicationModalProps {
    application: Application | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (status: ApplicationStatus, notes: string) => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = ["applied", "interviewing", "offer", "rejected"];

export function ApplicationModal({ application, isOpen, onClose, onSave }: ApplicationModalProps) {
    // ✅ Initialize state directly from props (no effect needed)
    const [status, setStatus] = useState<ApplicationStatus>(
        application?.status || "applied"
    );
    const [notes, setNotes] = useState(application?.notes || "");

    // ✅ Only handle escape key and body scroll in effect
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    const handleSave = () => {
        onSave(status, notes);
    };

    if (!isOpen || !application) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-2xl">
                <div className="flex items-start justify-between gap-3 p-5">
                    <div>
                        <h2 className="text-lg font-bold">{application.title}</h2>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            {application.company} · {application.location}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="p-5 pt-0 space-y-4">
                    {/* Status */}
                    <div>
                        <label className="text-sm font-semibold block mb-1.5">Status</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                            className="w-full h-10 rounded-lg border border-border bg-background px-3 text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors"
                        >
                            {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                    {s.charAt(0).toUpperCase() + s.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Match Score */}
                    <div>
                        <label className="text-sm font-semibold block mb-1.5">Match Score</label>
                        <div className="flex items-center gap-3">
                            <div className="text-2xl font-bold">{application.score}%</div>
                            <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-primary transition-all"
                                    style={{ width: `${application.score}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="text-sm font-semibold block mb-1.5" htmlFor="modalNotes">
                            Notes
                        </label>
                        <textarea
                            id="modalNotes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={4}
                            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm resize-y focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors placeholder:text-muted-foreground"
                            placeholder="Add interview notes, follow-up reminders, or key takeaways…"
                        />
                    </div>

                    {/* Timeline */}
                    <div>
                        <label className="text-sm font-semibold block mb-2">Timeline</label>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3 text-sm">
                                <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                <span className="text-muted-foreground">Applied — {application.date}</span>
                            </div>
                            {application.status === "interviewing" && (
                                <div className="flex items-center gap-3 text-sm">
                                    <span className="w-2 h-2 rounded-full bg-[#b8863b] flex-shrink-0" />
                                    <span className="text-muted-foreground">Interviewing — {application.date}</span>
                                </div>
                            )}
                            {application.status === "offer" && (
                                <div className="flex items-center gap-3 text-sm">
                                    <span className="w-2 h-2 rounded-full bg-[#2f6f9e] flex-shrink-0" />
                                    <span className="text-muted-foreground">Offer — {application.date}</span>
                                </div>
                            )}
                            {application.status === "rejected" && (
                                <div className="flex items-center gap-3 text-sm">
                                    <span className="w-2 h-2 rounded-full bg-muted-foreground flex-shrink-0" />
                                    <span className="text-muted-foreground">Rejected — {application.date}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-2 border-t border-border p-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 rounded-lg text-sm font-semibold bg-foreground text-background hover:opacity-85 transition-opacity"
                    >
                        Save changes
                    </button>
                </div>
            </div>
        </div>
    );
}