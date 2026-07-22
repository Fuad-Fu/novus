import {
    BriefcaseBusiness,
    Search,
    TrendingUp,
} from "lucide-react";

import { Container, Section } from "@/components/layout";

const features = [
    {
        icon: Search,
        title: "Discover opportunities",
        description:
            "Find relevant opportunities and focus your attention on the ones that matter most.",
    },
    {
        icon: BriefcaseBusiness,
        title: "Manage applications",
        description:
            "Keep your applications organized and know exactly where every opportunity stands.",
    },
    {
        icon: TrendingUp,
        title: "Track your progress",
        description:
            "See your job search clearly and understand what needs your attention next.",
    },
] as const;

export function Features() {
    return (
        <Section id="features">
            <Container>
                <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-24">
                    <div className="max-w-xl">
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                            Built for the search
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                            One workspace for your next move.
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            Novus brings the most important parts of your job search together
                            so you can spend less time managing the process and more time
                            moving forward.
                        </p>
                    </div>

                    <div className="divide-y rounded-2xl border">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="flex gap-5 p-6 sm:p-8"
                                >
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border bg-muted/50">
                                        <Icon className="size-5 text-primary" />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-semibold">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </Section>
    );
}