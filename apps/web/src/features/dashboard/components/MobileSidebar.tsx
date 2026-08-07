import { useState } from "react";
import { Menu } from "lucide-react";
import { NavLink } from "react-router";

import { navigation } from "../constants/navigation";

import { Brand } from "@/components/common";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import { SidebarFooter } from "./SidebarFooter";

export function MobileSidebar() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger>
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                >
                    <Menu className="h-5 w-5" />
                </Button>
            </SheetTrigger>

            <SheetContent
                side="left"
                className="w-72 p-0"
            >
                <div className="flex h-16 items-center border-b px-6">
                    <Brand />
                </div>

                <nav className="flex-1 p-4 overflow-y-auto">
                    <ul className="space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon;

                            return (
                                <li key={item.href}>
                                    <NavLink
                                        to={item.href}
                                        end={item.href === "/dashboard"}
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) =>
                                            [
                                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                                isActive
                                                    ? "bg-primary text-primary-foreground shadow-sm"
                                                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                                            ].join(" ")
                                        }
                                    >
                                        <Icon className="h-4 w-4" />
                                        <span>{item.title}</span>
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <SidebarFooter />
            </SheetContent>
        </Sheet>
    );
}