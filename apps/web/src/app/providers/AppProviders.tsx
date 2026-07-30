import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider } from "@/features/auth/providers";

const queryClient = new QueryClient();

import { ThemeProvider } from "@/components/theme/ThemeProvider";

type Props = {
    children: ReactNode;
};

export default function AppProviders({ children }: Props) {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
}