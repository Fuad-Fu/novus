import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProfileStore } from "@/features/auth/stores/profile.store";


interface PreferencesSectionProps {
    onEdit: () => void;
}

export function PreferencesSection({ onEdit }: PreferencesSectionProps) {


    const profile = useProfileStore((state) => state.profile);


    if (!profile) {
        return (
            <div className="rounded-xl border bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold">Preferences</span>
                    <Button variant="outline" size="sm" onClick={onEdit}>
                        Edit
                    </Button>
                </div>
                <p className="text-sm text-muted-foreground">No preferences set</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Preferences</span>
                <Button variant="outline" size="sm" onClick={onEdit}>
                    <Pencil className="mr-1.5 h-3 w-3" />
                    Edit
                </Button>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
                {profile?.job_titles?.map((title) => (
                    <span
                        key={title}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                        {title}
                    </span>
                ))}
                {profile?.job_titles?.length === 0 && (
                    <span className="text-sm text-muted-foreground">No titles set</span>
                )}
            </div>

            <div className="space-y-0">
                <div className="flex justify-between gap-3 py-2 text-sm border-b">
                    <span className="text-muted-foreground">Experience level</span>
                    <span className="font-semibold uppercase">
                        {profile?.experience_level
                            ? profile?.experience_level
                            : "Not specified"}
                    </span>
                </div>
                <div className="flex justify-between gap-3 py-2 text-sm">
                    <span className="text-muted-foreground">Work mode</span>
                    <span className="font-semibold uppercase">
                        {(profile?.employment_types?.length ?? 0) > 0
                            ? profile.employment_types!.join(", ")
                            : "No preference"}
                    </span>
                </div>
            </div>
        </div>
    );
}