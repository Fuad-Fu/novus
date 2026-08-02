// features/applications/services/applications.service.ts

import type { Application, ApplicationStatus } from "../types/application";

const SEED_APPLICATIONS: Application[] = [
    {
        id: "a1",
        title: "Senior Frontend Engineer",
        company: "Google",
        location: "Remote",
        score: 91,
        status: "applied",
        date: "Jul 26, 2026",
        notes: "Initial screen went well. Technical interview scheduled.",
        createdAt: "2026-07-26T10:00:00Z",
        updatedAt: "2026-07-26T10:00:00Z",
    },
    {
        id: "a2",
        title: "Product Designer",
        company: "Stripe",
        location: "San Francisco · Hybrid",
        score: 84,
        status: "interviewing",
        date: "Jul 24, 2026",
        notes: "Portfolio review completed.",
        createdAt: "2026-07-24T10:00:00Z",
        updatedAt: "2026-07-24T10:00:00Z",
    },
    {
        id: "a3",
        title: "Frontend Developer",
        company: "Vercel",
        location: "Remote",
        score: 78,
        status: "applied",
        date: "Jul 22, 2026",
        notes: "Submitted take-home project.",
        createdAt: "2026-07-22T10:00:00Z",
        updatedAt: "2026-07-22T10:00:00Z",
    },
    {
        id: "a4",
        title: "Engineering Manager",
        company: "Figma",
        location: "New York · Hybrid",
        score: 62,
        status: "rejected",
        date: "Jul 20, 2026",
        notes: "Rejected after initial screen.",
        createdAt: "2026-07-20T10:00:00Z",
        updatedAt: "2026-07-20T10:00:00Z",
    },
    {
        id: "a5",
        title: "React Native Developer",
        company: "Discord",
        location: "Remote",
        score: 73,
        status: "applied",
        date: "Jul 19, 2026",
        notes: "",
        createdAt: "2026-07-19T10:00:00Z",
        updatedAt: "2026-07-19T10:00:00Z",
    },
    {
        id: "a6",
        title: "UI Engineer",
        company: "Linear",
        location: "Remote",
        score: 69,
        status: "rejected",
        date: "Jul 18, 2026",
        notes: "",
        createdAt: "2026-07-18T10:00:00Z",
        updatedAt: "2026-07-18T10:00:00Z",
    },
    {
        id: "a7",
        title: "Staff Engineer",
        company: "Netflix",
        location: "Los Angeles · On-site",
        score: 45,
        status: "rejected",
        date: "Jul 16, 2026",
        notes: "",
        createdAt: "2026-07-16T10:00:00Z",
        updatedAt: "2026-07-16T10:00:00Z",
    },
    {
        id: "a8",
        title: "Senior Software Engineer",
        company: "OpenAI",
        location: "San Francisco · Hybrid",
        score: 88,
        status: "interviewing",
        date: "Jul 15, 2026",
        notes: "Panel interview scheduled.",
        createdAt: "2026-07-15T10:00:00Z",
        updatedAt: "2026-07-15T10:00:00Z",
    },
    {
        id: "a9",
        title: "Full Stack Developer",
        company: "Notion",
        location: "Remote",
        score: 56,
        status: "rejected",
        date: "Jul 14, 2026",
        notes: "",
        createdAt: "2026-07-14T10:00:00Z",
        updatedAt: "2026-07-14T10:00:00Z",
    },
    {
        id: "a10",
        title: "Principal Engineer",
        company: "Stripe",
        location: "Remote",
        score: 72,
        status: "offer",
        date: "Jul 10, 2026",
        notes: "Offer received! Negotiating.",
        createdAt: "2026-07-10T10:00:00Z",
        updatedAt: "2026-07-10T10:00:00Z",
    },
    {
        id: "a11",
        title: "Frontend Engineer",
        company: "Linear",
        location: "Remote",
        score: 66,
        status: "applied",
        date: "Jul 8, 2026",
        notes: "",
        createdAt: "2026-07-08T10:00:00Z",
        updatedAt: "2026-07-08T10:00:00Z",
    },
    {
        id: "a12",
        title: "Technical Lead",
        company: "MongoDB",
        location: "New York · Hybrid",
        score: 51,
        status: "rejected",
        date: "Jul 5, 2026",
        notes: "",
        createdAt: "2026-07-05T10:00:00Z",
        updatedAt: "2026-07-05T10:00:00Z",
    },
];

export const applicationsService = {
    async getApplications(): Promise<Application[]> {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return SEED_APPLICATIONS;
    },

    async updateStatus(id: string, status: ApplicationStatus): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        console.log(`✅ Application ${id} moved to ${status}`);
    },

    async updateNotes(id: string, notes: string): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        console.log(`📝 Notes updated for ${id}`, notes);
    },

    async deleteApplication(id: string): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        console.log(`🗑️ Application ${id} deleted`);
    },
};