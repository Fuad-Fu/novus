import { NavLink } from "react-router";

import type { NavigationItem } from "../types";

type SidebarItemProps = {
    item: NavigationItem;
};

export function SidebarItem({ item }: SidebarItemProps) {
    const Icon = item.icon;

    return (
        <NavLink
            to={item.href}
            end={item.href === "/dashboard"}
            className={({ isActive }) =>
                [
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                ].join(" ")
            }
        >
            <Icon className="h-4 w-4 shrink-0" />

            <span className="flex-1">{item.title}</span>

            {item.badge && (
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs">
                    {item.badge}
                </span>
            )}
        </NavLink>
    );
}