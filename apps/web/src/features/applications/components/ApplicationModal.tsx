import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Application } from "../types/application";

interface ApplicationModalProps {
    application: Application | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (id: string, notes: string) => void;
}

export function ApplicationModal({
    application,
    isOpen,
    onClose,
    onSave,
}: ApplicationModalProps) {
    const [notes, setNotes] = useState(application?.notes || "");

    const [prevApplication, setPrevApplication] = useState(application);

    // Adjust local state during render when the application prop changes
    if (application !== prevApplication) {
        setPrevApplication(application);
        setNotes(application?.notes || "");
    }

    if (!isOpen || !application) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="text-base font-bold text-foreground">{application.title}</h3>
                        <p className="text-xs text-muted-foreground">{application.company} • {application.location}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                        <X className="h-4 w-4" />
                    </Button>
                </div>

                <div className="mt-4 space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-foreground">Application Notes</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={5}
                            placeholder="Add interview notes, next steps, or recruiters' feedback..."
                            className="mt-1.5 w-full rounded-md border border-input bg-background p-3 text-xs text-foreground outline-none focus:ring-1 focus:ring-ring"
                        />
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
                    <Button variant="ghost" size="sm" onClick={onClose} className="h-8 text-xs font-medium">
                        Cancel
                    </Button>
                    <Button size="sm" onClick={() => onSave(application.id, notes)} className="h-8 text-xs font-medium">
                        Save Changes
                    </Button>
                </div>
            </div>
        </div>
    );
}