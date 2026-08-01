import { profileService } from "@/features/auth/services/profile.service";
import { useProfileStore } from "@/features/auth/stores/profile.store";
import { supabase } from "@/lib/supabase";

export const onboardingService = {
  async uploadResume(file: File): Promise<string> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error("Not authenticated");

    const { data: files } = await supabase.storage
      .from("resumes")
      .list(user.id);

    if (files && files.length > 0) {
      await supabase.storage
        .from("resumes")
        .remove(files.map((f) => `${user.id}/${f.name}`));
    }

    const fileExt = file.name.split(".").pop();
    const filePath = `${user.id}/resume-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(filePath, file, { upsert: true });

    if (uploadError) throw uploadError;

    const {
      data: { publicUrl },
    } = supabase.storage.from("resumes").getPublicUrl(filePath);

    return publicUrl;
  },

  async completeOnboarding(data: {
    jobTitles: string[];
    experienceLevel: string;
    employmentTypes: string[];
    resumeUrl?: string | null;
  }) {
    const updated = await profileService.updateProfile({
      job_titles: data.jobTitles,
      experience_level: data.experienceLevel,
      employment_types: data.employmentTypes,
      resume_url: data.resumeUrl ?? null,
      onboarding_completed: true,
    });

    useProfileStore.getState().setProfile(updated);
    return updated;
  },
};