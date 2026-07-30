
import { Brand } from "@/components/common";
import { navigation } from "../constants/navigation";
import { SidebarItem } from "./SidebarItem";
import { SidebarFooter } from "./SidebarFooter";

export function Sidebar() {
    return (
        <aside className="hidden md:flex h-screen w-72 shrink-0 flex-col border-r bg-background">
            {/* Logo */}
            <div className="flex h-16 items-center border-b px-6">
                <Brand />
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 overflow-y-auto">
                <ul className="space-y-1">
                    {navigation.map((item) => (
                        <li key={item.href}>
                            <SidebarItem item={item} />
                        </li>
                    ))}
                </ul>
            </nav>

            <SidebarFooter />
        </aside>
    );
}