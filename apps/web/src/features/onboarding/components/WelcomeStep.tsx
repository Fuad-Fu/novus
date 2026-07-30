import { Layers } from "lucide-react";

interface WelcomeStepProps {
  onStart: () => void;
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center text-center py-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e5f1ed] mb-5">
        <Layers className="h-7 w-7 text-[#17594a]" strokeWidth={1.8} />
      </div>
      <h2 className="text-[28px] font-bold tracking-tight text-[#14161b] mb-2">
        Welcome to Novus
      </h2>
      <p className="max-w-[420px] text-base text-[#6b6e79] leading-relaxed">
        Your AI-powered job application assistant. We'll tailor your resume for every role and help you land the right opportunities.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-7 inline-flex h-[46px] items-center gap-2 rounded-[6px] bg-[#14161b] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#3a3d46] focus-visible:outline-2 focus-visible:outline-[#1f6f5c] focus-visible:outline-offset-2"
      >
        Get started
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </button>
    </div>
  );
}