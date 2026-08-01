import { useProfileStore } from "@/features/auth/stores/profile.store";


export function UserAvatar() {
    const profile = useProfileStore((state) => state.profile);

    function getInitials(name: string): string {
        return name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase();
    }

    return (
        <div className="relative shrink-0 w-10 h-10">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground overflow-hidden">
                {profile?.avatar_url ? (
                    <img
                        src={profile?.avatar_url ?? undefined}
                        alt={profile?.full_name ?? "User"}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <span className="font-bold text-md">
                        {getInitials(profile?.full_name ?? "User")}
                    </span>
                )}
            </div>
        </div>
    );
}