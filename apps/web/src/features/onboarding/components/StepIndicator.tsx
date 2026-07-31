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

export function StepIndicator({
    steps,
    currentStep,
    onStepClick,
}: StepIndicatorProps) {
    const progress =
        steps.length > 1
            ? (currentStep / (steps.length - 1)) * 100
            : 0;

    return (
        <div className="pb-2 pt-6">
            {/* Desktop */}
            <nav
                className="relative hidden items-start justify-between md:flex"
                aria-label="Progress"
            >
                <div className="absolute left-0 right-0 top-5 h-px bg-border" />

                <div
                    className="absolute left-0 top-5 h-px bg-primary transition-all duration-500"
                    style={{
                        width: `${progress}%`,
                    }}
                />

                {steps.map((step, index) => {
                    const current = index === currentStep;
                    const completed = index < currentStep;

                    return (
                        <div
                            key={step.id}
                            className="relative z-10 flex flex-1 flex-col items-center gap-3 first:items-start last:items-end"
                        >
                            <button
                                type="button"
                                disabled={!completed}
                                onClick={() =>
                                    completed &&
                                    onStepClick?.(index)
                                }
                                className={[
                                    "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all",
                                    current &&
                                        "border-primary bg-background text-primary ring-4 ring-primary/10",
                                    completed &&
                                        "border-primary bg-primary text-primary-foreground",
                                    !current &&
                                        !completed &&
                                        "border-border bg-background text-muted-foreground",
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                            >
                                {completed ? (
                                    <Check className="h-4 w-4" />
                                ) : (
                                    index + 1
                                )}
                            </button>

                            <div className="text-center">
                                <div
                                    className={[
                                        "text-sm font-medium transition-colors",
                                        current || completed
                                            ? "text-foreground"
                                            : "text-muted-foreground",
                                    ].join(" ")}
                                >
                                    {step.label}
                                </div>

                                <div className="mt-1 hidden text-xs text-muted-foreground lg:block">
                                    {step.description}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </nav>

            {/* Mobile */}
            <div className="md:hidden">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium">
                        Step {currentStep + 1} of {steps.length}
                    </span>

                    <span className="text-sm text-muted-foreground">
                        {steps[currentStep]?.label}
                    </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{
                            width: `${((currentStep + 1) / steps.length) * 100}%`,
                        }}
                    />
                </div>
            </div>
        </div>
    );
}