// features/dashboard/hooks/useAnalysisStatus.ts
import { useEffect, useState } from "react";
import type { AnalysisStatus } from "../components/widgets/AnalysisStatus";

export function useAnalysisStatus() {
    const [status, setStatus] = useState<AnalysisStatus>("processing");

    // MOCK: Simulates backend lifecycle.
    // Replace this with a real query to profile.analysis_status when ready.
    useEffect(() => {
        const timers = [
            setTimeout(() => setStatus("processing"), 2500),
            setTimeout(() => setStatus("completed"), 8000),
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    const retry = () => {
        setStatus("processing");
        setTimeout(() => setStatus("processing"), 1000);
        setTimeout(() => setStatus("completed"), 6000);
    };

    return { status, retry };
}