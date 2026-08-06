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
        async function fetchSkills() {
            const { data, error } = await supabase
                .from("job_digest")
                .select("missing_skills")
                .in("status", ["pending", "reviewed"]);

            if (error || !data) {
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
            setIsLoading(false);
        }

        fetchSkills();
    }, [limit]);

    return { skills, isLoading };
}