import { Check, Laptop, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";

const THEME_OPTIONS = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Laptop },
] as const;

export function AppearanceSection() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm transition-colors">
            <span className="text-sm font-semibold block mb-1">Appearance</span>
            <p className="text-sm text-muted-foreground mb-3.5">
                Choose how Novus looks on this device.
            </p>

            <div className="inline-flex rounded-lg bg-muted p-1 gap-1">
                {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
                    const isActive = theme === value;
                    return (
                        <button
                            key={value}
                            type="button"
                            onClick={() => setTheme(value)}
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all",
                                isActive
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Icon className="h-3.5 w-3.5" />
                            {label}
                            {isActive && <Check className="h-3 w-3 ml-0.5" />}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}