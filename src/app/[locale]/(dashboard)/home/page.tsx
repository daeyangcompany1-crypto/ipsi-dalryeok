import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import {
  getChildProfile,
  getUpcomingEvents,
  getChecklists,
} from "@/services/admissions/actions";
import { HomeClient } from "./HomeClient";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const profile = await getChildProfile();
  if (!profile) redirect("/onboarding");

  const now = new Date();
  const [upcomingEvents, checklists] = await Promise.all([
    getUpcomingEvents({
      limit: 10,
      schoolType: profile.school_type,
      grade: profile.grade,
      region: profile.region,
    }),
    getChecklists({
      schoolType: profile.school_type,
      grade: profile.grade,
      year: now.getFullYear(),
      month: now.getMonth() + 1,
    }),
  ]);

  return (
    <HomeClient
      profile={profile}
      upcomingEvents={upcomingEvents}
      checklists={checklists}
    />
  );
}
