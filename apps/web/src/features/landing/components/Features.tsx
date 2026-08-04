import {
    ArrowRight,
    BriefcaseBusiness,
    FileSearch,
    LayoutDashboard,
    Sparkles,
} from "lucide-react";

import { Container, Section } from "@/components/layout";

const features = [
    {
        step: "01",
        icon: Sparkles,
        title: "AI Job Digest",
        description:
            "Get a daily curated feed of roles matched to your profile. Every listing includes a 0–100 Match Score and surfaces the Top 3 Missing Skills—so you decide with confidence, not guesswork.",
    },
    {
        step: "02",
        icon: FileSearch,
        title: "AI Resume Review",
        description:
            "Upload your resume and receive a full AI analysis. Catch ATS red flags, understand your strengths, and get actionable recommendations to improve your profile before you apply.",
    },
    {
        step: "03",
        icon: BriefcaseBusiness,
        title: "Application Tracker",
        description:
            "Keep every opportunity organized in a filterable pipeline. Track statuses, match scores, and deadlines in one place—never lose sight of where you stand with any employer.",
    },
    {
        step: "04",
        icon: LayoutDashboard,
        title: "Dashboard Insights",
        description:
            "Your personal command center. See recent activity, profile completion, AI-generated insights, and key stats at a glance—so you always know what needs your attention next.",
    },
] as const;

export function Features() {
    return (
        <Section id="features" className="relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-1/3 right-0 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/[0.02] blur-3xl dark:bg-primary/[0.04]" />
            </div>

            <Container className="relative">
                <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-24">
                    {/* Left column — sticky on desktop */}
                    <div className="max-w-xl lg:sticky lg:top-24">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-primary shadow-sm backdrop-blur">
                            Built for the search
                        </div>

                        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                            One workspace for your{" "}
                            <span className="relative inline-block">
                                next move.
                                <svg
                                    className="absolute -bottom-1 left-0 w-full text-primary/20"
                                    viewBox="0 0 200 8"
                                    fill="none"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M2 5C30 2 60 2 100 4C140 6 170 6 198 3"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            Novus brings discovery, resume review, and application tracking 
                            into one focused workspace—so you spend less time managing tabs 
                            and more time moving forward.
                        </p>
                    </div>

                    {/* Right column — feature list */}
                    <div className="relative">
                        {/* Vertical timeline connector */}
                        <div className="absolute left-[2.25rem] top-10 hidden h-[calc(100%-5rem)] w-px bg-gradient-to-b from-transparent via-border to-transparent md:block" />

                        <div className="divide-y rounded-2xl border bg-background/60 shadow-sm backdrop-blur-sm">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={feature.title}
                                        className="group relative flex items-start gap-5 p-6 transition-colors hover:bg-muted/30 sm:p-8"
                                    >
                                        {/* Icon with step badge */}
                                        <div className="relative shrink-0">
                                            <div className="flex size-11 items-center justify-center rounded-xl border bg-muted/50 shadow-sm transition-all duration-300 group-hover:border-primary/20 group-hover:bg-primary/5 group-hover:shadow-md">
                                                <Icon className="size-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                                            </div>
                                            <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground shadow-sm">
                                                {feature.step}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 pt-0.5">
                                            <h3 className="text-lg font-semibold tracking-tight">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                                                {feature.description}
                                            </p>
                                        </div>

                                        {/* Arrow indicator on hover */}
                                        <div className="hidden shrink-0 items-center self-center opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 sm:flex">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background shadow-sm">
                                                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}