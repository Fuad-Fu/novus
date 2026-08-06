import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { Brand } from "@/components/common";

import { useOnboarding } from "../hooks/useOnboarding";
import { PreferencesStep } from "./PreferencesStep";
import { ResumeStep } from "./ResumeStep";
import { ReviewStep } from "./ReviewStep";
import { StepIndicator } from "./StepIndicator";
import { WelcomeStep } from "./WelcomeStep";

const STEPS = [
    {
        id: "welcome",
        label: "Welcome",
        description: "Get started",
    },
    {
        id: "preferences",
        label: "Preferences",
        description: "Your ideal role",
    },
    {
        id: "resume",
        label: "Resume",
        description: "Upload",
    },
    {
        id: "review",
        label: "Review",
        description: "Confirm",
    },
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

    async function handleContinue() {
        if (currentStep === 1 && !validatePreferences()) {
            return;
        }

        if (currentStep === 2 && !resumeFile) {
            return;
        }


        await nextStep();
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}

            <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                    <Brand />

                    <span className="text-sm text-muted-foreground">
                        Onboarding
                    </span>
                </div>
            </header>

            {/* Content */}

            <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10">
                <div>
                    <StepIndicator
                        steps={STEPS}
                        currentStep={currentStep}
                        onStepClick={goToStep}
                    />
                </div>

                <Card className="rounded-2xl shadow-sm">
                    <div className="p-8 md:p-10">
                        {currentStep === 0 && (
                            <WelcomeStep
                                onStart={handleContinue}
                            />
                        )}

                        {currentStep === 1 && (
                            <PreferencesStep
                                jobTitles={jobTitles}
                                experienceLevel={experienceLevel}
                                employmentTypes={employmentTypes}
                                onAddJobTitle={addJobTitle}
                                onRemoveJobTitle={removeJobTitle}
                                onSetExperienceLevel={
                                    setExperienceLevel
                                }
                                onToggleEmploymentType={
                                    toggleEmploymentType
                                }
                            />
                        )}

                        {currentStep === 2 && (
                            <ResumeStep
                                file={resumeFile}
                                onFileSelect={setResumeFile}
                            />
                        )}

                        {currentStep === 3 && (
                            <ReviewStep
                                jobTitles={jobTitles}
                                experienceLevel={experienceLevel}
                                employmentTypes={employmentTypes}
                                resumeFile={resumeFile}
                                onEdit={goToStep}
                            />
                        )}
                    </div>
                </Card>
            </div>

            {/* Footer */}

            {currentStep > 0 && (
                <footer className="sticky bottom-0 border-t bg-background/95 backdrop-blur">
                    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                        <Button
                            variant="ghost"
                            onClick={previousStep}
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back
                        </Button>

                        <Button
                            onClick={handleContinue}
                            disabled={isSubmitting}
                        >
                            {isSubmitting && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}

                            {currentStep === 3 ? (
                                <>
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Enter Novus
                                </>
                            ) : (
                                <>
                                    Continue
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </div>
                </footer>
            )}
        </div>
    );
}