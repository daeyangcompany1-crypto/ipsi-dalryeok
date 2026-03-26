import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Math.min(parseInt(searchParams.get("limit") || "6"), 50);

  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("events")
    .select("id, title, event_date, end_date, category, is_premium")
    .eq("is_published", true)
    .eq("is_premium", false)
    .gte("event_date", today)
    .order("event_date", { ascending: true })
    .limit(limit);

  if (error) {
    return NextResponse.json({ events: [] }, { status: 500 });
  }

  return NextResponse.json({ events: data });
}
