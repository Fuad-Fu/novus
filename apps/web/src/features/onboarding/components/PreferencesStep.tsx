import { useRef, useState } from "react";
import type { KeyboardEvent, FocusEvent } from "react";
import { X } from "lucide-react";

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
    const val = raw.trim();
    if (!val) return;
    onAddJobTitle(val);
    setInputValue("");
    setErrors((prev) => ({ ...prev, jobTitles: false }));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === "Backspace" && inputValue === "" && jobTitles.length > 0) {
      onRemoveJobTitle(jobTitles[jobTitles.length - 1]);
      setErrors((prev) => ({ ...prev, jobTitles: false }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setTimeout(() => {
      if (document.activeElement !== inputRef.current) {
        addTag(e.target.value);
      }
    }, 150);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[25px] font-semibold tracking-tight text-[#14161b]">
          Tell us about your ideal role
        </h1>
        <p className="mt-1.5 text-[15px] text-[#6b6e79] leading-relaxed">
          We'll use these preferences to match you with the best opportunities.
        </p>
      </div>

      {/* Job Titles */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13.5px] font-semibold text-[#14161b]">
          Job titles you're targeting
        </label>
        <div
          className={[
            "flex min-h-[44px] flex-wrap items-center gap-1.5 rounded-[6px] border bg-white p-2 transition-all",
            errors.jobTitles
              ? "border-red-400 focus-within:outline-2 focus-within:outline-red-400"
              : "border-[#cfcfc9] focus-within:border-[#1f6f5c] focus-within:outline-2 focus-within:outline-[#1f6f5c] focus-within:outline-offset-1",
          ].join(" ")}
          onClick={() => inputRef.current?.focus()}
        >
          {jobTitles.map((title) => (
            <span
              key={title}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#efefec] px-2.5 py-1 text-[12.5px] font-semibold text-[#3a3d46]"
            >
              {title}
              <button
                type="button"
                onClick={() => {
                  onRemoveJobTitle(title);
                  setErrors((prev) => ({ ...prev, jobTitles: false }));
                }}
                className="inline-flex h-[15px] w-[15px] items-center justify-center rounded-full hover:bg-black/10"
                aria-label={`Remove ${title}`}
              >
                <X className="h-2.5 w-2.5" strokeWidth={2.5} />
              </button>
            </span>
          ))}
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            placeholder={jobTitles.length === 0 ? "e.g. Frontend Engineer, Product Designer" : ""}
            className="min-w-[120px] flex-1 border-0 bg-transparent px-1 py-1 text-sm outline-none placeholder:text-[#a7a9b2]"
          />
        </div>
        {errors.jobTitles && (
          <p className="text-[12.5px] text-red-500">Add at least one job title</p>
        )}
      </div>

      {/* Experience Level */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13.5px] font-semibold text-[#14161b]">
          Experience level
        </label>
        <select
          value={experienceLevel}
          onChange={(e) => {
            onSetExperienceLevel(e.target.value);
            setErrors((prev) => ({ ...prev, experience: false }));
          }}
          className={[
            "h-10 w-full rounded-[6px] border bg-white px-3 text-sm outline-none transition-all",
            errors.experience
              ? "border-red-400 focus:outline-2 focus:outline-red-400"
              : "border-[#cfcfc9] focus:border-[#1f6f5c] focus:outline-2 focus:outline-[#1f6f5c] focus:outline-offset-1",
          ].join(" ")}
        >
          <option value="">Select one</option>
          {EXPERIENCE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.experience && (
          <p className="text-[12.5px] text-red-500">Please select your experience level</p>
        )}
      </div>

      {/* Employment Type */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13.5px] font-semibold text-[#14161b]">Employment type</label>
        <div className="flex flex-wrap gap-2">
          {EMPLOYMENT_OPTIONS.map((opt) => {
            const active = employmentTypes.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onToggleEmploymentType(opt.value);
                  setErrors((prev) => ({ ...prev, employment: false }));
                }}
                className={[
                  "rounded-full border px-4 py-[7px] text-[13.5px] font-semibold transition-all",
                  active
                    ? "border-[#14161b] bg-[#14161b] text-white"
                    : "border-[#cfcfc9] bg-white text-[#3a3d46] hover:border-[#1f6f5c]",
                ].join(" ")}
                aria-pressed={active}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {errors.employment && (
          <p className="text-[12.5px] text-red-500">Select at least one employment type</p>
        )}
      </div>
    </div>
  );
}