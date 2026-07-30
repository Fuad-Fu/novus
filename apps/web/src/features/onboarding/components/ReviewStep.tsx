import { FileText, MapPin, Briefcase, Star } from "lucide-react";

interface ReviewStepProps {
  jobTitles: string[];
  experienceLevel: string;
  employmentTypes: string[];
  resumeFile: File | null;
  onEdit: (stepIndex: number) => void;
}

const EXP_LABELS: Record<string, string> = {
  entry: "Entry",
  junior: "Junior",
  mid: "Mid",
  senior: "Senior",
  lead: "Lead",
};

const EMP_LABELS: Record<string, string> = {
  fulltime: "Full-time",
  parttime: "Part-time",
  remote: "Remote",
  internship: "Internship",
};

export function ReviewStep({
  jobTitles,
  experienceLevel,
  employmentTypes,
  resumeFile,
  onEdit,
}: ReviewStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[25px] font-semibold tracking-tight text-[#14161b]">
          Review before you start
        </h1>
        <p className="mt-1.5 text-[15px] text-[#6b6e79] leading-relaxed">
          Double-check everything, then let Novus start finding matches.
        </p>
      </div>

      {/* Resume */}
      <div className="flex items-start justify-between gap-3 rounded-[14px] border border-[#e3e3df] bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3.5">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#efefec]">
            <FileText className="h-[18px] w-[18px] text-[#3a3d46]" strokeWidth={1.8} />
          </div>
          <div>
            <div className="text-[13.5px] font-semibold text-[#14161b]">Resume</div>
            <div className="mt-0.5 text-[13px] text-[#6b6e79]">
              {resumeFile ? resumeFile.name : "No resume uploaded (optional)"}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onEdit(2)}
          className="inline-flex h-[30px] items-center gap-1.5 rounded-[6px] px-3 text-[12.5px] font-semibold text-[#3a3d46] transition-colors hover:bg-[#efefec]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          Edit
        </button>
      </div>

      {/* Preferences */}
      <div className="rounded-[14px] border border-[#e3e3df] bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#efefec]">
              <MapPin className="h-[18px] w-[18px] text-[#3a3d46]" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold text-[#14161b]">Preferences</div>
              <div className="mt-0.5 text-[13px] text-[#6b6e79]">
                {experienceLevel ? EXP_LABELS[experienceLevel] ?? experienceLevel : "No experience level"}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {jobTitles.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-full bg-[#e5f1ed] px-2.5 py-1 text-[12.5px] font-semibold text-[#17594a]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1 text-xs text-[#6b6e79]">
                  <Briefcase className="h-3.5 w-3.5" strokeWidth={1.8} />
                  {employmentTypes.length > 0
                    ? employmentTypes.map((t) => EMP_LABELS[t] ?? t).join(", ")
                    : "No employment type selected"}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onEdit(1)}
            className="inline-flex h-[30px] items-center gap-1.5 rounded-[6px] px-3 text-[12.5px] font-semibold text-[#3a3d46] transition-colors hover:bg-[#efefec]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Edit
          </button>
        </div>
      </div>

      {/* Gmail teaser */}
      <div className="flex items-start gap-3.5 rounded-[14px] border border-dashed border-[#cfcfc9] bg-white p-5">
        <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#efefec]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a3d46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
        </div>
        <div>
          <div className="text-[13.5px] font-semibold text-[#14161b]">Gmail connection</div>
          <div className="mt-0.5 text-[13px] text-[#6b6e79]">
            You'll connect Gmail later, right before Novus sends your first application. Nothing goes out without your approval.
          </div>
        </div>
      </div>

      {/* Tip */}
      <div className="flex items-start gap-2.5 rounded-[10px] bg-[#e5f1ed] p-4">
        <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#17594a]" strokeWidth={1.8} />
        <p className="text-[13.5px] leading-relaxed text-[#17594a]">
          Next, Novus starts matching jobs against your profile. Your first digest with Match Scores will be ready shortly.
        </p>
      </div>
    </div>
  );
}