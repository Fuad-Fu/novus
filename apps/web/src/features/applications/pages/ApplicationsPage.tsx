// features/applications/pages/ApplicationsPage.tsx

import { useState } from "react";
import { toast } from "sonner";
import {
    ApplicationRow,
    ApplicationStats,
    ApplicationFilters,
    ApplicationModal,
    ApplicationEmptyState,
} from "../components";
import { useApplications } from "../hooks/useApplications";
import type { ApplicationStatus } from "../types/application";

export default function ApplicationsPage() {
    const {
        applications,
        loading,
        stats,
        filters,
        setSearch,
        setStatusFilter,
        setSort,
        updateStatus,
        updateNotes,
        deleteApplication,
    } = useApplications();

    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const selectedApplication = applications.find((a) => a.id === selectedId) || null;

    const handleView = (id: string) => {
        setSelectedId(id);
        setIsModalOpen(true);
    };

    const handleMove = async (id: string, status: ApplicationStatus) => {
        await updateStatus(id, status);
        toast.success(`Moved application to ${status.charAt(0).toUpperCase() + status.slice(1)}`);
    };

    const handleDelete = async (id: string) => {
        await deleteApplication(id);
        toast.success("Application deleted");
    };

    const handleModalSave = async (status: ApplicationStatus, notes: string) => {
        if (selectedId) {
            await updateNotes(selectedId, notes);
            if (selectedApplication?.status !== status) {
                await updateStatus(selectedId, status);
            }
            toast.success("Application updated");
            setIsModalOpen(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                <div className="h-8 w-48 animate-pulse rounded bg-muted" />
                <div className="h-4 w-64 animate-pulse rounded bg-muted mt-1" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-24 animate-pulse rounded-xl bg-muted" />
                    ))}
                </div>
                <div className="h-12 animate-pulse rounded-xl bg-muted mt-6" />
                <div className="space-y-2 mt-4">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-16 animate-pulse rounded-xl bg-muted" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight">Applications</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Track and manage all your job applications in one place.
                </p>
            </div>

            <ApplicationStats stats={stats} />

            <ApplicationFilters
                search={filters.search}
                status={filters.status}
                sort={filters.sort}
                onSearchChange={setSearch}
                onStatusChange={setStatusFilter}
                onSortChange={setSort}
            />

            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <div className="hidden sm:grid grid-cols-4 gap-4 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/20">
                    <div>Job</div>
                    <div>Company</div>
                    <div>Status</div>
                    <div className="text-right">Actions</div>
                </div>

                {applications.length === 0 ? (
                    <ApplicationEmptyState />
                ) : (
                    applications.map((app) => (
                        <ApplicationRow
                            key={app.id}
                            application={app}
                            onView={handleView}
                            onMove={handleMove}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>

            <ApplicationModal
                application={selectedApplication}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleModalSave}
            />
        </div>
    );
}