import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SectionProps = HTMLAttributes<HTMLElement>;

export function Section({
    className,
    children,
    ...props
}: SectionProps) {
    return (
        <section
            className={cn("py-20 sm:py-24 lg:py-32", className)}
            {...props}
        >
            {children}
        </section>
    );
}