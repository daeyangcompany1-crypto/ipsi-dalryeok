import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { getChildProfile } from "@/services/admissions/actions";
import { OnboardingClient } from "./OnboardingClient";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // 이미 프로필이 있으면 홈으로
  const profile = await getChildProfile();
  if (profile) redirect("/home");

  return <OnboardingClient />;
}
