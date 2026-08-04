import { supabase } from "@/lib/supabase";
import type { Application, ApplicationStatus } from "../types/application";
import type { ApplicationData } from "@/types/api";

export const applicationsService = {
    // ============================================================
    // Get applications from backend API
    // ============================================================
    async getApplications(): Promise<Application[]> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        try {
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;

            if (!token) {
                throw new Error("Not authenticated");
            }

            const response = await fetch(`${API_URL}/api/v1/applications`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json() as { applications: ApplicationData[] };
            
            return result.applications.map((app: ApplicationData): Application => ({
                id: app.id,
                title: app.job_title || "Unknown Position",
                company: app.company || "Unknown Company",
                location: "",
                score: 0,
                status: app.status as ApplicationStatus || "applied",
                date: app.applied_at ? new Date(app.applied_at).toLocaleDateString() : "",
                notes: app.notes || "",
                createdAt: app.applied_at,
                updatedAt: app.updated_at,
            }));
        } catch (error) {
            console.error("Error fetching applications:", error);
            return [];
        }
    },

    // ============================================================
    // Create a new application
    // ============================================================
    async createApplication(data: {
        job_id: string;
        status?: ApplicationStatus;
        notes?: string;
    }): Promise<Application> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;

        if (!token) {
            throw new Error("Not authenticated");
        }

        const response = await fetch(`${API_URL}/api/v1/applications`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json() as ApplicationData;
        
        return {
            id: result.id,
            title: result.job_title || "Unknown Position",
            company: result.company || "Unknown Company",
            location: "",
            score: 0,
            status: result.status as ApplicationStatus || "applied",
            date: result.applied_at ? new Date(result.applied_at).toLocaleDateString() : "",
            notes: result.notes || "",
            createdAt: result.applied_at,
            updatedAt: result.updated_at,
        };
    },

    // ============================================================
    // Update application status
    // ============================================================
    async updateStatus(id: string, status: ApplicationStatus): Promise<void> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;

        if (!token) {
            throw new Error("Not authenticated");
        }

        const response = await fetch(`${API_URL}/api/v1/applications/${id}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    },

    // ============================================================
    // Update application notes
    // ============================================================
    async updateNotes(id: string, notes: string): Promise<void> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;

        if (!token) {
            throw new Error("Not authenticated");
        }

        const response = await fetch(`${API_URL}/api/v1/applications/${id}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ notes }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    },

    // ============================================================
    // Delete application
    // ============================================================
    async deleteApplication(id: string): Promise<void> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;

        if (!token) {
            throw new Error("Not authenticated");
        }

        const response = await fetch(`${API_URL}/api/v1/applications/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    },
};