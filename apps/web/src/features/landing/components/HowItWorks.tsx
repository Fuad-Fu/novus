import { ArrowRight } from "lucide-react";

import { Container, Section } from "@/components/layout";

const steps = [
    {
        number: "01",
        title: "Discover",
        description:
            "Find opportunities that align with your goals and interests.",
    },
    {
        number: "02",
        title: "Prepare",
        description:
            "Organize your applications and prepare for the next step.",
    },
    {
        number: "03",
        title: "Progress",
        description:
            "Track your journey and keep moving forward with clarity.",
    },
] as const;

export function HowItWorks() {
    return (
        <Section id="how-it-works" className="border-y bg-muted/30">
            <Container>
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                        How it works
                    </p>

                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                        A simpler way to move forward.
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-muted-foreground">
                        Novus helps you turn a scattered job search into a clear,
                        organized process.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-3 lg:gap-0">
                    {steps.map((step, index) => (
                        <div key={step.number} className="relative flex gap-5 lg:block">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-full border bg-background text-sm font-semibold">
                                {step.number}
                            </div>

                            <div className="pt-1 lg:mt-6 lg:pr-12">
                                <h3 className="text-xl font-semibold">{step.title}</h3>

                                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                    {step.description}
                                </p>
                            </div>

                            {index < steps.length - 1 && (
                                <ArrowRight className="absolute right-4 top-6 hidden size-5 text-muted-foreground lg:block" />
                            )}
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}