import { LogOut, Settings, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router";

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

import { UserAvatar } from "./UserAvatar";

export function UserMenu() {
    const profile = useProfileStore((state) => state.profile);

    const { signOut } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    async function handleLogout() {
        await signOut();
        navigate("/");
    }

    const handleProfile = () => {
        if (location.pathname !== "/dashboard/profile"){
            navigate("/dashboard/profile")
        }
    }

    const handleSettings = () => {
        if (location.pathname !== "/dashboard/settings"){
            navigate("/dashboard/settings")
        }
    }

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
                <UserAvatar/>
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

                <DropdownMenuItem onClick={handleProfile}>
                    <User />
                    Profile
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleSettings}>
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