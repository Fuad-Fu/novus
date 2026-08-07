import { Sparkles, TrendingUp, Briefcase, Mail } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout";

export function Hero() {
    return (
        <Section id="hero" className="relative overflow-hidden pt-12 pb-12 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
            {/* Ambient background effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-[40%] -right-[20%] h-[500px] w-[500px] sm:h-[800px] sm:w-[800px] rounded-full bg-primary/[0.03] blur-3xl dark:bg-primary/[0.05]" />
                <div className="absolute -bottom-[20%] -left-[10%] h-[400px] w-[400px] sm:h-[600px] sm:w-[600px] rounded-full bg-primary/[0.02] blur-3xl dark:bg-primary/[0.04]" />
            </div>

            {/* Subtle grid pattern */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem'
                }}
            />

            <Container className="relative">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Left content */}
                    <div className="max-w-2xl mx-auto lg:mx-0">
                        <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.15em] text-primary shadow-sm backdrop-blur">
                            <Sparkles className="h-3.5 w-3.5 shrink-0" />
                            AI-Powered Job Search
                        </div>

                        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                            The new way {" "}
                            <span className="relative whitespace-nowrap">
                                to get hired.
                                <svg className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M2 8C50 2 100 2 150 6C200 10 250 10 298 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary/20" />
                                </svg>
                            </span>
                        </h1>

                        <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg leading-relaxed sm:leading-8 text-muted-foreground">
                            Novus discovers roles that actually fit your profile.
                            Get an AI-powered job search, receive daily job matches, and track every opportunity in one focused workspace.
                        </p>

                        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto group shadow-lg shadow-primary/10 transition-all hover:shadow-primary/20"
                                render={<Link to="/register" />}
                            >
                                Get Started Free
                            </Button>

                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto backdrop-blur"
                                render={<Link to="#how-it-works" />}
                            >
                                See How It Works
                            </Button>
                        </div>

                        {/* Trust micro-bar */}
                        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                    <TrendingUp className="h-3 w-3 text-primary" />
                                </div>
                                <span>AI Matching</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                    <Briefcase className="h-3 w-3 text-primary" />
                                </div>
                                <span>Resume Tailoring</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                    <Mail className="h-3 w-3 text-primary" />
                                </div>
                                <span>Application Tracking</span>
                            </div>
                        </div>
                    </div>

                    {/* Right content — Dashboard Preview */}
                    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                        {/* Glow behind card */}
                        <div className="absolute -inset-2 sm:-inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/5 via-primary/10 to-primary/5 blur-2xl dark:from-primary/10 dark:via-primary/15 dark:to-primary/10" />

                        <div className="relative rounded-2xl sm:rounded-3xl border bg-muted/50 p-3 sm:p-6 shadow-2xl dark:bg-muted/30">
                            <div className="flex h-full flex-col rounded-xl sm:rounded-2xl border bg-background p-3.5 sm:p-6 shadow-sm">
                                {/* Header */}
                                <div className="flex items-center justify-between border-b pb-3.5 sm:pb-4">
                                    <div>
                                        <p className="text-xs sm:text-sm font-semibold">Novus Dashboard</p>
                                        <p className="text-[11px] sm:text-xs text-muted-foreground">
                                            Your job search command center
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="relative flex h-2.5 w-2.5">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/75" />
                                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                                        </span>
                                    </div>
                                </div>

                                {/* Stats row */}
                                <div className="grid grid-cols-3 gap-2 border-b py-3 sm:py-4">
                                    <div className="rounded-lg sm:rounded-xl bg-muted/50 p-2 sm:p-2.5 text-center dark:bg-muted/30">
                                        <p className="text-lg font-bold tracking-tight sm:text-2xl">12</p>
                                        <p className="mt-0.5 text-[9px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            Job Matches
                                        </p>
                                    </div>
                                    <div className="rounded-lg sm:rounded-xl bg-muted/50 p-2 sm:p-2.5 text-center dark:bg-muted/30">
                                        <p className="text-lg font-bold tracking-tight text-primary sm:text-2xl">3</p>
                                        <p className="mt-0.5 text-[9px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            Applied
                                        </p>
                                    </div>
                                    <div className="rounded-lg sm:rounded-xl bg-muted/50 p-2 sm:p-2.5 text-center dark:bg-muted/30">
                                        <p className="text-lg font-bold tracking-tight sm:text-2xl">87%</p>
                                        <p className="mt-0.5 text-[9px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            Avg. Match
                                        </p>
                                    </div>
                                </div>

                                {/* Job cards preview */}
                                <div className="space-y-2.5 py-3 sm:py-4">
                                    {[
                                        { role: "Full Stack Developer", company: "Stripe", match: 94, gap: "GraphQL" },
                                        { role: "Backend Engineer", company: "Linear", match: 91, gap: "DevOps" },
                                        { role: "Senior Frontend Engineer", company: "Vercel", match: 88, gap: "Motion Design" },
                                    ].map((job, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-2.5 sm:gap-3 rounded-lg sm:rounded-xl border bg-background p-2.5 sm:p-3 shadow-xs transition-colors hover:bg-muted/30"
                                        >
                                            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold">
                                                {job.company[0]}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-xs sm:text-sm font-medium">{job.role}</p>
                                                <p className="text-[11px] sm:text-xs text-muted-foreground">{job.company}</p>
                                            </div>
                                            <div className="flex flex-col items-end gap-0.5 shrink-0">
                                                <span className={`inline-flex items-center rounded-full px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold ${job.match >= 90
                                                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                                                    : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400"
                                                    }`}>
                                                    {job.match}% match
                                                </span>
                                                <span className="inline-flex items-center rounded px-1 sm:px-1.5 py-0.5 text-[8px] sm:text-[9px] font-medium bg-destructive/10 text-destructive">
                                                    Missing: {job.gap}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom action bar */}
                                <div className="flex items-center justify-between border-t pt-3 sm:pt-4">
                                    <p className="text-[11px] sm:text-xs text-muted-foreground">3 new matches today</p>
                                    <div className="h-6 sm:h-7 rounded-full bg-primary px-2.5 sm:px-3 text-[11px] sm:text-xs font-medium leading-6 sm:leading-7 text-primary-foreground">
                                        Review 3 →
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating decorative elements */}
                        <div className="absolute -top-3 right-2 sm:-top-4 sm:-right-4 rounded-xl border bg-background/90 p-2.5 sm:p-3 shadow-lg backdrop-blur-sm dark:bg-background/80">
                            <div className="flex items-center gap-2">
                                <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-primary/10">
                                    <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                                </div>
                                <div>
                                    <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">AI Search</p>
                                    <p className="text-[11px] sm:text-xs font-medium">Receive Daily Match</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}