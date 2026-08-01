import { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { UserPreferences, WorkMode, ExperienceLevel } from "../types/profile";
import { useProfileStore } from "@/features/auth/stores/profile.store";


const WORK_MODE_OPTIONS: { value: WorkMode; label: string }[] = [
    { value: "fulltime", label: "Full-Time" },
    { value: "parttime", label: "part-time" },
    { value: "remote", label: "Remote" },
    { value: "internship", label: "Internship" },
];

const EXPERIENCE_OPTIONS: { value: ExperienceLevel; label: string }[] = [
    { value: "entry", label: "Entry" },
    { value: "junior", label: "Junior" },
    { value: "mid", label: "Mid" },
    { value: "senior", label: "Senior" },
    { value: "lead", label: "Lead" },
];

interface PreferencesEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (preferences: UserPreferences) => Promise<void>;
    isSaving: boolean;
}

function TagInput({
    values,
    onChange,
    placeholder,
    label,
}: {
    values: string[];
    onChange: (values: string[]) => void;
    placeholder: string;
    label: string;
}) {
    const [inputValue, setInputValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const addTag = useCallback(() => {
        const trimmed = inputValue.trim();
        if (!trimmed) return;
        if (values.some((v) => v.toLowerCase() === trimmed.toLowerCase())) {
            setInputValue("");
            return;
        }
        onChange([...values, trimmed]);
        setInputValue("");
    }, [inputValue, values, onChange]);

    const removeTag = useCallback(
        (tag: string) => {
            onChange(values.filter((v) => v !== tag));
        },
        [values, onChange]
    );

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addTag();
        } else if (e.key === "Backspace" && inputValue === "" && values.length > 0) {
            removeTag(values[values.length - 1]);
        }
    };

    return (
        <div className="space-y-1.5">
            <label className="text-sm font-semibold">{label}</label>
            <div
                onClick={() => inputRef.current?.focus()}
                className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
            >
                {values.map((tag) => (
                    <span
                        key={tag}
                        className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="rounded-full p-0.5 hover:bg-muted-foreground/20"
                            aria-label={`Remove ${tag}`}
                        >
                            <X className="h-3 w-3" />
                        </button>
                    </span>
                ))}
                <input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={addTag}
                    placeholder={values.length === 0 ? placeholder : ""}
                    className="flex-1 min-w-25 border-none bg-transparent py-1 text-sm outline-none"
                />
            </div>
        </div>
    );
}

function WorkModePill({
    mode,
    label,
    isActive,
    onToggle,
}: {
    mode: WorkMode;
    label: string;
    isActive: boolean;
    onToggle: (mode: WorkMode) => void;
}) {
    return (
        <button
            type="button"
            onClick={() => onToggle(mode)}
            className={cn(
                "rounded-full border px-3.5 py-1 text-sm font-semibold transition-colors",
                isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-input bg-background text-foreground hover:border-muted-foreground"
            )}
        >
            {label}
        </button>
    );
}

export function PreferencesEditModal({
    isOpen,
    onClose,
    onSave,
    isSaving,
}: PreferencesEditModalProps) {
    const profile = useProfileStore((state) => state.profile);

    const [jobTitles, setJobTitles] = useState<string[]>(profile?.job_titles ?? []);
    const [experienceLevel, setExperienceLevel] = useState<string>(profile?.experience_level ?? "entry");
    const [workModes, setWorkModes] = useState<string[]>(profile?.employment_types ?? []);


    const handleSave = async () => {
        await onSave({
            jobTitles,
            experienceLevel,
            workModes,
        });
    };

    const toggleWorkMode = (mode: WorkMode) => {
        setWorkModes((prev) =>
            prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
        );
    };

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="prefs-modal-title"
        >
            <div className="w-full max-w-130 max-h-[88vh] overflow-y-auto rounded-xl bg-card shadow-2xl">
                <div className="flex items-start justify-between gap-3 p-5">
                    <div>
                        <h2 id="prefs-modal-title" className="text-lg font-bold">
                            Edit preferences
                        </h2>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            This shapes which jobs Novus surfaces and how it scores them.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        aria-label="Close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="p-5 pt-0 space-y-4">
                    <TagInput
                        values={jobTitles}
                        onChange={setJobTitles}
                        placeholder="e.g. Frontend Engineer"
                        label="Job titles"
                    />

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold">Experience level</label>
                        <Select
                            value={experienceLevel}
                            onValueChange={(value) => setExperienceLevel(value as ExperienceLevel)}
                        >
                            <SelectTrigger className="h-11 rounded-md">
                                <SelectValue placeholder="Select experience level" />
                            </SelectTrigger>
                            <SelectContent>
                                {EXPERIENCE_OPTIONS.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold">Work mode</label>
                        <div className="flex flex-wrap gap-2">
                            {WORK_MODE_OPTIONS.map(({ value, label }) => (
                                <WorkModePill
                                    key={value}
                                    mode={value}
                                    label={label}
                                    isActive={workModes.includes(value)}
                                    onToggle={toggleWorkMode}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-2 border-t p-4">
                    <Button variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? "Saving..." : "Save changes"}
                    </Button>
                </div>
            </div>
        </div>
    );
}