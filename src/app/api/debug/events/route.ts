import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  // 1. RLS 적용된 쿼리 (anon key)
  const { data: published, error: pubError } = await supabase
    .from("events")
    .select("id, title, event_date, category, is_published")
    .eq("is_published", true)
    .order("event_date", { ascending: true })
    .limit(10);

  // 2. RLS 없이 전체 조회 (is_published 필터 없이)
  const { data: all, error: allError } = await supabase
    .from("events")
    .select("id, title, event_date, is_published")
    .order("event_date", { ascending: true })
    .limit(10);

  return NextResponse.json({
    today,
    published: { count: published?.length ?? 0, data: published, error: pubError?.message },
    all: { count: all?.length ?? 0, data: all, error: allError?.message },
    env: {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL ? "SET" : "MISSING",
      anon: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "SET" : "MISSING",
    },
  });
}
