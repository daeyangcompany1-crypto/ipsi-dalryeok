"use client";

import { Link } from "@/i18n/routing";
import type {
  ChildProfile,
  AdmissionEvent,
  Checklist,
} from "@/types/admissions";
import {
  SCHOOL_TYPE_LABELS,
  GRADE_LABELS,
  REGION_LABELS,
  EVENT_CATEGORY_LABELS,
} from "@/types/admissions";
import {
  CalendarDays,
  Clock,
  AlertTriangle,
  CheckSquare,
  ChevronRight,
  Settings,
} from "lucide-react";

function getDday(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
}

function DdayBadge({ dateStr }: { dateStr: string }) {
  const dday = getDday(dateStr);
  const base = "inline-flex items-center justify-center min-w-[52px] py-1 px-2 rounded-lg text-xs font-bold";
  if (dday < 0) return <span className={`${base} bg-[#f2f3f5] text-[#8b95a1]`}>마감</span>;
  if (dday === 0) return <span className={`${base} bg-[#fff0f0] text-[#f04452]`}>D-Day</span>;
  if (dday <= 3) return <span className={`${base} bg-[#fff0f0] text-[#f04452]`}>D-{dday}</span>;
  if (dday <= 7) return <span className={`${base} bg-[#fff8e6] text-[#f59e0b]`}>D-{dday}</span>;
  return <span className={`${base} bg-[#e8f3ff] text-[#3182f6]`}>D-{dday}</span>;
}

export function HomeClient({
  profile,
  upcomingEvents,
  checklists,
}: {
  profile: ChildProfile;
  upcomingEvents: AdmissionEvent[];
  checklists: Checklist[];
}) {
  const now = new Date();
  const urgentEvents = upcomingEvents.filter((e) => getDday(e.event_date) <= 3 && getDday(e.event_date) >= 0);
  const thisWeekEvents = upcomingEvents.filter((e) => getDday(e.event_date) >= 0 && getDday(e.event_date) <= 7);
  const laterEvents = upcomingEvents.filter((e) => getDday(e.event_date) > 7);

  const gradeLabel = profile.school_type === "middle" ? "중" : "고";

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#f2f3f5]">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between max-w-3xl">
          <Link href="/" className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#3182f6]" />
            <span className="font-bold text-[#333d4b]">입시달력</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/calendar"
              className="text-sm text-[#4e5968] hover:text-[#333d4b] font-medium transition-colors"
            >
              캘린더
            </Link>
            <Link
              href="/settings"
              className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#f7f8fa] transition-colors"
            >
              <Settings className="h-5 w-5 text-[#8b95a1]" />
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-6 max-w-3xl space-y-5">
        {/* 프로필 요약 */}
        <div className="bg-white rounded-2xl p-5 border border-[#f2f3f5] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-extrabold text-[#191f28]">
                {gradeLabel}{profile.grade} 입시 일정
              </h1>
              <p className="text-sm text-[#8b95a1] mt-1">
                {REGION_LABELS[profile.region]} · {SCHOOL_TYPE_LABELS[profile.school_type]} {GRADE_LABELS[profile.grade]}
              </p>
            </div>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-1.5 bg-[#3182f6] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1b6ff5] transition-colors"
            >
              <CalendarDays className="h-4 w-4" />
              캘린더
            </Link>
          </div>
        </div>

        {/* 마감 임박 경고 */}
        {urgentEvents.length > 0 && (
          <div className="bg-[#fff8f8] rounded-2xl p-5 border border-[#ffe0e0]">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="h-5 w-5 text-[#f04452]" />
              <span className="font-bold text-[#f04452] text-sm">
                마감 임박 {urgentEvents.length}건
              </span>
            </div>
            <div className="space-y-2">
              {urgentEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <DdayBadge dateStr={event.event_date} />
                    <span className="font-medium text-[#333d4b] text-sm">
                      {event.title}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#d1d6db]" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 이번 주 일정 */}
        <div className="bg-white rounded-2xl border border-[#f2f3f5] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-2 px-5 pt-5 pb-3">
            <Clock className="h-5 w-5 text-[#3182f6]" />
            <h2 className="font-bold text-[#191f28]">이번 주 일정</h2>
          </div>
          {thisWeekEvents.length === 0 ? (
            <div className="px-5 pb-5">
              <p className="text-sm text-[#8b95a1] text-center py-6">
                이번 주 일정이 없어요 ☀️
              </p>
            </div>
          ) : (
            <div className="pb-2">
              {thisWeekEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex items-center gap-4 py-3.5 px-5 hover:bg-[#f7f8fa] transition-colors"
                >
                  <DdayBadge dateStr={event.event_date} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#333d4b] text-sm truncate">
                      {event.title}
                    </p>
                    <p className="text-xs text-[#8b95a1] mt-0.5">
                      {event.event_date} · {EVENT_CATEGORY_LABELS[event.category]}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#d1d6db] flex-shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* 이번 달 일정 */}
        {laterEvents.length > 0 && (
          <div className="bg-white rounded-2xl border border-[#f2f3f5] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2 px-5 pt-5 pb-3">
              <CalendarDays className="h-5 w-5 text-[#3182f6]" />
              <h2 className="font-bold text-[#191f28]">다가오는 일정</h2>
            </div>
            <div className="pb-2">
              {laterEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex items-center gap-4 py-3.5 px-5 hover:bg-[#f7f8fa] transition-colors"
                >
                  <DdayBadge dateStr={event.event_date} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#333d4b] text-sm truncate">
                      {event.title}
                    </p>
                    <p className="text-xs text-[#8b95a1] mt-0.5">
                      {event.event_date}
                      {event.end_date && ` ~ ${event.end_date}`}
                      {" · "}
                      {EVENT_CATEGORY_LABELS[event.category]}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#d1d6db] flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 체크리스트 */}
        <div className="bg-white rounded-2xl border border-[#f2f3f5] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-2 px-5 pt-5 pb-3">
            <CheckSquare className="h-5 w-5 text-[#00c471]" />
            <h2 className="font-bold text-[#191f28]">
              {now.getMonth() + 1}월 체크리스트
            </h2>
          </div>
          {checklists.length === 0 ? (
            <div className="px-5 pb-5">
              <p className="text-sm text-[#8b95a1] text-center py-6">
                이번 달 체크리스트가 아직 없어요
              </p>
            </div>
          ) : (
            <div className="pb-2">
              {checklists.map((item) => (
                <Link
                  key={item.id}
                  href="/checklist"
                  className="flex items-center gap-3 py-3.5 px-5 hover:bg-[#f7f8fa] transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-[#00c471] flex-shrink-0" />
                  <span className="font-medium text-[#333d4b] text-sm flex-1">
                    {item.title}
                  </span>
                  {item.is_premium && (
                    <span className="text-xs font-bold text-[#3182f6] bg-[#e8f3ff] px-2 py-0.5 rounded-md">
                      PRO
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-[#d1d6db] flex-shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* 면책 */}
        <p className="text-xs text-[#b0b8c1] text-center py-4">
          최종 일정은 반드시 해당 기관 공식 홈페이지에서 확인하세요.
        </p>
      </main>
    </div>
  );
}
