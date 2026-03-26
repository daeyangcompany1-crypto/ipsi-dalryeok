"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { EVENT_CATEGORY_LABELS } from "@/types/admissions";
import type { EventCategory } from "@/types/admissions";
import {
  CalendarDays,
  Bell,
  CheckSquare,
  ChevronRight,
  Check,
  X,
  ArrowRight,
} from "lucide-react";

interface PreviewEvent {
  id: string;
  title: string;
  event_date: string;
  end_date: string | null;
  category: EventCategory;
  is_premium: boolean;
}

function getDday(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
}

export default function LandingPage() {
  const [events, setEvents] = useState<PreviewEvent[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("/api/events/upcoming?limit=50")
      .then((res) => res.json())
      .then((data) => setEvents(data.events ?? []))
      .catch(() => {});
  }, []);

  const visibleEvents = showAll ? events : events.slice(0, 5);

  return (
    <div className="min-h-screen bg-white text-[#191f28]">
      {/* ========== Header ========== */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-[#f2f3f5]">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-5xl">
          <Link href="/" className="flex items-center gap-2">
            <CalendarDays className="h-6 w-6 text-[#3182f6]" />
            <span className="text-xl font-bold tracking-tight">입시달력</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 bg-[#3182f6] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1b6ff5] transition-colors"
          >
            무료로 시작
          </Link>
        </div>
      </header>

      {/* ========== Hero ========== */}
      <section className="pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 bg-[#e8f3ff] text-[#3182f6] px-4 py-2 rounded-full text-sm font-medium mb-8">
            <CalendarDays className="h-4 w-4" />
            중1~고2 학부모 맞춤 서비스
          </div>
          <h1 className="text-[2.5rem] md:text-[3.5rem] leading-[1.2] font-extrabold tracking-tight mb-6">
            우리 아이 입시 일정,
            <br />
            <span className="text-[#3182f6]">놓치면 안 되는 것만</span>
            <br />
            알려드려요
          </h1>
          <p className="text-lg md:text-xl text-[#8b95a1] leading-relaxed mb-10 max-w-xl mx-auto">
            수능, 모의고사, 수시·정시, 고입까지.
            <br />
            학년과 지역에 맞는 일정만 골라서 보여줘요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 bg-[#3182f6] text-white h-14 px-8 rounded-2xl text-lg font-semibold hover:bg-[#1b6ff5] transition-colors shadow-[0_4px_14px_rgba(49,130,246,0.25)]"
            >
              무료로 시작하기
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <p className="text-sm text-[#b0b8c1] mt-5">
            카드 등록 없이 바로 시작할 수 있어요
          </p>
        </div>
      </section>

      {/* ========== 문제 섹션: "이런 경험 있으신가요?" ========== */}
      <section className="py-20 bg-[#f7f8fa]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            이런 경험 있으신가요?
          </h2>
          <div className="space-y-4">
            {[
              {
                text: "맘카페에서 본 입시 일정이 맞는 건지 확인할 수가 없어요",
                sub: "정보의 정확성을 검증하기 어렵습니다",
              },
              {
                text: "수시 원서접수 마감일을 하루 늦게 알았어요",
                sub: "흩어진 일정을 일일이 찾아봐야 합니다",
              },
              {
                text: "우리 애 학년에 해당하는 일정만 보고 싶은데, 전부 섞여 있어요",
                sub: "학년·지역별 맞춤 필터가 없습니다",
              },
              {
                text: "입시 컨설턴트는 비싸고, 혼자 정리하자니 시간이 없어요",
                sub: "합리적인 비용으로 체계적 관리가 필요합니다",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-4 items-start bg-white rounded-2xl p-5 border border-[#f2f3f5] shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              >
                <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-[#fff0f0] flex items-center justify-center">
                  <span className="text-[#f04452] text-sm">!</span>
                </div>
                <div>
                  <p className="font-medium text-[#333d4b] leading-snug">
                    {item.text}
                  </p>
                  <p className="text-sm text-[#8b95a1] mt-1">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-lg text-[#4e5968]">
              <strong className="text-[#3182f6]">입시달력</strong>은 이 문제를
              해결합니다.
            </p>
          </div>
        </div>
      </section>

      {/* ========== 다가오는 일정 미리보기 ========== */}
      {events.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                다가오는 입시 일정
              </h2>
              <p className="text-[#8b95a1]">
                실시간으로 업데이트되는 공식 일정이에요
              </p>
            </div>
            <div className="space-y-2.5">
              {visibleEvents.map((event) => {
                const dday = getDday(event.event_date);
                return (
                  <div
                    key={event.id}
                    className="flex items-center gap-4 py-4 px-5 rounded-2xl bg-[#f7f8fa] hover:bg-[#f0f2f5] transition-colors"
                  >
                    <div
                      className={`flex-shrink-0 min-w-[52px] text-center py-1.5 px-2 rounded-lg text-xs font-bold ${
                        dday <= 3
                          ? "bg-[#fff0f0] text-[#f04452]"
                          : dday <= 7
                          ? "bg-[#fff8e6] text-[#f59e0b]"
                          : "bg-[#e8f3ff] text-[#3182f6]"
                      }`}
                    >
                      {dday === 0 ? "D-Day" : `D-${dday}`}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#333d4b] truncate">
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
                  </div>
                );
              })}
            </div>
            <div className="text-center mt-6 flex flex-col sm:flex-row gap-2.5 justify-center">
              {!showAll && events.length > 5 && (
                <button
                  onClick={() => setShowAll(true)}
                  className="text-[#3182f6] text-sm font-medium hover:underline"
                >
                  전체 {events.length}개 일정 보기
                </button>
              )}
              {showAll && (
                <button
                  onClick={() => setShowAll(false)}
                  className="text-[#8b95a1] text-sm font-medium hover:underline"
                >
                  접기
                </button>
              )}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-[#3182f6] font-semibold text-sm hover:underline"
              >
                로그인하면 우리 아이 학년에 맞는 일정만 볼 수 있어요
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ========== 핵심 기능 3가지 ========== */}
      <section id="features" className="py-20 bg-[#f7f8fa]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              이런 걸 해줘요
            </h2>
            <p className="text-[#8b95a1] text-lg">
              프로필 한 번 등록하면, 맞춤 일정이 자동으로 따라와요
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {/* 카드 1 */}
            <div className="bg-white rounded-3xl p-7 border border-[#f2f3f5] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#e8f3ff] flex items-center justify-center mb-5">
                <CalendarDays className="h-6 w-6 text-[#3182f6]" />
              </div>
              <h3 className="text-lg font-bold mb-2.5 text-[#333d4b]">
                우리 애 맞춤 캘린더
              </h3>
              <p className="text-sm text-[#8b95a1] leading-relaxed">
                학교급, 학년, 지역, 목표만 입력하면 우리 아이에게 해당하는
                일정만 모아서 보여줘요. 불필요한 정보는 보지 않아도 돼요.
              </p>
            </div>

            {/* 카드 2 */}
            <div className="bg-white rounded-3xl p-7 border border-[#f2f3f5] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#e6f9ef] flex items-center justify-center mb-5">
                <CheckSquare className="h-6 w-6 text-[#00c471]" />
              </div>
              <h3 className="text-lg font-bold mb-2.5 text-[#333d4b]">
                이번 달 체크리스트
              </h3>
              <p className="text-sm text-[#8b95a1] leading-relaxed">
                &ldquo;이번 달 꼭 챙겨야 할 것 3가지&rdquo; — 입시 전문가가
                학년별로 매월 큐레이션해서 알려드려요.
              </p>
            </div>

            {/* 카드 3 */}
            <div className="bg-white rounded-3xl p-7 border border-[#f2f3f5] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#fff8e6] flex items-center justify-center mb-5">
                <Bell className="h-6 w-6 text-[#f59e0b]" />
              </div>
              <h3 className="text-lg font-bold mb-2.5 text-[#333d4b]">
                중요 일정 즉시 알림
              </h3>
              <p className="text-sm text-[#8b95a1] leading-relaxed">
                마감 7일·3일·1일·당일 다중 알림. 일정이 변경되면 즉시
                알려드려요. 놓칠 일이 없어요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 3단계 프로세스 ========== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              30초면 시작할 수 있어요
            </h2>
          </div>
          <div className="space-y-0">
            {[
              {
                step: "1",
                title: "가입하기",
                desc: "Google 계정이나 이메일로 바로 가입",
              },
              {
                step: "2",
                title: "자녀 프로필 등록",
                desc: "학교급, 학년, 지역, 목표(선택)만 입력",
              },
              {
                step: "3",
                title: "맞춤 일정 확인",
                desc: "바로 우리 아이에게 맞는 입시 일정이 표시돼요",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#3182f6] text-white flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </div>
                  {i < 2 && (
                    <div className="w-px h-12 bg-[#e5e8eb]" />
                  )}
                </div>
                <div className="pt-1.5 pb-8">
                  <h3 className="font-bold text-[#333d4b] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#8b95a1]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 무료/유료 비교표 ========== */}
      <section id="pricing" className="py-20 bg-[#f7f8fa]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">요금</h2>
            <p className="text-[#8b95a1] text-lg">
              기본 기능은 무료. 맞춤 관리는 커피 한 잔 값이에요.
            </p>
          </div>

          {/* 비교표 */}
          <div className="bg-white rounded-3xl border border-[#e5e8eb] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            {/* 헤더 */}
            <div className="grid grid-cols-3 border-b border-[#f2f3f5]">
              <div className="p-5" />
              <div className="p-5 text-center border-l border-[#f2f3f5]">
                <p className="font-bold text-[#333d4b]">무료</p>
                <p className="text-2xl font-extrabold mt-1">₩0</p>
              </div>
              <div className="p-5 text-center border-l border-[#f2f3f5] bg-[#f8fbff]">
                <div className="inline-block bg-[#3182f6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1.5">
                  추천
                </div>
                <p className="font-bold text-[#333d4b]">프로</p>
                <p className="text-2xl font-extrabold mt-1 text-[#3182f6]">
                  ₩4,900
                </p>
                <p className="text-xs text-[#8b95a1]">/월</p>
              </div>
            </div>

            {/* 비교 행 */}
            {[
              { feature: "자녀 프로필 등록", free: true, pro: true },
              { feature: "공통 일정 보기", free: true, pro: true },
              { feature: "기본 캘린더", free: true, pro: true },
              { feature: "맞춤 일정 필터", free: false, pro: true },
              { feature: "다중 알림 (7·3·1·당일)", free: false, pro: true },
              { feature: "월간 체크리스트", free: false, pro: true },
              { feature: "일정 변경 즉시 알림", free: false, pro: true },
              { feature: "광고 제거", free: false, pro: true },
            ].map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 ${
                  i % 2 === 0 ? "" : "bg-[#fafbfc]"
                } border-b border-[#f2f3f5] last:border-b-0`}
              >
                <div className="p-4 text-sm text-[#4e5968] flex items-center">
                  {row.feature}
                </div>
                <div className="p-4 flex items-center justify-center border-l border-[#f2f3f5]">
                  {row.free ? (
                    <Check className="h-5 w-5 text-[#00c471]" />
                  ) : (
                    <X className="h-4 w-4 text-[#d1d6db]" />
                  )}
                </div>
                <div
                  className={`p-4 flex items-center justify-center border-l border-[#f2f3f5] ${
                    i % 2 === 0 ? "bg-[#f8fbff]" : "bg-[#f5f9ff]"
                  }`}
                >
                  <Check className="h-5 w-5 text-[#3182f6]" />
                </div>
              </div>
            ))}

            {/* 하단 CTA */}
            <div className="grid grid-cols-3 border-t border-[#e5e8eb]">
              <div className="p-5" />
              <div className="p-5 flex items-center justify-center border-l border-[#f2f3f5]">
                <Link
                  href="/login"
                  className="text-sm font-semibold text-[#4e5968] hover:text-[#333d4b] transition-colors"
                >
                  시작하기
                </Link>
              </div>
              <div className="p-5 flex items-center justify-center border-l border-[#f2f3f5] bg-[#f8fbff]">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 bg-[#3182f6] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1b6ff5] transition-colors"
                >
                  무료 체험
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 하단 CTA ========== */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-5">
            지금 시작하면,
            <br />
            다음 일정을 놓치지 않아요.
          </h2>
          <p className="text-[#8b95a1] text-lg mb-10">
            3만 명의 학부모가 입시달력으로 일정을 관리하고 있어요.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 bg-[#3182f6] text-white h-14 px-10 rounded-2xl text-lg font-semibold hover:bg-[#1b6ff5] transition-colors shadow-[0_4px_14px_rgba(49,130,246,0.25)]"
          >
            지금 무료로 시작하기
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* ========== Footer ========== */}
      <footer className="py-10 bg-[#f7f8fa] border-t border-[#e5e8eb]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-[#3182f6]" />
              <span className="font-bold">입시달력</span>
            </div>
            <div className="flex gap-6 text-sm text-[#8b95a1]">
              <Link
                href="/privacy"
                className="hover:text-[#333d4b] transition-colors"
              >
                개인정보처리방침
              </Link>
              <Link
                href="/terms"
                className="hover:text-[#333d4b] transition-colors"
              >
                이용약관
              </Link>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-[#e5e8eb] text-center text-xs text-[#b0b8c1] space-y-1">
            <p>
              © {new Date().getFullYear()} 입시달력. All rights reserved.
            </p>
            <p>
              최종 일정은 반드시 해당 기관 공식 홈페이지에서 확인하세요.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
