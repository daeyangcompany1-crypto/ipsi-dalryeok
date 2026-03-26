import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import {
  getChildProfile,
  getChecklists,
} from "@/services/admissions/actions";
import { ChecklistClient } from "./ChecklistClient";

export default async function ChecklistPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const profile = await getChildProfile();
  if (!profile) redirect("/onboarding");

  const now = new Date();
  const checklists = await getChecklists({
    schoolType: profile.school_type,
    grade: profile.grade,
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  });

  return (
    <ChecklistClient
      profile={profile}
      checklists={checklists}
      year={now.getFullYear()}
      month={now.getMonth() + 1}
    />
  );
}
