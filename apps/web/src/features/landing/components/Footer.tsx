import { Link } from "react-router";

import { Container } from "@/components/layout";

const productLinks = [
    {
        label: "Features",
        href: "#features",
    },
    {
        label: "How it works",
        href: "#how-it-works",
    },
    {
        label: "Pricing",
        href: "#pricing",
    },
] as const;

const accountLinks = [
    {
        label: "Log in",
        href: "/login",
    },
    {
        label: "Get started",
        href: "/register",
    },
] as const;

export function Footer() {
    return (
        <footer className="border-t">
            <Container>
                <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:py-16">
                    <div className="max-w-sm">
                        <Link
                            to="/"
                            className="text-lg font-semibold tracking-tight"
                        >
                            Novus
                        </Link>

                        <p className="mt-4 text-sm leading-6 text-muted-foreground">
                            A clearer, more organized way to move forward in your career.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold">Product</h2>

                        <ul className="mt-4 space-y-3">
                            {productLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold">Account</h2>

                        <ul className="mt-4 space-y-3">
                            {accountLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col gap-3 border-t py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>© 2026 Novus. All rights reserved.</p>

                    <p>Built for your next move.</p>
                </div>
            </Container>
        </footer>
    );
}