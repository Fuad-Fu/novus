import { useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { Check, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";



interface PreferencesStepProps {
  jobTitles: string[];
  experienceLevel: string;
  employmentTypes: string[];

  onAddJobTitle: (title: string) => void;
  onRemoveJobTitle: (title: string) => void;
  onSetExperienceLevel: (level: string) => void;
  onToggleEmploymentType: (type: string) => void;
}

const EXPERIENCE_OPTIONS = [
  { value: "entry", label: "Entry" },
  { value: "junior", label: "Junior" },
  { value: "mid", label: "Mid" },
  { value: "senior", label: "Senior" },
  { value: "lead", label: "Lead" },
];

const EMPLOYMENT_OPTIONS = [
  { value: "fulltime", label: "Full-time" },
  { value: "parttime", label: "Part-time" },
  { value: "remote", label: "Remote" },
  { value: "internship", label: "Internship" },
];

export function PreferencesStep({
  jobTitles,
  experienceLevel,
  employmentTypes,
  onAddJobTitle,
  onRemoveJobTitle,
  onSetExperienceLevel,
  onToggleEmploymentType,
}: PreferencesStepProps) {
  const [inputValue, setInputValue] = useState("");

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const inputRef = useRef<HTMLInputElement>(null);

  const addTag = (raw: string) => {
    const value = raw.trim();

    if (!value) return;

    onAddJobTitle(value);

    setInputValue("");

    setErrors((prev) => ({
      ...prev,
      jobTitles: false,
    }));
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();

      addTag(inputValue);
    }

    if (
      e.key === "Backspace" &&
      inputValue === "" &&
      jobTitles.length > 0
    ) {
      onRemoveJobTitle(jobTitles[jobTitles.length - 1]);
    }
  };

  const handleBlur = (
    e: FocusEvent<HTMLInputElement>
  ) => {
    setTimeout(() => {
      if (document.activeElement !== inputRef.current) {
        addTag(e.target.value);
      }
    }, 150);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Tell us about your ideal role
        </h1>

        <p className="text-muted-foreground">
          We'll personalize Novus based on your
          preferences.
        </p>
      </div>

      {/* Job Titles */}

      <div className="space-y-3">
        <Label>
          Job titles
        </Label>

        <div
          onClick={() => inputRef.current?.focus()}
          className={cn(
            "flex min-h-12 flex-wrap items-center gap-2 rounded-xl border bg-background p-3 transition-all",
            errors.jobTitles
              ? "border-destructive"
              : "border-border focus-within:border-primary"
          )}
        >
          {jobTitles.map((title) => (
            <Badge
              key={title}
              variant="secondary"
              className="gap-2 px-3 py-1"
            >
              {title}

              <button
                type="button"
                onClick={() =>
                  onRemoveJobTitle(title)
                }
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) =>
              setInputValue(e.target.value)
            }
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            placeholder="Frontend Engineer, Product Designer..."
            className="h-auto min-w-[180px] flex-1 border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
          />
        </div>

        {errors.jobTitles && (
          <p className="text-sm text-destructive">
            Add at least one job title.
          </p>
        )}
      </div>

      {/* Experience */}

      <div className="space-y-3">
        <Label>
          Experience level
        </Label>

        <Select
          value={experienceLevel}
          onValueChange={(value) => {
            if (!value) return;

            onSetExperienceLevel(value);

            setErrors((prev) => ({
              ...prev,
              experience: false,
            }));
          }}
        >
          <SelectTrigger className="h-11 rounded-xl">
            <SelectValue placeholder="Select experience level" />
          </SelectTrigger>

          <SelectContent>
            {EXPERIENCE_OPTIONS.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {errors.experience && (
          <p className="text-sm text-destructive">
            Please select your experience level.
          </p>
        )}
      </div>

      {/* Employment Types */}

      <div className="space-y-3">
        <Label>
          Employment type
        </Label>

        <div className="grid grid-cols-2 gap-3">
          {EMPLOYMENT_OPTIONS.map((option) => {
            const active = employmentTypes.includes(
              option.value
            );

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onToggleEmploymentType(
                    option.value
                  );

                  setErrors((prev) => ({
                    ...prev,
                    employment: false,
                  }));
                }}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-4 text-left transition-all",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-muted"
                )}
              >
                <div>
                  <p className="font-medium">
                    {option.label}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {option.value === "remote" &&
                      "Work from anywhere"}

                    {option.value === "fulltime" &&
                      "Permanent position"}

                    {option.value === "parttime" &&
                      "Flexible hours"}

                    {option.value === "internship" &&
                      "Student or graduate"}
                  </p>
                </div>

                <div
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border transition-all",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border"
                  )}
                >
                  {active && (
                    <Check className="h-3.5 w-3.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {errors.employment && (
          <p className="text-sm text-destructive">
            Select at least one employment type.
          </p>
        )}
      </div>
    </div>
  );
}