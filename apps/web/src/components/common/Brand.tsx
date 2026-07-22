import { Link } from "react-router";

export function Brand() {
    return (
        <Link
            to="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                N
            </span>

            <span>Novus</span>
        </Link>
    );
}