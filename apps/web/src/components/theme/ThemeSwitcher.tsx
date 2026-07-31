import { Check, Laptop, Moon, MoonIcon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useTheme } from "@/hooks/useTheme";

export function ThemeSwitcher() {
    const { theme, setTheme } = useTheme();

    const options = [
        {
            label: "Light",
            value: "light",
            icon: Sun,
        },
        {
            label: "Dark",
            value: "dark",
            icon: Moon,
        },
        {
            label: "System",
            value: "system",
            icon: Laptop,
        },
    ] as const;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className="
            flex
            w-full
            items-center
            justify-start
            p-1
            transition-colors
            hover:bg-accent
          "
                render={
                    <Button variant="ghost">
                        <Moon />
                        Theme
                    </Button>
                }
            />

            <DropdownMenuContent align="end">
                {options.map((option) => {
                    const Icon = option.icon;

                    return (
                        <DropdownMenuItem
                            key={option.value}
                            onClick={() => setTheme(option.value)}
                        >
                            <Icon className="mr-2 h-4 w-4" />

                            <span className="flex-1">
                                {option.label}
                            </span>

                            {theme === option.value && (
                                <Check className="h-4 w-4" />
                            )}
                        </DropdownMenuItem>
                    );
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}