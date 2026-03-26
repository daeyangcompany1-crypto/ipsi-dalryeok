"use server";

import { createClient } from "@/utils/supabase/server";
import type {
  ChildProfile,
  AdmissionEvent,
  Checklist,
  SchoolType,
  Grade,
  Region,
  Goal,
} from "@/types/admissions";

// ========== 자녀 프로필 ==========

export async function getChildProfile(): Promise<ChildProfile | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("child_profiles")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return data;
}

export async function upsertChildProfile(profile: {
  school_type: SchoolType;
  grade: Grade;
  region: Region;
  goal: Goal | null;
}): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "로그인이 필요합니다." };

  const { error } = await supabase.from("child_profiles").upsert(
    {
      user_id: user.id,
      ...profile,
    },
    { onConflict: "user_id" }
  );

  if (error) return { success: false, error: error.message };
  return { success: true };
}

// ========== 입시 일정 ==========

export async function getUpcomingEvents(options?: {
  limit?: number;
  schoolType?: SchoolType;
  grade?: Grade;
  region?: Region;
}): Promise<AdmissionEvent[]> {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  let query = supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .gte("event_date", today)
    .order("event_date", { ascending: true });

  // 맞춤 필터: 해당 프로필에 맞는 일정 + 전체 대상 일정
  if (options?.schoolType) {
    query = query.or(
      `target_school_type.is.null,target_school_type.eq.${options.schoolType}`
    );
  }
  if (options?.grade) {
    query = query.or(
      `target_grade.is.null,target_grade.eq.${options.grade}`
    );
  }
  if (options?.region) {
    query = query.or(
      `target_region.is.null,target_region.eq.${options.region}`
    );
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data } = await query;
  return data ?? [];
}

export async function getEventsByMonth(
  year: number,
  month: number,
  options?: {
    schoolType?: SchoolType;
    grade?: Grade;
    region?: Region;
  }
): Promise<AdmissionEvent[]> {
  const supabase = await createClient();

  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate =
    month === 12
      ? `${year + 1}-01-01`
      : `${year}-${String(month + 1).padStart(2, "0")}-01`;

  let query = supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .gte("event_date", startDate)
    .lt("event_date", endDate)
    .order("event_date", { ascending: true });

  if (options?.schoolType) {
    query = query.or(
      `target_school_type.is.null,target_school_type.eq.${options.schoolType}`
    );
  }
  if (options?.grade) {
    query = query.or(
      `target_grade.is.null,target_grade.eq.${options.grade}`
    );
  }
  if (options?.region) {
    query = query.or(
      `target_region.is.null,target_region.eq.${options.region}`
    );
  }

  const { data } = await query;
  return data ?? [];
}

export async function getEventById(
  id: string
): Promise<AdmissionEvent | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .single();

  return data;
}

// ========== 체크리스트 ==========

export async function getChecklists(options: {
  schoolType: SchoolType;
  grade: Grade;
  year: number;
  month: number;
}): Promise<Checklist[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("checklists")
    .select("*")
    .eq("is_published", true)
    .eq("school_type", options.schoolType)
    .eq("grade", options.grade)
    .eq("year", options.year)
    .eq("month", options.month)
    .order("sort_order", { ascending: true });

  return data ?? [];
}
