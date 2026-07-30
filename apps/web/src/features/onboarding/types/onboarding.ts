export type ExperienceLevel = "entry" | "junior" | "mid" | "senior" | "lead" | "";

export type EmploymentType = "fulltime" | "parttime" | "remote" | "internship";

export interface OnboardingData {
  jobTitles: string[];
  experienceLevel: ExperienceLevel;
  employmentTypes: EmploymentType[];
  resumeUrl?: string | null;
}