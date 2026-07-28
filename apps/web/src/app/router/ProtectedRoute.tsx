import type { ReactNode } from "react";
import { Navigate } from "react-router";

import { useAuthStore } from "@/features/auth/stores";
import { FullPageLoader } from "@/components/common";


type ProtectedRouteProps = {
    children: ReactNode;
};

export default function ProtectedRoute({
    children,
}: ProtectedRouteProps) {
    const { user, loading } = useAuthStore();

    if (loading) {
        return <FullPageLoader />;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}