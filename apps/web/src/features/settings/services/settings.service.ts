import type { Plan, Usage } from "../types/settings";

const mockPlan: Plan = {
    id: "plan_free",
    name: "free",
    limits: {
        applicationsPerMonth: 10,
        applicationsUsed: 6,
        resumeVersions: 1,
        aiTailoring: false,
        interviewPrep: false,
        advancedAnalytics: false,
        prioritySupport: false,
    },
};

export const settingsService = {
    async getPlan(): Promise<Plan> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return mockPlan;
    },

    async getUsage(): Promise<Usage> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return {
            used: 6,
            limit: 10,
            percentage: 60,
        };
    },

    async upgradePlan(): Promise<Plan> {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return {
            ...mockPlan,
            id: "plan_premium",
            name: "premium",
            limits: {
                ...mockPlan.limits,
                applicationsPerMonth: 100,
                aiTailoring: true,
                interviewPrep: true,
                advancedAnalytics: true,
                prioritySupport: true,
            },
        };
    },
};