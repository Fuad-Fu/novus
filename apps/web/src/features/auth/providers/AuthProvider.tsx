import { useEffect, type PropsWithChildren } from "react";

import { authService } from "../services";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "../stores";
import { profileService } from "../services/profile.service";
import { useProfileStore } from "../stores/profile.store";


export function AuthProvider({ children }: PropsWithChildren) {

    const {
        setProfile,
        clear: clearProfile,
    } = useProfileStore();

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

                if (session?.user) {
                    const profile = await profileService.getProfile(session.user.id);
                    setProfile(profile);
                }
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

                profileService
                    .getProfile(session.user.id)
                    .then(setProfile)
                    .catch(console.error);
            } else {
                clear();
                clearProfile();
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [
        setUser,
        setSession,
        setLoading,
        clear,
        setProfile,
        clearProfile,
    ]);

    return <>{children}</>;
}