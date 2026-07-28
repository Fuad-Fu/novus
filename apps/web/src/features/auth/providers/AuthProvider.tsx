import { useEffect, type PropsWithChildren } from "react";

import { authService } from "../services";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "../stores";

export function AuthProvider({ children }: PropsWithChildren) {
    const {
        setUser,
        setSession,
        setLoading,
        clear,
    } = useAuthStore();

    useEffect(() => {
        async function initialize() {
            try {
                const session = await authService.getSession();

                setSession(session);
                setUser(session?.user ?? null);
            } finally {
                setLoading(false);
            }
        }

        initialize();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session) {
                setSession(session);
                setUser(session.user);
            } else {
                clear();
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [setUser, setSession, setLoading, clear]);

    return <>{children}</>;
}