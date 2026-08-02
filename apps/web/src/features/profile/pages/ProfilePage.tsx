import { useState } from "react";
import { toast } from "sonner";
import {
    ProfileCard,
    ResumeSection,
    ResumeUploadModal,
    PreferencesSection,
    PreferencesEditModal,
} from "../components";
import { useProfile } from "@/features/auth";
import { useProfileStore } from "@/features/auth";
import { useResume } from "../hooks/useResume";
import { usePreferences } from "../hooks/usePreferences";
import type{ UserPreferences } from "../types/profile";

export default function ProfilePage() {
    const {updateProfile} = usePreferences();
    const {uploading, uploadResume, fetchResumeInfo } = useResume();

    const { loading, uploadAvatar, updateName } = useProfile();
    const {profile} = useProfileStore();


    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
    const [isPrefsModalOpen, setIsPrefsModalOpen] = useState(false);
    const [isSavingPrefs, setIsSavingPrefs] = useState(false);

    const handleUploadResume = async (file: File) => {
        try {
            await uploadResume(file);
            toast.success("Resume uploaded successfully");
        } catch {
            toast.error("Failed to upload resume");
        }
    };

    const handleUploadAvatar = async (file: File) => {
        try {
            await uploadAvatar(file);
            toast.success("Image uploaded successfully");
        } catch {
            toast.error("Failed to upload image");
        }
    };

    const handleChangeName = async (name: string) => {
        try {
            await updateName(name);
            toast.success("Name updated successfully");
        } catch {
            toast.error("Failed to change name");
        }
    };

    const handleSavePreferences = async (prefs: UserPreferences) => {
        if (!prefs) return;
        setIsSavingPrefs(true);
        try {
            await updateProfile({
                job_titles: prefs.jobTitles,
                experience_level: prefs.experienceLevel,
                employment_types: prefs.workModes,
                
            })
            toast.success("Preferences updated");
            setIsPrefsModalOpen(false);
        } catch {
            toast.error("Failed to update preferences");
        } finally {
            setIsSavingPrefs(false);
        }
    };

    if (loading) {
        return (
            <div className="mx-auto max-w-3xl space-y-4">
                <div className="h-8 w-48 animate-pulse rounded bg-muted" />
                <div className="h-24 animate-pulse rounded-xl bg-muted" />
                <div className="h-48 animate-pulse rounded-xl bg-muted" />
                <div className="h-48 animate-pulse rounded-xl bg-muted" />
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl space-y-4">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    What Novus uses to find and score your matches.
                </p>
            </div>

            {profile && (
                <ProfileCard
                    name={profile?.full_name ?? "User"}
                    email={profile?.email ?? "user@example.com"}
                    avatarUrl={profile?.avatar_url ?? null}
                    onSaveName={handleChangeName}
                    onUploadAvatar={handleUploadAvatar}
                />
            )}

            <ResumeSection
                fetchResumeInfo={fetchResumeInfo}
                onReplace={() => setIsResumeModalOpen(true)}
            />

            <PreferencesSection
                onEdit={() => setIsPrefsModalOpen(true)}
            />

            <ResumeUploadModal
                isOpen={isResumeModalOpen}
                onClose={() => setIsResumeModalOpen(false)}
                onUpload={handleUploadResume}
                isUploading={uploading}
            />

            <PreferencesEditModal
                isOpen={isPrefsModalOpen}
                onClose={() => setIsPrefsModalOpen(false)}
                onSave={handleSavePreferences}
                isSaving={isSavingPrefs}
            />
        </div>
    );
}