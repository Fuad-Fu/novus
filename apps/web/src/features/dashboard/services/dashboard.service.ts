import { supabase } from "@/lib/supabase";

interface DashboardStats {
    activeApplications: number;
    savedJobs: number;
    interviews: number;
    inReview: number;
    applicationsSent: number;
    responseRate: number;
    averageMatchScore: number;
}

export const dashboardService = {
    async getStats(): Promise<DashboardStats> {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        try {
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;

            if (!token) {
                throw new Error("Not authenticated");
            }

            const response = await fetch(`${API_URL}/api/v1/dashboard/stats`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            return {
                activeApplications: data.active_applications || 0,
                savedJobs: data.saved_jobs || 0,
                interviews: data.interviews || 0,
                inReview: data.in_review || 0,
                applicationsSent: data.applications_sent || 0,
                responseRate: data.response_rate || 0,
                averageMatchScore: data.average_match_score || 0,
            };
        } catch (error) {
            console.error("Error fetching dashboard stats:", error);
            // Return default values
            return {
                activeApplications: 0,
                savedJobs: 0,
                interviews: 0,
                inReview: 0,
                applicationsSent: 0,
                responseRate: 0,
                averageMatchScore: 0,
            };
        }
    },

    async getActivity(limit: number = 5) {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        try {
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;

            if (!token) {
                throw new Error("Not authenticated");
            }

            const response = await fetch(`${API_URL}/api/v1/dashboard/activity?limit=${limit}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error("Error fetching activity:", error);
            return [];
        }
    },

    // ============================================================
    // Get AI insights
    // ============================================================
    async getInsights() {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        
        try {
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;

            if (!token) {
                throw new Error("Not authenticated");
            }

            const response = await fetch(`${API_URL}/api/v1/dashboard/insights`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error("Error fetching insights:", error);
            // Return default insights
            return [
                {
                    id: 1,
                    title: "Resume Tips",
                    description: "Add measurable achievements to your resume",
                    type: "resume"
                },
                {
                    id: 2,
                    title: "Skill Recommendations",
                    description: "Include more technical skills relevant to your roles",
                    type: "skills"
                },
                {
                    id: 3,
                    title: "Profile Completion",
                    description: "Complete your profile to attract recruiters",
                    type: "profile"
                }
            ];
        }
    },
};