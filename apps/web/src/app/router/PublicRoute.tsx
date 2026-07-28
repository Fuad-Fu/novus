import type { ReactNode } from "react";
import { Navigate } from "react-router";

import { useAuthStore } from "@/features/auth/stores";
import { FullPageLoader } from "@/components/common";


type PublicRouteProps = {
    children: ReactNode;
};

export default function PublicRoute({
    children,
}: PublicRouteProps) {
    const { user, loading } = useAuthStore();

    if (loading) {
        return <FullPageLoader />;
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return <>{children}</>;
}