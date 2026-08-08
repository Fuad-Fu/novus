import { Compass, FileText, LayoutDashboard } from "lucide-react";

import { Container, Section } from "@/components/layout";

const valuePillars = [
    {
        step: "01",
        icon: Compass,
        title: "Discover",
        headline: "Find roles that actually fit.",
        description:
            "Novus fetches opportunities from multiple sources and scores each one against your profile. See a 0–100 Match Score and the Top 3 Missing Skills before you decide.",
    },
    {
        step: "02",
        icon: FileText,
        title: "Prepare",
        headline: "Know your strengths.",
        description:
            "Upload your resume, add your skills, and get AI-powered feedback. Catch ATS red flags, identify improvement areas, and walk into every application with confidence.",
    },
    {
        step: "03",
        icon: LayoutDashboard,
        title: "Track",
        headline: "Know where you stand.",
        description:
            "Save the matches that matter and track every application on a Kanban board. From first discovery to final decision, your entire pipeline stays organized in one place.",
    },
] as const;

export function ValueProposition() {
    return (
        <Section className="relative overflow-hidden border-y bg-muted/30 py-20 sm:py-24 lg:py-32">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-1/2 left-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/2 blur-3xl dark:bg-primary/4" />
            </div>

            <Container className="relative">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-primary shadow-sm backdrop-blur">
                        The problem
                    </div>

                    <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                        Your job search is scattered across{" "}
                        <span className="relative inline-block">
                            too many tools.
                            <svg
                                className="absolute -bottom-1 left-0 w-full text-primary/20"
                                viewBox="0 0 300 8"
                                fill="none"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M2 5C50 2 100 2 150 4C200 6 250 6 298 3"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-muted-foreground">
                        Job boards, spreadsheets, email drafts, and folders. Novus brings
                        discovery, preparation, and tracking into one focused workspace—so
                        you spend less time managing and more time getting hired.
                    </p>
                </div>

                <div className="relative mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3 md:gap-8">
                    {/* Connecting line (desktop only) */}
                    <div className="pointer-events-none absolute top-16 left-0 hidden h-px w-full md:block">
                        <div className="mx-auto h-px w-2/3 bg-linear-to-r from-transparent via-border to-transparent" />
                    </div>

                    {valuePillars.map((pillar) => {
                        const Icon = pillar.icon;

                        return (
                            <div
                                key={pillar.title}
                                className="group relative rounded-2xl border bg-background/60 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-background hover:shadow-lg sm:p-8"
                            >

                                {/* Icon */}
                                <div className="mt-2 flex size-12 items-center justify-center rounded-xl border bg-muted/50 shadow-sm transition-colors group-hover:bg-primary/5 group-hover:border-primary/20">
                                    <Icon className="size-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                                </div>

                                {/* Content */}
                                <div className="mt-6">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                                        {pillar.title}
                                    </h3>
                                    <p className="mt-2 text-lg font-semibold tracking-tight text-balance">
                                        {pillar.headline}
                                    </p>
                                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                        {pillar.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </Section>
    );
}