import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface DangerZoneProps {
    onDeleteAccount: () => Promise<void>;
    isDeleting: boolean;
}

export function DangerZone({ onDeleteAccount, isDeleting }: DangerZoneProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [confirmText, setConfirmText] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleDelete = async () => {
        if (confirmText !== "delete my account") return;
        setErrorMessage(null);

        try {
            await onDeleteAccount();
            setIsDialogOpen(false);
            setConfirmText("");
        } catch (err) {
            setErrorMessage(
                err instanceof Error ? err.message : "Failed to delete account."
            );
        }
    };

    return (
        <>
            <Card className="border border-destructive/30 bg-destructive/5 p-5 shadow-xs sm:p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-destructive block mb-1">
                    Danger Zone
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    Permanently delete your account, saved resume, matching history, and preferences.
                </p>

                <Button
                    variant="destructive"
                    size="sm"
                    className="h-9 w-full font-medium"
                    onClick={() => setIsDialogOpen(true)}
                >
                    Delete account
                </Button>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-md border border-border bg-card">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-destructive text-base">
                            <AlertTriangle className="h-4 w-4" />
                            Delete Account
                        </DialogTitle>
                        <DialogDescription className="text-xs text-muted-foreground">
                            This action cannot be undone. This will permanently remove your account, parsed resume data, preferences, and all history.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-3 py-2">
                        <p className="text-xs text-foreground font-medium">
                            Type <span className="font-bold select-all">delete my account</span> to confirm:
                        </p>
                        <Input
                            type="text"
                            value={confirmText}
                            onChange={(e) => setConfirmText(e.target.value)}
                            placeholder="delete my account"
                            className="h-9 text-sm"
                            autoFocus
                        />

                        {errorMessage && (
                            <p className="text-xs text-destructive font-medium">
                                {errorMessage}
                            </p>
                        )}
                    </div>

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-xs"
                            onClick={() => {
                                setIsDialogOpen(false);
                                setConfirmText("");
                                setErrorMessage(null);
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            size="sm"
                            className="h-8 text-xs font-medium"
                            onClick={handleDelete}
                            disabled={confirmText !== "delete my account" || isDeleting}
                        >
                            {isDeleting ? (
                                <>
                                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                "Confirm Deletion"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}