import { Compass, FileText, LayoutDashboard } from "lucide-react";

import { Container, Section } from "@/components/layout";

const valuePillars = [
    {
        icon: Compass,
        title: "Discover",
        description: "Find opportunities worth your attention.",
    },
    {
        icon: FileText,
        title: "Prepare",
        description: "Turn opportunities into stronger applications.",
    },
    {
        icon: LayoutDashboard,
        title: "Organize",
        description:
            "Keep your progress visible from first search to final decision.",
    },
] as const;

export function ValueProposition() {
    return (
        <Section className="border-y bg-muted/30">
            <Container>
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                        The job search is fragmented
                    </p>

                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                        Your career search deserves a better system.
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-muted-foreground">
                        From discovering opportunities to preparing applications and
                        tracking progress, Novus brings the most important parts of your
                        job search into one focused workspace.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
                    {valuePillars.map((pillar) => {
                        const Icon = pillar.icon;

                        return (
                            <div key={pillar.title} className="text-center">
                                <div className="mx-auto flex size-12 items-center justify-center rounded-xl border bg-background shadow-sm">
                                    <Icon className="size-5 text-primary" />
                                </div>

                                <h3 className="mt-5 text-lg font-semibold">
                                    {pillar.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                    {pillar.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </Section>
    );
}