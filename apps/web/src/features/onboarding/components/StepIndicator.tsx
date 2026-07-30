import { Check } from "lucide-react";

interface Step {
  id: string;
  label: string;
  description: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (index: number) => void;
}

export function StepIndicator({ steps, currentStep, onStepClick }: StepIndicatorProps) {
  const progress = steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0;

  return (
    <div className="pt-6 pb-2">
      {/* Desktop stepper */}
      <nav className="relative hidden md:flex items-start justify-between" aria-label="Onboarding progress">
        <div className="absolute left-0 right-0 top-[19px] h-px bg-[#e3e3df]" />
        <div
          className="absolute left-0 top-[19px] h-px bg-[#1f6f5c] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />

        {steps.map((step, idx) => {
          const isCurrent = idx === currentStep;
          const isComplete = idx < currentStep;
          const isClickable = isComplete && onStepClick;

          return (
            <div key={step.id} className="relative z-10 flex flex-1 flex-col items-center gap-2.5 first:items-start last:items-end">
              <button
                type="button"
                onClick={() => isClickable && onStepClick(idx)}
                className={[
                  "flex h-10 w-10 items-center justify-center rounded-full border text-[13px] font-semibold font-mono transition-all duration-200",
                  isCurrent
                    ? "border-[#1f6f5c] text-[#1f6f5c] shadow-[0_0_0_4px_#e5f1ed] bg-white"
                    : isComplete
                    ? "border-[#1f6f5c] bg-[#1f6f5c] text-white"
                    : "border-[#cfcfc9] bg-white text-[#6b6e79]",
                  isClickable ? "cursor-pointer" : "cursor-default",
                ].join(" ")}
                aria-current={isCurrent ? "step" : undefined}
              >
                {isComplete ? (
                  <Check className="h-4 w-4 stroke-[2.5]" />
                ) : (
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                )}
              </button>
              <div className={[
                "text-center",
                idx === 0 ? "text-left" : "",
                idx === steps.length - 1 ? "text-right" : "",
              ].join(" ")}>
                <div className={[
                  "text-[13.5px] font-semibold transition-colors",
                  isCurrent || isComplete ? "text-[#14161b]" : "text-[#a7a9b2]",
                ].join(" ")}>
                  {step.label}
                </div>
                <div className="hidden lg:block mt-0.5 text-xs text-[#6b6e79]">
                  {step.description}
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Mobile stepper */}
      <div className="md:hidden">
        <div className="flex items-center justify-between text-[13.5px]">
          <span className="font-semibold">Step {currentStep + 1} of {steps.length}</span>
          <span className="text-[#6b6e79]">{steps[currentStep]?.label}</span>
        </div>
        <div className="mt-2 h-[5px] rounded-full bg-[#efefec] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#1f6f5c] transition-all duration-500 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}