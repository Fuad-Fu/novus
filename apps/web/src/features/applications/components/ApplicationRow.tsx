// features/applications/components/ApplicationRow.tsx

import { useState } from "react";
import { StatusBadge } from "./StatusBadge";
import { ScorePill } from "./ScorePill";
import type { Application, ApplicationStatus } from "../types/application";

interface ApplicationRowProps {
    application: Application;
    onView: (id: string) => void;
    onMove: (id: string, status: ApplicationStatus) => void;
    onDelete: (id: string) => void;
}

const STATUS_OPTIONS: ApplicationStatus[] = ["applied", "interviewing", "offer", "rejected"];

export function ApplicationRow({ application, onView, onMove, onDelete }: ApplicationRowProps) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = () => {
        if (!confirm("Delete this application?")) return;
        setIsDeleting(true);
        onDelete(application.id);
    };

    return (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[2fr_1.5fr_1.2fr_0.8fr_1.2fr] items-center px-4 py-3.5 border-b border-border hover:bg-muted/50 transition-colors">
            <div>
                <div className="font-semibold text-sm truncate">{application.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5 sm:hidden">
                    {application.company} · {application.location}
                </div>
            </div>

            <div className="hidden sm:block">
                <div className="text-sm">{application.company}</div>
                <div className="text-xs text-muted-foreground">{application.location}</div>
            </div>

            <div>
                <StatusBadge status={application.status} />
            </div>

            <div>
                <ScorePill score={application.score} />
            </div>

            <div className="flex flex-wrap items-center gap-1">
                <button
                    onClick={() => onView(application.id)}
                    className="px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                >
                    View
                </button>

                <select
                    value=""
                    onChange={(e) => {
                        const status = e.target.value as ApplicationStatus;
                        if (status) {
                            onMove(application.id, status);
                            e.target.value = "";
                        }
                    }}
                    className="px-2 py-1 text-xs border border-border rounded-md bg-transparent text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20 transition-colors"
                >
                    <option value="">Move</option>
                    {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                    ))}
                </select>

                <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors disabled:opacity-50"
                >
                    {isDeleting ? "..." : "Delete"}
                </button>
            </div>
        </div>
    );
}