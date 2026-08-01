import { Search } from "lucide-react";

interface JobSearchProps {
    value: string;

    onChange: (value: string) => void;
}

export function JobSearch({
    value,
    onChange,
}: JobSearchProps) {
    return (
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search jobs or companies..."
                className="h-10 w-full rounded-md border bg-background pl-10 pr-3 text-sm outline-none transition-colors focus:border-primary"
            />
        </div>
    );
}