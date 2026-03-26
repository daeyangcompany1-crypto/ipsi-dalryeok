"use client";

import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
} from "lucide-react";
import { Header } from "@/components/shared/Header";

function getDday(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function DdayBadge({ dateStr }: { dateStr: string }) {
  const dday = getDday(dateStr);
  if (dday < 0) return <Badge className="bg-neutral">마감</Badge>;
  if (dday === 0) return <Badge className="bg-error text-error-content">D-Day</Badge>;
  if (dday <= 3) return <Badge className="bg-error text-error-content">D-{dday}</Badge>;
  if (dday <= 7) return <Badge className="bg-warning text-warning-content">D-{dday}</Badge>;
  return <Badge className="bg-info text-info-content">D-{dday}</Badge>;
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
  const thisWeekEvents = upcomingEvents.filter((e) => getDday(e.event_date) <= 7);
  const thisMonthEvents = upcomingEvents.filter(
    (e) => getDday(e.event_date) > 7 && getDday(e.event_date) <= 31
  );
  const urgentEvents = upcomingEvents.filter((e) => getDday(e.event_date) <= 3);

  return (
    <div className="min-h-screen bg-base-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* 프로필 요약 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-base-content">
              {SCHOOL_TYPE_LABELS[profile.school_type]}{" "}
              {GRADE_LABELS[profile.grade]} 입시 일정
            </h1>
            <p className="text-base-content/60 mt-1">
              {REGION_LABELS[profile.region]} 기준 맞춤 일정
            </p>
          </div>
          <Link
            href="/calendar"
            className="btn btn-primary btn-sm gap-2"
          >
            <CalendarDays className="h-4 w-4" />
            캘린더
          </Link>
        </div>

        {/* 마감 임박 경고 */}
        {urgentEvents.length > 0 && (
          <Card className="border-error/50 bg-error/5 mb-6">
            <CardContent className="py-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-5 w-5 text-error" />
                <span className="font-semibold text-error">
                  마감 임박 일정 {urgentEvents.length}개
                </span>
              </div>
              {urgentEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex items-center justify-between py-2 hover:bg-error/5 rounded px-2 transition-colors"
                >
                  <span className="font-medium">{event.title}</span>
                  <DdayBadge dateStr={event.event_date} />
                </Link>
              ))}
            </CardContent>
          </Card>
        )}

        {/* 이번 주 일정 */}
        <Card className="mb-6 border border-neutral">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              이번 주 일정
            </CardTitle>
          </CardHeader>
          <CardContent>
            {thisWeekEvents.length === 0 ? (
              <p className="text-base-content/50 text-center py-4">
                이번 주 일정이 없어요.
              </p>
            ) : (
              <div className="space-y-2">
                {thisWeekEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="flex items-center justify-between py-3 px-3 hover:bg-base-200 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <DdayBadge dateStr={event.event_date} />
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-base-content/50">
                          {event.event_date} | {EVENT_CATEGORY_LABELS[event.category]}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-base-content/30" />
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 이번 달 핵심 일정 */}
        <Card className="mb-6 border border-neutral">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-primary" />
              이번 달 일정
            </CardTitle>
          </CardHeader>
          <CardContent>
            {thisMonthEvents.length === 0 ? (
              <p className="text-base-content/50 text-center py-4">
                이번 달 추가 일정이 없어요.
              </p>
            ) : (
              <div className="space-y-2">
                {thisMonthEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="flex items-center justify-between py-3 px-3 hover:bg-base-200 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <DdayBadge dateStr={event.event_date} />
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-base-content/50">
                          {event.event_date} | {EVENT_CATEGORY_LABELS[event.category]}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-base-content/30" />
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 이번 달 체크리스트 */}
        <Card className="mb-6 border border-neutral">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-primary" />
              {now.getMonth() + 1}월 체크리스트
            </CardTitle>
          </CardHeader>
          <CardContent>
            {checklists.length === 0 ? (
              <p className="text-base-content/50 text-center py-4">
                이번 달 체크리스트가 아직 없어요.
              </p>
            ) : (
              <div className="space-y-3">
                {checklists.map((item) => (
                  <Link
                    key={item.id}
                    href="/checklist"
                    className="flex items-center justify-between py-3 px-3 hover:bg-base-200 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="font-medium">{item.title}</span>
                    </div>
                    {item.is_premium && (
                      <Badge className="bg-primary/10 text-primary">PRO</Badge>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 면책 고지 */}
        <p className="text-xs text-base-content/30 text-center mt-8">
          최종 일정은 반드시 해당 기관 공식 홈페이지에서 확인하세요.
        </p>
      </main>
    </div>
  );
}
