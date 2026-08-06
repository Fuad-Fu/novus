import { useState } from "react";
import { toast } from "sonner";
import { useApplications } from "../hooks/useApplications";
import { ApplicationStatsGrid } from "../components/ApplicationStatsGrid";
import { ApplicationFilters } from "../components/ApplicationFilters";
import { ApplicationRow } from "../components/ApplicationRow";
import { ApplicationModal } from "../components/ApplicationModal";
import { ApplicationEmptyState } from "../components/ApplicationEmptyState";
import type { Application } from "../types/application";

export default function ApplicationsPage() {
    const {
        applications,
        loading,
        stats,
        search,
        statusFilter,
        sort,
        setSearch,
        setStatusFilter,
        setSort,
        updateStatus,
        updateNotes,
        deleteApplication,
    } = useApplications();

    const [selectedApp, setSelectedApp] = useState<Application | null>(null);

    const handleUpdateNotes = async (id: string, notes: string) => {
        await updateNotes(id, notes);
        setSelectedApp(null);
        toast.success("Notes updated");
    };

    const handleDelete = async (id: string) => {
        await deleteApplication(id);
        toast.success("Application deleted");
    };

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-4">
                <div className="h-8 w-48 animate-pulse rounded bg-muted" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
                    ))}
                </div>
                <div className="h-12 animate-pulse rounded-xl bg-muted" />
                <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 animate-pulse rounded-xl bg-muted" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">Applications</h1>
                <p className="text-xs text-muted-foreground mt-1">
                    Track and manage your application pipeline in real time.
                </p>
            </div>

            {/* Key Metrics */}
            <ApplicationStatsGrid stats={stats} />

            {/* Filter & Search Bar */}
            <ApplicationFilters
                search={search}
                statusFilter={statusFilter}
                sort={sort}
                onSearchChange={setSearch}
                onStatusChange={setStatusFilter}
                onSortChange={setSort}
            />

            {/* Applications List */}
            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
                {/* Header strictly matched with row column spans: 5 / 3 / 2 / 2 */}
                <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/20">
                    <div className="col-span-5">Job & Company</div>
                    <div className="col-span-3">Status</div>
                    <div className="col-span-2">Match Score</div>
                    <div className="col-span-2">Actions</div>
                </div>

                {applications.length === 0 ? (
                    <ApplicationEmptyState />
                ) : (
                    applications.map((app) => (
                        <ApplicationRow
                            key={app.id}
                            application={app}
                            onView={(a) => setSelectedApp(a)}
                            onStatusChange={updateStatus}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>

            {/* Details Modal */}
            <ApplicationModal
                application={selectedApp}
                isOpen={!!selectedApp}
                onClose={() => setSelectedApp(null)}
                onSave={handleUpdateNotes}
            />
        </div>
    );
}