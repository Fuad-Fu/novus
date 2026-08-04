import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";

import { Brand } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout";

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <Container className="flex h-16 items-center justify-between">
                <Brand />

                <nav className="hidden items-center gap-8 md:flex">
                    <Link
                        to="#features"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Features
                    </Link>

                    <Link
                        to="#how-it-works"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        How It Works
                    </Link>

                    <Link
                        to="#pricing"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Pricing
                    </Link>
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    <Button variant="ghost" render={<Link to="/login" />}>
                        Log in
                    </Button>

                    <Button render={<Link to="/register" />}>
                        Get Started
                    </Button>
                </div>

                <button
                    type="button"
                    className="inline-flex size-9 items-center justify-center rounded-md hover:bg-muted md:hidden"
                    onClick={() => setIsMenuOpen((open) => !open)}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </Container>

            {isMenuOpen && (
                <div className="border-t md:hidden">
                    <Container className="flex flex-col gap-4 py-4">
                        <Link
                            to="#features"
                            className="text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Features
                        </Link>

                        <Link
                            to="#how-it-works"
                            className="text-sm text-muted-foreground hover:text-foreground"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            How It Works
                        </Link>

                        <div className="flex flex-col gap-2 border-t pt-4">
                            <Button variant="ghost" render={<Link to="/login" />}>
                                Log in
                            </Button>

                            <Button render={<Link to="/register" />}>
                                Get Started
                            </Button>
                        </div>
                    </Container>
                </div>
            )}
        </header>
    );
}