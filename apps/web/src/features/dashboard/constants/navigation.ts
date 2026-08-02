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
        title: "Job Matches",
        href: "/dashboard/job-digest",
        icon: Briefcase,
    },
    {
        title: "Applications",
        href: "/dashboard/applications",
        icon: Mail,
    },
    {
        title: "Resume Review",
        href: "/dashboard/resume-review",
        icon: Sparkles,
    },
    {
        title: "Profile",
        href: "/dashboard/profile",
        icon: FileText,
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];