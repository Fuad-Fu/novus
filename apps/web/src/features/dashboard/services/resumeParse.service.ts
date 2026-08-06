// features/dashboard/services/resumeParse.service.ts
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export interface ParseResumePayload {
    user_id: string;
    url: string;
}

export async function triggerResumeParse(payload: ParseResumePayload) {
    const response = await fetch(`${API_BASE_URL}/parse-resume`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || "Failed to parse resume");
    }

    return response.json();
}