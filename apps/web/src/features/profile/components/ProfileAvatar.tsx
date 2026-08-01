import { useRef } from "react";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
    name: string;
    avatarUrl: string | null;
    onUpload: (file: File) => void;
    size?: "sm" | "md" | "lg";
    className?: string;
}

const sizeMap = {
    sm: { container: "w-12 h-12", text: "text-sm", icon: "w-3 h-3" },
    md: { container: "w-16 h-16", text: "text-lg", icon: "w-3.5 h-3.5" },
    lg: { container: "w-20 h-20", text: "text-2xl", icon: "w-4 h-4" },
};

function getInitials(name: string): string {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();
}

export function ProfileAvatar({
    name,
    avatarUrl,
    onUpload,
    size = "md",
    className,
}: ProfileAvatarProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const sizes = sizeMap[size];

    const handleClick = () => {
        inputRef.current?.click();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onUpload(file);
        }
        e.target.value = "";
    };

    return (
        <div className={cn("relative shrink-0", sizes.container, className)}>
            <div className="flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground overflow-hidden">
                {avatarUrl ? (
                    <img
                        src={avatarUrl}
                        alt={name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <span className={cn("font-bold", sizes.text)}>
                        {getInitials(name)}
                    </span>
                )}
            </div>

            <button
                type="button"
                onClick={handleClick}
                aria-label="Change profile photo"
                className="absolute -bottom-1 -right-1 flex items-center justify-center rounded-full bg-foreground p-1 text-background ring-2 ring-background hover:bg-foreground/80 transition-colors"
            >
                <Camera className={sizes.icon} />
            </button>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleChange}
            />
        </div>
    );
}