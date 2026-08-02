import {
    LayoutDashboard,
    Mail,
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
        title: "Job Digest",
        href: "/dashboard/job-digest",
        icon: Mail,
    },
    {
        title: "Applications",
        href: "/dashboard/applications",
        icon: Briefcase,
    },
    {
        title: "AI Coach",
        href: "/dashboard/ai-coach",
        icon: Sparkles,
    },
    {
        title: "Resume & Profile",
        href: "/dashboard/profile",
        icon: FileText,
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];