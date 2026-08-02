import { useCallback, useEffect } from "react";
import { settingsService } from "../services/settings.service";
import { useSettingsStore } from "../stores/settings.store";

export function useSettings() {
    const { plan, usage, loading, error, setPlan, setUsage, setLoading, setError } =
        useSettingsStore();

    const fetchPlan = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [planData, usageData] = await Promise.all([
                settingsService.getPlan(),
                settingsService.getUsage(),
            ]);
            setPlan(planData);
            setUsage(usageData);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load plan");
        } finally {
            setLoading(false);
        }
    }, [setPlan, setUsage, setLoading, setError]);

    const upgradePlan = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const updatedPlan = await settingsService.upgradePlan();
            setPlan(updatedPlan);
            return updatedPlan;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to upgrade plan";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [setPlan, setLoading, setError]);

    useEffect(() => {
        void fetchPlan();
    }, [fetchPlan]);

    return {
        plan,
        usage,
        loading,
        error,
        fetchPlan,
        upgradePlan,
    };
}