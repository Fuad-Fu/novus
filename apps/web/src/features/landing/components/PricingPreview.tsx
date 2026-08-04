import { Check } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout";

const freeFeatures = [
    "Smart Job Matching",
    "AI Resume Review",
    "Application Tracker",
];

const proFeatures = [
    "Priority Job Matching",
    "AI Resume Tailoring",
    "Advanced AI Insights",
];

export function PricingPreview() {
    return (
        <Section id="pricing" className="border-y bg-muted/30">
            <Container>

                <div className="mx-auto max-w-3xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-primary shadow-sm backdrop-blur">
                        Pricing
                    </div>


                    <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Start Free. Upgrade When You're Ready.
                    </h2>

                    <p className="mt-5 text-lg text-muted-foreground">
                        Everything you need to organize your job search today,
                        with more powerful AI features coming soon.
                    </p>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-2">

                    {/* Free */}

                    <div className="rounded-3xl border bg-background p-8 shadow-sm">

                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-semibold">
                                    Free
                                </h3>

                                <p className="mt-2 text-muted-foreground">
                                    Perfect for getting started.
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-4xl font-bold">$0</p>
                                <p className="text-sm text-muted-foreground">
                                    Forever
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 space-y-4">
                            {freeFeatures.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3"
                                >
                                    <Check className="size-5 text-primary" />

                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <Button
                            className="mt-10 w-full"
                            size="lg"
                            render={<Link to="/register" />}
                        >
                            Get Started Free
                        </Button>

                    </div>

                    {/* Pro */}

                    <div className="relative rounded-3xl border-2 border-primary bg-background p-8 shadow-lg">

                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                            Coming Soon
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-semibold">
                                    Pro
                                </h3>

                                <p className="mt-2 text-muted-foreground">
                                    Supercharge your job search.
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-4xl font-bold">$9</p>
                                <p className="text-sm text-muted-foreground">
                                    / month
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 space-y-4">
                            {proFeatures.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3"
                                >
                                    <Check className="size-5 text-primary" />

                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            className="mt-10 w-full"
                            size="lg"
                            disabled
                        >
                            Available Soon
                        </Button>

                    </div>

                </div>


            </Container>
        </Section>
    );
}