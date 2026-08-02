import type { ResumeReviewData } from "../types/resumeReview";

export const SEED_REVIEW_DATA: ResumeReviewData = {
    fileName: "Fufu_Resume_2026.pdf",
    reviewedAt: "Reviewed just now",
    score: {
        value: 78,
        level: "good",
        label: "Good",
        color: "#b8863b",
        summary:
            "Solid foundation — a few quick fixes to your Experience bullets would meaningfully strengthen it.",
    },
    strengths: [
        {
            id: "s1",
            title: "Clear, consistent formatting",
            description:
                "Section headers, dates, and bullet structure are consistent throughout — easy to scan quickly.",
            category: "strength",
            tags: [],
        },
        {
            id: "s2",
            title: "Strong technical breadth",
            description:
                "React, TypeScript, and Tailwind all show up multiple times across different roles, not just listed once.",
            category: "strength",
            tags: [],
        },
        {
            id: "s3",
            title: "Concise bullets",
            description:
                "Most bullets are one line — no dense paragraphs a recruiter has to dig through.",
            category: "strength",
            tags: [],
        },
    ],
    improvements: [
        {
            id: "i1",
            title: "Quantify your impact",
            description:
                "3 of 6 bullets under your Sydek internship describe what you did but not the result. Add a number where you can — time saved, users affected, performance improved.",
            category: "improve",
            tags: ["Experience"],
        },
        {
            id: "i2",
            title: "Swap generic openers for stronger verbs",
            description:
                "Two bullets start with 'Responsible for' or 'Helped with.' Lead with what you actually did — 'Built,' 'Shipped,' 'Reduced.'",
            category: "improve",
            tags: ["Experience"],
        },
        {
            id: "i3",
            title: "GraphQL is listed but never used",
            description:
                "It appears in your skills list but not in any experience bullet. Tie it to a specific project, or remove it — unused skills raise more questions than they answer.",
            category: "improve",
            tags: ["Skills"],
        },
        {
            id: "i4",
            title: "Reduce repeated bullet openers",
            description:
                "Three bullets in a row start with 'Built.' Vary the structure so each one reads as a distinct contribution.",
            category: "improve",
            tags: ["Experience"],
        },
    ],
    additions: [
        {
            id: "a1",
            title: "A short summary at the top",
            description:
                "Recruiters scan the first few lines before anything else. Two sentences on who you are and what you're looking for goes a long way.",
            category: "add",
            tags: [],
        },
        {
            id: "a2",
            title: "Location",
            description:
                "Your contact section doesn't list a city — some recruiter searches and ATS filters use it.",
            category: "add",
            tags: [],
        },
        {
            id: "a3",
            title: "A link to your portfolio or GitHub",
            description:
                "For a frontend role, a live project link does more to prove your work than another bullet point.",
            category: "add",
            tags: [],
        },
    ],
    atsFlags: [
        {
            id: "ats1",
            label: "Text extraction",
            description:
                "Converted to clean, readable text with no garbled characters.",
            status: "pass",
        },
        {
            id: "ats2",
            label: "Contact information",
            description:
                "Email found, but no phone number detected.",
            status: "flag",
        },
        {
            id: "ats3",
            label: "Standard section headers",
            description:
                "Experience, Education, and Skills sections all detected clearly.",
            status: "pass",
        },
        {
            id: "ats4",
            label: "Length",
            description: "1 page — easy to scan.",
            status: "pass",
        },
    ],
};