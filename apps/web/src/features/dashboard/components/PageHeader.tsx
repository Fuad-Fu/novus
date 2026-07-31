

import { useProfileStore } from "@/features/auth/stores/profile.store";

interface PageHeaderProps {
    action?: React.ReactNode;
}

export function PageHeader({
    action,
}: PageHeaderProps) {
    const profile = useProfileStore((state) => state.profile);

    const firstName =
        profile?.full_name?.split(" ")[0] ?? "there";

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good morning"
            : hour < 18
                ? "Good afternoon"
                : "Good evening";

    const title =
        profile?.job_titles?.length
            ? `You're preparing for ${profile.job_titles[0]} roles.`
            : "Let's continue building your career.";

    return (
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                    Dashboard
                </span>

                <h1 className="text-3xl font-bold tracking-tight">
                    {greeting}, {firstName}.
                </h1>

                <p className="max-w-2xl text-muted-foreground">
                    {title}
                </p>
            </div>

            <div className="shrink-0">
                {action}
            </div>
        </div>
    );
}