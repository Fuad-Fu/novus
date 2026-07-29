import { Clock3 } from "lucide-react";

export function RecentActivity() {
    return (
        <section className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-2">
                <Clock3 className="h-5 w-5 text-muted-foreground" />

                <h2 className="text-lg font-semibold">
                    Recent Activity
                </h2>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center py-12 text-center">
                <Clock3 className="mb-4 h-10 w-10 text-muted-foreground/40" />

                <h3 className="text-base font-medium">
                    No recent activity
                </h3>

                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Your recent resumes, job applications, interviews, and AI
                    activities will appear here.
                </p>
            </div>
        </section>
    );
}