import { Skeleton } from "@/components/ui/skeleton";

export function JobSkeleton() {
    return (
        <div className="rounded-xl border bg-card p-5">
            <div className="flex items-start justify-between gap-4">
                <div className="flex flex-1 gap-4">
                    <Skeleton className="h-11 w-11 rounded-xl" />

                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-56" />
                        <Skeleton className="h-4 w-40" />

                        <div className="flex gap-3">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-3 w-20" />
                        </div>
                    </div>
                </div>

                <Skeleton className="h-13 w-13 rounded-full" />
            </div>

            <div className="mt-5">
                <Skeleton className="mb-2 h-3 w-28" />

                <div className="flex gap-2">
                    <Skeleton className="h-7 w-24 rounded-full" />
                    <Skeleton className="h-7 w-20 rounded-full" />
                    <Skeleton className="h-7 w-16 rounded-full" />
                </div>
            </div>

            <div className="mt-5 space-y-2 rounded-lg bg-muted/50 p-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>

            <div className="mt-5 flex justify-end gap-2">
                <Skeleton className="h-9 w-20 rounded-md" />
                <Skeleton className="h-9 w-20 rounded-md" />
                <Skeleton className="h-9 w-24 rounded-md" />
            </div>
        </div>
    );
}