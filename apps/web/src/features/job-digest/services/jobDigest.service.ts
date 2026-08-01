import type { Job } from "../types/job";

const jobs: Job[] = [
    {
        id: "1",
        title: "Senior Frontend Engineer",
        company: {
            id: "google",
            name: "Google",
        },
        location: "Remote",
        employmentType: "full-time",
        experienceLevel: "senior",
        postedAt: "2h ago",
        matchScore: 91,
        insight: {
            summary:
                "Excellent match based on your React, TypeScript and Tailwind experience.",
            missingSkills: ["GraphQL", "Jest"],
        },
    },
    {
        id: "2",
        title: "Frontend Engineer",
        company: {
            id: "spotify",
            name: "Spotify",
        },
        location: "Stockholm • Hybrid",
        employmentType: "full-time",
        experienceLevel: "mid",
        postedAt: "5h ago",
        matchScore: 84,
        insight: {
            summary:
                "Strong frontend match with minor backend knowledge gaps.",
            missingSkills: ["Node.js", "Docker"],
        },
    },
    {
        id: "3",
        title: "React Developer",
        company: {
            id: "notion",
            name: "Notion",
        },
        location: "Remote",
        employmentType: "remote",
        experienceLevel: "mid",
        postedAt: "1 day ago",
        matchScore: 78,
        insight: {
            summary:
                "Good overall fit. Experience with design systems would improve your match.",
            missingSkills: ["Storybook", "Accessibility"],
        },
    },
];

export const jobDigestService = {
    async getJobs(): Promise<Job[]> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        return jobs;
    },
};