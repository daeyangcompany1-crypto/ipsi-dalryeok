"use client";

import { useRouter } from "next/navigation";
import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ChildProfile, AdmissionEvent } from "@/types/admissions";
import {
  SCHOOL_TYPE_LABELS,
  GRADE_LABELS,
  EVENT_CATEGORY_LABELS,
} from "@/types/admissions";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/shared/Header";

const CATEGORY_COLORS: Record<string, string> = {
  suneung: "bg-error",
  mock_exam: "bg-warning",
  susi: "bg-info",
  jeongsi: "bg-primary",
  high_admission: "bg-success",
  essay_interview: "bg-secondary",
  other: "bg-neutral",
};

export function CalendarClient({
  events,
  year,
  month,
  profile,
}: {
  events: AdmissionEvent[];
  year: number;
  month: number;
  profile: ChildProfile;
}) {
  const router = useRouter();

  // 달력 계산
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month;

  // 날짜별 이벤트 그룹화
  const eventsByDate: Record<string, AdmissionEvent[]> = {};
  events.forEach((event) => {
    const day = parseInt(event.event_date.split("-")[2]);
    const key = String(day);
    if (!eventsByDate[key]) eventsByDate[key] = [];
    eventsByDate[key].push(event);
  });

  function navigateMonth(delta: number) {
    let newMonth = month + delta;
    let newYear = year;
    if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    } else if (newMonth < 1) {
      newMonth = 12;
      newYear--;
    }
    router.push(`/calendar?year=${newYear}&month=${newMonth}`);
  }

  const dayHeaders = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <div className="min-h-screen bg-base-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold">
            {SCHOOL_TYPE_LABELS[profile.school_type]}{" "}
            {GRADE_LABELS[profile.grade]} 맞춤 캘린더
          </h1>
        </div>

        {/* 월 네비게이션 */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateMonth(-1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h2 className="text-2xl font-bold">
            {year}년 {month}월
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateMonth(1)}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* 카테고리 범례 */}
        <div className="flex flex-wrap gap-2 mb-4">
          {Object.entries(EVENT_CATEGORY_LABELS).map(([key, label]) => (
            <div key={key} className="flex items-center gap-1.5 text-xs">
              <div
                className={`w-2.5 h-2.5 rounded-full ${CATEGORY_COLORS[key]}`}
              />
              <span className="text-base-content/60">{label}</span>
            </div>
          ))}
        </div>

        {/* 달력 그리드 */}
        <div className="border border-neutral rounded-lg overflow-hidden">
          {/* 요일 헤더 */}
          <div className="grid grid-cols-7 bg-base-200">
            {dayHeaders.map((day, i) => (
              <div
                key={day}
                className={`py-2 text-center text-sm font-medium ${
                  i === 0
                    ? "text-error"
                    : i === 6
                    ? "text-info"
                    : "text-base-content/60"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 날짜 셀 */}
          <div className="grid grid-cols-7">
            {/* 빈 셀 (첫째 날 이전) */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="border-t border-neutral p-2 min-h-[80px]" />
            ))}

            {/* 날짜 셀 */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayOfWeek = (firstDay + i) % 7;
              const isToday = isCurrentMonth && today.getDate() === day;
              const dayEvents = eventsByDate[String(day)] || [];

              return (
                <div
                  key={day}
                  className={`border-t border-neutral p-1.5 min-h-[80px] ${
                    isToday ? "bg-primary/5" : ""
                  }`}
                >
                  <div
                    className={`text-sm mb-1 ${
                      isToday
                        ? "font-bold text-primary"
                        : dayOfWeek === 0
                        ? "text-error"
                        : dayOfWeek === 6
                        ? "text-info"
                        : "text-base-content"
                    }`}
                  >
                    {day}
                  </div>
                  <div className="space-y-0.5">
                    {dayEvents.slice(0, 3).map((event) => (
                      <Link
                        key={event.id}
                        href={`/events/${event.id}`}
                        className={`block text-[10px] leading-tight px-1 py-0.5 rounded truncate text-white ${
                          CATEGORY_COLORS[event.category] || "bg-neutral"
                        }`}
                      >
                        {event.title}
                      </Link>
                    ))}
                    {dayEvents.length > 3 && (
                      <span className="text-[10px] text-base-content/40 px-1">
                        +{dayEvents.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 이번 달 일정 리스트 */}
        {events.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-bold mb-4">
              {month}월 일정 목록 ({events.length}개)
            </h3>
            <div className="space-y-2">
              {events.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex items-center gap-3 py-3 px-4 hover:bg-base-200 rounded-lg transition-colors border border-neutral"
                >
                  <div
                    className={`w-3 h-3 rounded-full flex-shrink-0 ${
                      CATEGORY_COLORS[event.category]
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{event.title}</p>
                    <p className="text-sm text-base-content/50">
                      {event.event_date}
                      {event.end_date && ` ~ ${event.end_date}`}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {EVENT_CATEGORY_LABELS[event.category]}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="text-xs text-base-content/30 text-center mt-8">
          최종 일정은 반드시 해당 기관 공식 홈페이지에서 확인하세요.
        </p>
      </main>
    </div>
  );
}
