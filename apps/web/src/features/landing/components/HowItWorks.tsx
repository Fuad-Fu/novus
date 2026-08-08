
import { FileUp, FileSearch, Sparkles, LayoutDashboard } from "lucide-react";

import { Container, Section } from "@/components/layout";

const steps = [
    {
        number: "01",
        icon: FileUp,
        title: "Set up your profile",
        description:
            "Upload your resume, add your skills, and set your preferences—job titles, locations, salary range, and remote options. One-time setup that powers everything.",
    },
    {
        number: "02",
        icon: Sparkles,
        title: "Daily Job Digest",
        description:
            "Receive curated matches every day. Each opportunity includes a 0–100 Match Score and surfaces the Missing Skills so you can decide with confidence.",
    },
    {
        number: "03",
        icon: FileSearch,
        title: "AI Resume Review",
        description:
            "Get a full AI analysis of your resume. Catch ATS red flags, understand your strengths, and receive actionable recommendations to improve your profile before you apply.",
    },
    {
        number: "04",
        icon: LayoutDashboard,
        title: "Track & decide",
        description:
            "Save the roles that matter and track every application on a Kanban board. From first discovery to final decision, your entire pipeline stays organized in one place.",
    },
] as const;

export function HowItWorks() {

    return (
        <Section
            id="how-it-works"
            className="relative overflow-hidden border-y bg-muted/30 py-20 sm:py-24 lg:py-32"
        >
            {/* Ambient background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/[0.02] blur-3xl dark:bg-primary/[0.04]" />
                <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-primary/[0.02] blur-3xl dark:bg-primary/[0.04]" />
            </div>

            <Container className="relative">
                {/* Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-primary shadow-sm backdrop-blur">
                        The core loop
                    </div>

                    <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                        From profile to{" "}
                        <span className="relative inline-block">
                            hired 
                            <svg
                                className="absolute -bottom-1 left-0 w-full text-primary/20"
                                viewBox="0 0 120 8"
                                fill="none"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M2 5C20 2 40 2 60 4C80 6 100 6 118 3"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                        , in one workflow.
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-muted-foreground">
                        Novus replaces the scattered job hunt with a single, intelligent
                        pipeline. Set up once, review daily, and stay organized while you
                        stay in control.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative mx-auto mt-16 max-w-6xl">
                    {/* Desktop connecting line */}
                    <div className="pointer-events-none absolute top-10 left-0 hidden w-full md:block lg:top-12">
                        <div className="mx-auto h-px w-[85%]">
                            <div
                                className="h-full bg-gradient-to-r from-primary/20 via-primary to-primary/20 transition-all duration-700"
                            />
                        </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {steps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="group relative text-center lg:text-left"
                                >
                                    {/* Step indicator */}
                                    <div className="relative mx-auto flex size-12 items-center justify-center rounded-full border-2 bg-background shadow-sm transition-all duration-500 lg:mx-0 lg:size-14 lg:shadow-md">
                                        <div
                                            className={`absolute inset-0 rounded-full bg-primary/10 transition-transform duration-500`}
                                        />
                                        <Icon
                                            className={`relative z-10 size-5 transition-colors duration-500 lg:size-6`}
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="mt-5 lg:mt-6">
                                        <h3
                                            className={`text-base font-semibold tracking-tight transition-colors duration-500 lg:text-lg`}
                                        >
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                            {step.description}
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