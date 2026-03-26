import { redirect, notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { getEventById } from "@/services/admissions/actions";
import { EVENT_CATEGORY_LABELS } from "@/types/admissions";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import {
  CalendarDays,
  ExternalLink,
  ArrowLeft,
  MapPin,
  Tag,
} from "lucide-react";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  const dday = (() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(event.event_date);
    target.setHours(0, 0, 0, 0);
    return Math.ceil(
      (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
  })();

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#f2f3f5]">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between max-w-2xl">
          <Link href="/home" className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#3182f6]" />
            <span className="font-bold text-[#333d4b]">입시달력</span>
          </Link>
        </div>
      </header>
      <main className="container mx-auto px-6 py-6 max-w-2xl">
        {/* 뒤로가기 */}
        <Link
          href="/home"
          className="inline-flex items-center gap-1 text-[#8b95a1] hover:text-[#333d4b] mb-6 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          돌아가기
        </Link>

        <Card className="border border-neutral">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline">
                {EVENT_CATEGORY_LABELS[event.category]}
              </Badge>
              {dday >= 0 ? (
                <Badge
                  className={
                    dday <= 3
                      ? "bg-error text-error-content"
                      : dday <= 7
                      ? "bg-warning text-warning-content"
                      : "bg-info text-info-content"
                  }
                >
                  {dday === 0 ? "D-Day" : `D-${dday}`}
                </Badge>
              ) : (
                <Badge className="bg-neutral">마감</Badge>
              )}
            </div>
            <CardTitle className="text-2xl">{event.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* 날짜 */}
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">{event.event_date}</p>
                {event.end_date && (
                  <p className="text-sm text-base-content/60">
                    ~ {event.end_date}
                  </p>
                )}
              </div>
            </div>

            {/* 대상 */}
            {(event.target_school_type || event.target_region) && (
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <div className="flex gap-2">
                  {event.target_school_type && (
                    <Badge variant="outline">
                      {event.target_school_type === "middle"
                        ? "중학생"
                        : "고등학생"}
                    </Badge>
                  )}
                  {event.target_grade && (
                    <Badge variant="outline">{event.target_grade}학년</Badge>
                  )}
                  {event.target_region && (
                    <Badge variant="outline">
                      {event.target_region === "seoul"
                        ? "서울"
                        : event.target_region === "gyeonggi"
                        ? "경기"
                        : event.target_region === "busan"
                        ? "부산"
                        : "기타"}
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* 설명 */}
            {event.description && (
              <div>
                <h3 className="font-semibold mb-2">상세 내용</h3>
                <p className="text-base-content/70 leading-relaxed whitespace-pre-wrap">
                  {event.description}
                </p>
              </div>
            )}

            {/* 출처 */}
            {event.source_url && (
              <div className="pt-4 border-t border-neutral">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="h-4 w-4 text-base-content/50" />
                  <span className="text-sm text-base-content/50">
                    출처: {event.source_name || "공식 사이트"}
                  </span>
                </div>
                <a
                  href={event.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline text-sm"
                >
                  원본 확인하기
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            {/* 면책 */}
            <div className="bg-base-200 rounded-lg p-3 text-xs text-base-content/40">
              최종 일정은 반드시 해당 기관 공식 홈페이지에서 확인하세요.
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
