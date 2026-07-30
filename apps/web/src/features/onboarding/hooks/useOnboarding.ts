import { useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useProfile } from "@/features/auth/hooks/useProfile";
import { useOnboardingStore } from "../stores/onboarding.store";
import { onboardingService } from "../services/onboarding.service";

export function useOnboarding() {
  const navigate = useNavigate();
  const { profile, loading } = useProfile();
  const store = useOnboardingStore();

  useEffect(() => {
    if (!loading && profile?.onboarding_completed) {
      navigate("/dashboard", { replace: true });
    }
  }, [profile, loading, navigate]);

  const validatePreferences = useCallback(() => {
    return (
      store.jobTitles.length > 0 &&
      store.experienceLevel !== "" &&
      store.employmentTypes.length > 0
    );
  }, [store.jobTitles, store.experienceLevel, store.employmentTypes]);

  const nextStep = useCallback(async () => {
    if (store.currentStep === 1 && !validatePreferences()) {
      return false;
    }

    if (store.currentStep === 3) {
      store.setSubmitting(true);
      try {
        let resumeUrl: string | null = null;
        if (store.resumeFile) {
          resumeUrl = await onboardingService.uploadResume(store.resumeFile);
        }
        await onboardingService.completeOnboarding({
          jobTitles: store.jobTitles,
          experienceLevel: store.experienceLevel,
          employmentTypes: store.employmentTypes,
          resumeUrl,
        });
        toast.success("Welcome to Novus!");
        return true;
      } catch {
        toast.error("Unable to save your preferences. Please try again.");
        return false;
      } finally {
        store.setSubmitting(false);
      }
    }

    store.nextStep();
    return true;
  }, [store, validatePreferences]);

  const previousStep = useCallback(() => {
    store.prevStep();
  }, [store]);

  const goToStep = useCallback(
    (step: number) => {
      if (step < store.currentStep) {
        store.setStep(step);
      }
    },
    [store]
  );

  return {
    currentStep: store.currentStep,
    jobTitles: store.jobTitles,
    experienceLevel: store.experienceLevel,
    employmentTypes: store.employmentTypes,
    resumeFile: store.resumeFile,
    isSubmitting: store.isSubmitting,
    nextStep,
    previousStep,
    goToStep,
    addJobTitle: store.addJobTitle,
    removeJobTitle: store.removeJobTitle,
    setExperienceLevel: store.setExperienceLevel,
    toggleEmploymentType: store.toggleEmploymentType,
    setResumeFile: store.setResumeFile,
    clearResume: () => store.setResumeFile(null),
    validatePreferences,
  };
}