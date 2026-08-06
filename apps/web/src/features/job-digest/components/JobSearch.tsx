import { Search, X } from "lucide-react";

interface JobSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export function JobSearch({ value, onChange }: JobSearchProps) {
    return (
        <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Filter by title or company"
                className="h-9 w-full rounded-md border border-input bg-background pl-8 pr-8 text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring"
            />
            {value && (
                <button
                    onClick={() => onChange("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                    <X className="h-3.5 w-3.5" />
                </button>
            )}
        </div>
    );
}