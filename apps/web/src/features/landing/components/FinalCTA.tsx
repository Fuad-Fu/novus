import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout";

export function FinalCTA() {
    return (
        <Section className="border-t">
            <Container>
                <div className="relative overflow-hidden rounded-3xl border bg-muted/30 px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-24">
                    <div className="relative mx-auto max-w-3xl">
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                            Ready to move forward?
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                            Your next opportunity starts with Novus.
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                            Start organizing your job search and move forward with more
                            clarity.
                        </p>

                        <Button
                            size="lg"
                            className="mt-8"
                            render={<Link to="/register" />}
                        >
                            Get Started
                            <ArrowRight />
                        </Button>
                    </div>
                </div>
            </Container>
        </Section>
    );
}