import { useOnboarding } from "../hooks/useOnboarding";
import { StepIndicator } from "./StepIndicator";
import { WelcomeStep } from "./WelcomeStep";
import { PreferencesStep } from "./PreferencesStep";
import { ResumeStep } from "./ResumeStep";
import { ReviewStep } from "./ReviewStep";
import { ArrowLeft, Loader2 } from "lucide-react";

const STEPS = [
  { id: "welcome", label: "Welcome", description: "Get started" },
  { id: "preferences", label: "Preferences", description: "Your ideal role" },
  { id: "resume", label: "Resume", description: "Upload (optional)" },
  { id: "review", label: "Review", description: "Confirm and enter" },
];

export function OnboardingWizard() {
  const {
    currentStep,
    jobTitles,
    experienceLevel,
    employmentTypes,
    resumeFile,
    isSubmitting,
    nextStep,
    previousStep,
    goToStep,
    addJobTitle,
    removeJobTitle,
    setExperienceLevel,
    toggleEmploymentType,
    setResumeFile,
    validatePreferences,
  } = useOnboarding();

  const handleContinue = async () => {
    if (currentStep === 1) {
      if (!validatePreferences()) return;
    }
    await nextStep();
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#f6f6f4]">
      {/* Topbar */}
      <header className="border-b border-[#e3e3df] bg-white">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-6 py-[18px]">
          <div className="flex items-center gap-2">
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] bg-[#1f6f5c]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="5 13 10 18 19 7"/></svg>
            </span>
            <span className="text-[15px] font-bold tracking-tight text-[#14161b]">Novus</span>
          </div>
          <span className="text-[13px] text-[#6b6e79]">Onboarding</span>
        </div>
      </header>

      {/* Stepper */}
      <div className="mx-auto w-full max-w-[720px] px-6">
        <StepIndicator
          steps={STEPS}
          currentStep={currentStep}
          onStepClick={goToStep}
        />
      </div>

      {/* Content */}
      <main className="mx-auto w-full max-w-[720px] flex-1 px-6 py-10">
        {currentStep === 0 && <WelcomeStep onStart={handleContinue} />}
        {currentStep === 1 && (
          <PreferencesStep
            jobTitles={jobTitles}
            experienceLevel={experienceLevel}
            employmentTypes={employmentTypes}
            onAddJobTitle={addJobTitle}
            onRemoveJobTitle={removeJobTitle}
            onSetExperienceLevel={setExperienceLevel}
            onToggleEmploymentType={toggleEmploymentType}
          />
        )}
        {currentStep === 2 && <ResumeStep file={resumeFile} onFileSelect={setResumeFile} />}
        {currentStep === 3 && (
          <ReviewStep
            jobTitles={jobTitles}
            experienceLevel={experienceLevel}
            employmentTypes={employmentTypes}
            resumeFile={resumeFile}
            onEdit={goToStep}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="sticky bottom-0 border-t border-[#e3e3df] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-6 py-4">
          <button
            type="button"
            onClick={previousStep}
            hidden={currentStep === 0}
            className="inline-flex h-[38px] items-center gap-1.5 rounded-[6px] px-4 text-[14px] font-semibold text-[#3a3d46] transition-colors hover:bg-[#efefec] focus-visible:outline-2 focus-visible:outline-[#1f6f5c] focus-visible:outline-offset-2"
          >
            <ArrowLeft className="h-[15px] w-[15px]" strokeWidth={2} />
            Back
          </button>
          <span className="flex-1" />
          {currentStep > 0 && (
            <button
              type="button"
              onClick={handleContinue}
              disabled={isSubmitting}
              className="inline-flex h-[38px] items-center gap-1.5 rounded-[6px] bg-[#14161b] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#3a3d46] disabled:cursor-not-allowed disabled:bg-[#efefec] disabled:text-[#a7a9b2] focus-visible:outline-2 focus-visible:outline-[#1f6f5c] focus-visible:outline-offset-2"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{currentStep === 3 ? "Enter Novus" : "Continue"}</span>
              {!isSubmitting && (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              )}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}