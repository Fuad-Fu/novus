import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout";

export function Hero() {
    return (
        <Section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-28">
            <Container>
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="max-w-2xl">
                        <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                            AI-powered job search
                        </p>

                        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                            Your next opportunity starts with less busywork.
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
                            Novus helps you discover relevant opportunities, tailor your
                            applications, and keep your entire job search organized in one
                            place.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Button
                                size="lg"
                                render={<Link to="/register" />}
                            >
                                Get Started
                                <ArrowRight />
                            </Button>

                            <Button
                                variant="outline"
                                size="lg"
                                render={<Link to="#how-it-works" />}
                            >
                                See How It Works
                            </Button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square rounded-3xl border bg-muted/50 p-6 shadow-2xl">
                            <div className="flex h-full flex-col rounded-2xl border bg-background p-6 shadow-sm">
                                <div className="flex items-center justify-between border-b pb-4">
                                    <div>
                                        <p className="text-sm font-medium">Novus Dashboard</p>
                                        <p className="text-xs text-muted-foreground">
                                            Your job search, organized.
                                        </p>
                                    </div>

                                    <div className="size-3 rounded-full bg-primary" />
                                </div>

                                <div className="grid flex-1 place-items-center">
                                    <div className="text-center">
                                        <p className="text-4xl font-semibold tracking-tight">
                                            12
                                        </p>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Active applications
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3 border-t pt-4 text-center">
                                    <div>
                                        <p className="text-lg font-semibold">24</p>
                                        <p className="text-xs text-muted-foreground">
                                            Saved jobs
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-lg font-semibold">3</p>
                                        <p className="text-xs text-muted-foreground">
                                            Interviews
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-lg font-semibold">8</p>
                                        <p className="text-xs text-muted-foreground">
                                            In review
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}