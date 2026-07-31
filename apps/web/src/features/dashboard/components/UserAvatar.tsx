import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useProfileStore } from "@/features/auth/stores/profile.store";

interface UserAvatarProps {
    size?: "sm" | "md" | "lg";
}

const sizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
};

export function UserAvatar({ size = "md" }: UserAvatarProps) {
    const profile = useProfileStore((state) => state.profile);

    const initials =
        profile?.full_name
            ?.split(" ")
            .map((name) => name[0])
            .join("")
            .slice(0, 2)
            .toUpperCase() ?? "U";

    return (
        <Avatar className={sizes[size]}>
            <AvatarImage src={profile?.avatar_url ?? undefined} />
            <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
    );
}