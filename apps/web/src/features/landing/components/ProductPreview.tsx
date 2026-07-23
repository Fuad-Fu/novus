import { ArrowRight, BriefcaseBusiness, Search, TrendingUp } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout";

const stats = [
    {
        label: "Saved jobs",
        value: "24",
        icon: Search,
    },
    {
        label: "Applications",
        value: "12",
        icon: BriefcaseBusiness,
    },
    {
        label: "Interviews",
        value: "3",
        icon: TrendingUp,
    },
] as const;

const opportunities = [
    {
        role: "Product Designer",
        company: "Northstar",
        status: "In progress",
    },
    {
        role: "Frontend Engineer",
        company: "Vertex",
        status: "Saved",
    },
    {
        role: "Product Manager",
        company: "Orbit",
        status: "Applied",
    },
] as const;

export function ProductPreview() {
    return (
        <Section>
            <Container>
                <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div className="max-w-xl">
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                            Your job search, organized
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                            See everything important at a glance.
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            Novus gives you a clear view of your opportunities, applications,
                            and progress so you always know what comes next.
                        </p>

                        <Button
                            className="mt-8"
                            render={<Link to="/register" />}
                        >
                            Get Started
                            <ArrowRight />
                        </Button>
                    </div>

                    <div className="rounded-2xl border bg-muted/30 p-3 shadow-xl sm:p-5">
                        <div className="overflow-hidden rounded-xl border bg-background">
                            <div className="flex items-center justify-between border-b px-5 py-4">
                                <div>
                                    <p className="font-semibold">Overview</p>
                                    <p className="text-sm text-muted-foreground">
                                        Your job search at a glance.
                                    </p>
                                </div>

                                <div className="size-2.5 rounded-full bg-primary" />
                            </div>

                            <div className="grid gap-3 border-b p-5 sm:grid-cols-3">
                                {stats.map((stat) => {
                                    const Icon = stat.icon;

                                    return (
                                        <div
                                            key={stat.label}
                                            className="rounded-xl border bg-muted/30 p-4"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-muted-foreground">
                                                    {stat.label}
                                                </span>

                                                <Icon className="size-4 text-muted-foreground" />
                                            </div>

                                            <p className="mt-3 text-2xl font-semibold">
                                                {stat.value}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="p-5">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold">Recent opportunities</h3>

                                    <span className="text-sm text-muted-foreground">
                                        View all
                                    </span>
                                </div>

                                <div className="mt-4 divide-y rounded-xl border">
                                    {opportunities.map((opportunity) => (
                                        <div
                                            key={`${opportunity.role}-${opportunity.company}`}
                                            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                                        >
                                            <div>
                                                <p className="font-medium">{opportunity.role}</p>

                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    {opportunity.company}
                                                </p>
                                            </div>

                                            <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs font-medium">
                                                {opportunity.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}