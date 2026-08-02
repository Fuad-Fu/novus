import { useState } from "react";
import { toast } from "sonner";
import {
    AppearanceSection,
    PlanSection,
    PasswordSection,
    DangerZone,
} from "../components";

import { useSettings } from "../hooks/useSettings";

export default function SettingsPage() {
    const settings = useSettings();
    const [isDeleting, setIsDeleting] = useState(false);

  

    const handleUpgrade = async () => {
        try {
            await settings.upgradePlan();
            toast.success("Plan upgraded to Premium!");
        } catch {
            toast.error("Failed to upgrade plan");
        }
    };

    const handleDeleteAccount = async () => {
        setIsDeleting(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            toast.success("Account deleted successfully");
        } catch {
            toast.error("Failed to delete account");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl space-y-4">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Your account, connections, and plan.
                </p>
            </div>

            <AppearanceSection />

            <PlanSection
                plan={settings.plan}
                usage={settings.usage}
                loading={settings.loading}
                onUpgrade={handleUpgrade}
            />

            <PasswordSection />

            <DangerZone
                onDeleteAccount={handleDeleteAccount}
                isDeleting={isDeleting}
            />
        </div>
    );
}