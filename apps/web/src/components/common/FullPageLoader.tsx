import { useLocation } from "react-router";
import { cn } from "@/lib/utils";

export default function FullPageLoader() {
    const location = useLocation();

    // Check if the current route is landing page
    const isOnLanding = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register"  || location.pathname === "/forgot-password" || location.pathname === "/reset-password";

    return (
        <div
            className={cn(
                "flex min-h-screen items-center justify-center bg-background text-foreground transition-colors duration-200",
                isOnLanding && "dark"
            )}
        >
            <div className="flex flex-col items-center gap-4">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary" />
                <p className="text-sm text-muted-foreground">
                    Loading...
                </p>
            </div>
        </div>
    );
}