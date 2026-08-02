import { ProfileAvatar } from "./ProfileAvatar";
import { ProfileName } from "./ProfileName";
interface ProfileCardProps {
    name: string;
    email: string;
    avatarUrl: string | null;
    onSaveName: (name: string) => Promise<void>;
    onUploadAvatar: (file: File) => Promise<void>;
}

export function ProfileCard({
    name,
    email,
    avatarUrl,
    onSaveName,
    onUploadAvatar,
}: ProfileCardProps) {
    return (
        <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm">
            <ProfileAvatar
                name={name}
                avatarUrl={avatarUrl}
                onUpload={onUploadAvatar}
                size="md"
            />

            <div className="min-w-0 flex-1">
                <ProfileName name={name} onSave={onSaveName} />
                <div className="mt-1 text-sm text-muted-foreground">{email}</div>
            </div>
        </div>
    );
}