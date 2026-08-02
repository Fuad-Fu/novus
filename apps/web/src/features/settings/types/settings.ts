// ============================================================
// 1. PLAN TYPES
// ============================================================

export type PlanType = "free" | "premium";

export interface Plan {
    id: string;
    name: PlanType;
    limits: PlanLimits;
}

export interface PlanLimits {
    applicationsPerMonth: number;
    applicationsUsed: number;
    resumeVersions: number;
    aiTailoring: boolean;
    interviewPrep: boolean;
    advancedAnalytics: boolean;
    prioritySupport: boolean;
}

export interface Usage {
    used: number;
    limit: number;
    percentage: number;
}

// ============================================================
// 2. GMAIL TYPES
// ============================================================

export interface GmailStatus {
    connected: boolean;
    email: string | null;
    connectedAt: string | null;
}

// ============================================================
// 3. PASSWORD TYPES
// ============================================================

export interface UpdatePasswordPayload {
    currentPassword: string;
    newPassword: string;
}

// ============================================================
// 4. FORM TYPES
// ============================================================

export interface PasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

// ============================================================
// 5. SETTINGS STATE
// ============================================================

export interface SettingsState {
    plan: Plan | null;
    usage: Usage | null;
    loading: boolean;
    error: string | null;
}

export interface GmailState {
    connected: boolean;
    email: string | null;
    connectedAt: string | null;
    loading: boolean;
    error: string | null;
}