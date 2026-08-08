import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface SkillFocus {
    name: string;
    jobs: number;
    demand: number;
}

export function useSkillsToFocus(limit = 4) {
    const [skills, setSkills] = useState<SkillFocus[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function fetchSkills() {
            try {
                // 1. Get authenticated user
                const { data: { user } } = await supabase.auth.getUser();

                if (!isMounted) return;

                if (!user) {
                    setSkills([]);
                    setIsLoading(false);
                    return;
                }

                // 2. Fetch missing skills scoped to current user
                const { data, error } = await supabase
                    .from("job_digest")
                    .select("missing_skills")
                    .eq("user_id", user.id)
                    .in("status", ["pending", "reviewed"]);

                if (!isMounted) return;

                if (error || !data) {
                    setSkills([]);
                    setIsLoading(false);
                    return;
                }

                const totalJobs = data.length;
                const skillCounts: Record<string, number> = {};

                data.forEach((row) => {
                    const list = row.missing_skills as string[] | null;
                    if (Array.isArray(list)) {
                        list.forEach((skill) => {
                            if (skill) {
                                skillCounts[skill] = (skillCounts[skill] || 0) + 1;
                            }
                        });
                    }
                });

                const computedSkills: SkillFocus[] = Object.entries(skillCounts)
                    .map(([name, count]) => ({
                        name,
                        jobs: count,
                        demand: totalJobs > 0 ? Math.round((count / totalJobs) * 100) : 0,
                    }))
                    .sort((a, b) => b.jobs - a.jobs)
                    .slice(0, limit);

                setSkills(computedSkills);
            } catch {
                if (isMounted) {
                    setSkills([]);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        void fetchSkills();

        return () => {
            isMounted = false;
        };
    }, [limit]);

    return { skills, isLoading };
}