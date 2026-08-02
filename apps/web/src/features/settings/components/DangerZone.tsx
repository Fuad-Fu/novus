import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface DangerZoneProps {
    onDeleteAccount: () => Promise<void>;
    isDeleting: boolean;
}

export function DangerZone({ onDeleteAccount, isDeleting }: DangerZoneProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [confirmText, setConfirmText] = useState("");

    const handleDelete = async () => {
        if (confirmText !== "delete my account") return;
        await onDeleteAccount();
        setIsDialogOpen(false);
        setConfirmText("");
    };

    return (
        <>
            <div className="rounded-xl border border-destructive/50 bg-destructive/5 p-4 transition-colors">
                <span className="text-sm font-semibold text-destructive block mb-2.5">
                    Danger zone
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3.5">
                    Permanently delete your account, resume, preferences, and application history.
                </p>

                <Button
                    variant="destructive"
                    className="w-full"
                    onClick={() => setIsDialogOpen(true)}
                >
                    Delete account
                </Button>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive">
                            <AlertTriangle className="h-5 w-5" />
                            Delete account
                        </DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. This will permanently delete your
                            account, resume, preferences, and all application history.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <p className="text-sm font-medium">
                            Type <span className="font-bold">delete my account</span> to confirm:
                        </p>
                        <input
                            type="text"
                            value={confirmText}
                            onChange={(e) => setConfirmText(e.target.value)}
                            placeholder="delete my account"
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-destructive focus:outline-none focus:ring-2 focus:ring-destructive/20"
                            autoFocus
                        />
                    </div>

                    <DialogFooter className="gap-2">
                        <Button
                            variant="ghost"
                            onClick={() => {
                                setIsDialogOpen(false);
                                setConfirmText("");
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={confirmText !== "delete my account" || isDeleting}
                        >
                            {isDeleting ? "Deleting..." : "Delete account"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}