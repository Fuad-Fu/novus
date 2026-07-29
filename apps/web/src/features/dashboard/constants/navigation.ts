import {
    LayoutDashboard,
    FileText,
    Briefcase,
    Sparkles,
    Settings,
} from "lucide-react";

import type { NavigationItem } from "../types";

export const navigation: NavigationItem[] = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Resumes",
        href: "/dashboard/resumes",
        icon: FileText,
    },
    {
        title: "Applications",
        href: "/dashboard/applications",
        icon: Briefcase,
    },
    {
        title: "AI Coach",
        href: "/dashboard/ai",
        icon: Sparkles,
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];