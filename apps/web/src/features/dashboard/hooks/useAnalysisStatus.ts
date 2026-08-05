import { useEffect, useState } from "react";

export type AnalysisStatus = "processing" | "completed" | "failed";

export function useAnalysisStatus() {
    const [status, setStatus] = useState<AnalysisStatus>("processing");

    // MOCK: Simulates AI job matching process
    useEffect(() => {
        const timer = setTimeout(() => setStatus("completed"), 60000);
        return () => clearTimeout(timer);
    }, []);

    const retry = () => {
        setStatus("processing");
        setTimeout(() => setStatus("completed"), 4000);
    };

    return { status, retry };
}