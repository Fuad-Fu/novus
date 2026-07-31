import { LogOut, Settings, User } from "lucide-react";
import { useNavigate } from "react-router";

import { useAuth } from "@/features/auth/hooks";
import { useProfileStore } from "@/features/auth/stores/profile.store";

import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

export function UserMenu() {
    const profile = useProfileStore((state) => state.profile);

    const { signOut } = useAuth();

    const navigate = useNavigate();

    async function handleLogout() {
        await signOut();
        navigate("/");
    }

    const initials =
        profile?.full_name
            ?.split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase() ?? "U";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                    className="
            flex
            w-full
            items-center
            justify-between
            rounded-xl
            p-2
            transition-colors
            hover:bg-accent
          ">
                <Avatar>
                    <AvatarImage
                        src={profile?.avatar_url ?? undefined}
                        alt={profile?.full_name ?? "User"}
                        sizes="lg"
                    />

                    <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                className="w-64"
            >
                <div className="px-2 py-2">
                    <p className="font-medium">{profile?.full_name}</p>
                    <p className="text-sm text-muted-foreground">
                        {profile?.email}
                    </p>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem>
                    <User />
                    Profile
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <Settings />
                    Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <ThemeSwitcher />

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    variant="destructive"
                    onClick={handleLogout}
                >
                    <LogOut />
                    Sign out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}