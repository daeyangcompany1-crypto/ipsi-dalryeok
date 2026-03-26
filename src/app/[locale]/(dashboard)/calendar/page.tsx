import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { getChildProfile, getEventsByMonth } from "@/services/admissions/actions";
import { CalendarClient } from "./CalendarClient";

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; month?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const profile = await getChildProfile();
  if (!profile) redirect("/onboarding");

  const params = await searchParams;
  const now = new Date();
  const year = params.year ? parseInt(params.year) : now.getFullYear();
  const month = params.month ? parseInt(params.month) : now.getMonth() + 1;

  const events = await getEventsByMonth(year, month, {
    schoolType: profile.school_type,
    grade: profile.grade,
    region: profile.region,
  });

  return (
    <CalendarClient
      events={events}
      year={year}
      month={month}
      profile={profile}
    />
  );
}
