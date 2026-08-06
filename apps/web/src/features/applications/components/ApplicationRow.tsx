import { Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { ScorePill } from "./ScorePill";
import type { Application, ApplicationStatus } from "../types/application";

interface ApplicationRowProps {
    application: Application;
    onView: (app: Application) => void;
    onStatusChange: (id: string, status: ApplicationStatus) => void;
    onDelete: (id: string) => void;
}

export function ApplicationRow({
    application,
    onView,
    onStatusChange,
    onDelete,
}: ApplicationRowProps) {
    return (
        <div className="border-b border-border hover:bg-muted/40 transition-colors">
            {/* Desktop View: Strict 12-Column Grid matching Header */}
            <div className="hidden sm:grid sm:grid-cols-12 gap-4 items-center px-4 py-3.5">
                {/* Col 1: Title & Company (5 Cols) */}
                <div className="col-span-5 min-w-0">
                    <h4 className="font-semibold text-sm text-foreground truncate">{application.title}</h4>
                    <p className="text-xs text-muted-foreground truncate">{application.company} • {application.location}</p>
                </div>

                {/* Col 2: Status Badge (3 Cols) */}
                <div className="col-span-3 min-w-0 flex items-center">
                    <StatusBadge status={application.status} />
                </div>

                {/* Col 3: Score Pill (2 Cols) */}
                <div className="col-span-2 min-w-0 flex items-center">
                    <ScorePill score={application.score} />
                </div>

                {/* Col 4: Action Controls (2 Cols) */}
                <div className="col-span-2 flex items-center justify-end gap-1.5 min-w-0">
                    <select
                        value={application.status}
                        onChange={(e) => onStatusChange(application.id, e.target.value as ApplicationStatus)}
                        className="h-8 rounded-md border border-input bg-background px-1.5 text-xs text-foreground outline-none focus:ring-1 focus:ring-ring shrink-0"
                    >
                        <option value="applied">Applied</option>
                        <option value="interviewing">Interviewing</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                    </select>

                    <Button variant="ghost" size="sm" onClick={() => onView(application)} className="h-8 w-8 p-0 shrink-0">
                        <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => onDelete(application.id)} className="h-8 w-8 p-0 text-destructive hover:text-destructive shrink-0">
                        <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                </div>
            </div>

            {/* Mobile View: Stacked Card Layout (< sm) */}
            <div className="flex flex-col gap-3 p-4 sm:hidden">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <h4 className="font-semibold text-sm text-foreground truncate">{application.title}</h4>
                        <p className="text-xs text-muted-foreground truncate">{application.company} • {application.location}</p>
                    </div>
                    <ScorePill score={application.score} />
                </div>

                <div className="flex items-center justify-between border-t border-border/50 pt-3 mt-1">
                    <StatusBadge status={application.status} />

                    <div className="flex items-center gap-1.5">
                        <select
                            value={application.status}
                            onChange={(e) => onStatusChange(application.id, e.target.value as ApplicationStatus)}
                            className="h-8 rounded-md border border-input bg-background px-2 text-xs text-foreground outline-none focus:ring-1 focus:ring-ring"
                        >
                            <option value="applied">Applied</option>
                            <option value="interviewing">Interviewing</option>
                            <option value="offer">Offer</option>
                            <option value="rejected">Rejected</option>
                        </select>

                        <Button variant="ghost" size="sm" onClick={() => onView(application)} className="h-8 w-8 p-0">
                            <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => onDelete(application.id)} className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}