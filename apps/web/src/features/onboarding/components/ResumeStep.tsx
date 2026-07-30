import { useCallback } from "react";
import { Upload, FileText, X } from "lucide-react";

interface ResumeStepProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
}

const ACCEPTED_TYPES = [".pdf", ".docx"];
const MAX_BYTES = 5 * 1024 * 1024;

function formatSize(bytes: number): string {
  const kb = bytes / 1024;
  return kb < 1024 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`;
}

export function ResumeStep({ file, onFileSelect }: ResumeStepProps) {
  const handleFile = useCallback(
    (selected: File | null) => {
      if (!selected) return;
      const ext = selected.name.split(".").pop()?.toLowerCase();
      if (!ext || !ACCEPTED_TYPES.includes(`.${ext}`)) {
        return;
      }
      if (selected.size > MAX_BYTES) {
        return;
      }
      onFileSelect(selected);
    },
    [onFileSelect]
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) handleFile(dropped);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[25px] font-semibold tracking-tight text-[#14161b]">
          Upload your master resume
        </h1>
        <p className="mt-1.5 text-[15px] text-[#6b6e79] leading-relaxed">
          Optional — you can skip this and add it later. If you upload, Novus will tailor it for each application.
        </p>
      </div>

      {!file ? (
        <div
          onClick={() => document.getElementById("resume-input")?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          tabIndex={0}
          role="button"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              document.getElementById("resume-input")?.click();
            }
          }}
          className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[14px] border-2 border-dashed border-[#cfcfc9] bg-white p-12 text-center transition-colors hover:border-[#a7a9b2] focus-visible:border-[#1f6f5c] focus-visible:bg-[#e5f1ed] focus-visible:outline-none"
        >
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#efefec]">
            <Upload className="h-5 w-5 text-[#3a3d46]" strokeWidth={1.8} />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#14161b]">
              Drag your resume here, or click to browse
            </div>
            <div className="mt-0.5 text-[12.5px] text-[#6b6e79]">
              PDF or DOCX, up to 5 MB
            </div>
          </div>
          <input
            id="resume-input"
            type="file"
            accept=".pdf,.docx"
            className="sr-only"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
        </div>
      ) : (
        <div className="flex items-center gap-3.5 rounded-[14px] border border-[#e3e3df] bg-white p-5 shadow-sm">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#efefec]">
            <FileText className="h-[18px] w-[18px] text-[#3a3d46]" strokeWidth={1.8} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-semibold text-[#14161b]">
              {file.name}
            </div>
            <div className="mt-0.5 text-xs text-[#6b6e79]">{formatSize(file.size)}</div>
          </div>
          <button
            type="button"
            onClick={() => onFileSelect(null)}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full text-[#6b6e79] transition-colors hover:bg-[#efefec] hover:text-[#14161b]"
            aria-label="Remove resume"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      )}

      <p className="text-[13.5px] leading-relaxed text-[#6b6e79]">
        You can skip this step and upload your resume later from your profile.
      </p>
    </div>
  );
}