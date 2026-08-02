import { useState, useRef, useEffect } from "react";
import { Pencil, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileNameProps {
    name: string;
    onSave: (name: string) => Promise<void>;
    className?: string;
}

export function ProfileName({ name, onSave, className }: ProfileNameProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(name);
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSave = async () => {
        const trimmed = value.trim();
        if (!trimmed || trimmed === name) {
            setIsEditing(false);
            setValue(name);
            return;
        }
        setIsLoading(true);
        try {
            onSave(trimmed);
            setIsEditing(false);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setValue(name);
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            e.preventDefault();
            void handleSave();
        } else if (e.key === "Escape") {
            handleCancel();
        }
    };

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [isEditing]);

    if (isEditing) {
        return (
            <div className={cn("flex items-center gap-1.5", className)}>
                <input
                    ref={inputRef}
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    className="h-8 rounded-md border border-input bg-background px-2.5 text-sm font-semibold focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <button
                    type="button"
                    onClick={handleSave}
                    disabled={isLoading}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-primary hover:bg-primary/10 transition-colors"
                    aria-label="Save name"
                >
                    <Check className="h-4 w-4" />
                </button>
                <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isLoading}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted transition-colors"
                    aria-label="Cancel"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        );
    }

    return (
        <div className={cn("flex items-center gap-1.5", className)}>
            <span className="truncate text-base font-bold">{name}</span>
            <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shrink-0"
                aria-label="Edit name"
            >
                <Pencil className="h-3 w-3" />
            </button>
        </div>
    );
}