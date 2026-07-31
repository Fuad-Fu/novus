import { Ellipsis, LogOut, Settings, User } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useAuth } from "@/features/auth/hooks";
import { useProfileStore } from "@/features/auth/stores/profile.store";

import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";

import { UserAvatar } from "./UserAvatar";

export function SidebarFooter() {
    const navigate = useNavigate();

    const profile = useProfileStore((state) => state.profile);

    const { signOut } = useAuth();

    async function handleLogout() {
        await signOut();

        toast.success("Signed out successfully.");

        navigate("/");
    }

    return (
        <div className="border-t p-3">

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
          "
                >

                    <div className="flex items-center gap-3">

                        <UserAvatar />

                        <div className="min-w-0 text-left">

                            <p className="truncate text-sm font-medium">
                                {profile?.full_name ?? "User"}
                            </p>

                            <p className="truncate text-xs text-muted-foreground">
                                {profile?.email}
                            </p>

                        </div>

                    </div>

                    <Ellipsis className="h-4 w-4 text-muted-foreground" />

                </DropdownMenuTrigger>

                <DropdownMenuContent
                    side="top"
                    align="start"
                    className="w-64"
                >

                    <div className="flex items-center gap-3 p-2">

                        <UserAvatar />

                        <div>

                            <p className="font-medium">
                                {profile?.full_name ?? "User"}
                            </p>

                            <p className="text-xs text-muted-foreground">
                                {profile?.email}
                            </p>

                        </div>

                    </div>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        onClick={() => toast.info("Profile coming soon")}
                    >
                        <User  />
                        Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => toast.info("Settings coming soon")}
                    >
                        <Settings />
                        Settings
                    </DropdownMenuItem>

                    <ThemeSwitcher />

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        onClick={handleLogout}
                        variant="destructive"
                    >
                        <LogOut />
                        Sign Out
                    </DropdownMenuItem>

                </DropdownMenuContent>

            </DropdownMenu>

        </div>
    );
}