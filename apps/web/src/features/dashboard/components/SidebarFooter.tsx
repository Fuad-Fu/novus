import { Ellipsis, LogOut, Moon, Settings, User } from "lucide-react";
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
                        <User className="mr-2 h-4 w-4" />
                        Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => toast.info("Settings coming soon")}
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => toast.info("Theme switch coming soon")}
                    >
                        <Moon className="mr-2 h-4 w-4" />
                        Theme
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        onClick={handleLogout}
                        variant="destructive"
                    >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                    </DropdownMenuItem>

                </DropdownMenuContent>

            </DropdownMenu>

        </div>
    );
}