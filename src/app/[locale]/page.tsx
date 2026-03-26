"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CalendarDays,
  Bell,
  CheckSquare,
  Shield,
  Clock,
  GraduationCap,
} from "lucide-react";
import { Header } from "@/components/shared/Header";
import { EVENT_CATEGORY_LABELS } from "@/types/admissions";
import type { EventCategory } from "@/types/admissions";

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
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export default function LandingPage() {
  const [events, setEvents] = useState<PreviewEvent[]>([]);

  useEffect(() => {
    fetch("/api/events/upcoming")
      .then((res) => res.json())
      .then((data) => setEvents(data.events ?? []))
      .catch(() => {});
  }, []);
  return (
    <div className="flex min-h-screen flex-col bg-base-100">
      <Header />

      {/* Hero */}
      <section className="py-20 md:py-32 bg-base-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-0 px-4 py-1.5 text-sm">
            중1~고2 학부모 맞춤
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-base-content mb-6 leading-tight">
            우리 아이 입시 일정,
            <br />
            <span className="text-primary">놓치면 안 되는 것만</span> 알려줘요
          </h1>
          <p className="text-lg md:text-xl text-base-content/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            수능, 모의고사, 수시·정시, 고입까지.
            <br />
            학년과 지역에 맞는 일정만 골라서 보여드려요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="h-14 px-8 text-lg bg-primary text-primary-content hover:brightness-110"
              asChild
            >
              <Link href="/login">무료로 시작하기 →</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg"
              asChild
            >
              <Link href="#features">어떤 서비스인가요?</Link>
            </Button>
          </div>
          <p className="text-sm text-base-content/40 mt-4">
            가입만 하면 바로 일정을 볼 수 있어요. 카드 등록 없음.
          </p>
        </div>
      </section>

      {/* Pain Point */}
      <section className="py-16 bg-base-200 border-y border-neutral">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-base-content">
            &ldquo;뭔가 놓치고 있는 건 아닐까?&rdquo;
          </h2>
          <p className="text-base-content/60 text-lg leading-relaxed">
            입시 정보는 KICE, 어디가, 고입정보포털, 각 대학 입학처...
            <br />
            여기저기 흩어져 있어서 하나씩 찾아봐야 해요.
            <br />
            <strong className="text-base-content">입시달력</strong>은 이걸 한 곳에 모아,
            우리 아이 학년에 맞게 보여줍니다.
          </p>
        </div>
      </section>

      {/* 다가오는 일정 미리보기 */}
      {events.length > 0 && (
        <section className="py-20 bg-base-100">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                다가오는 입시 일정
              </h2>
              <p className="text-base-content/60 text-lg">
                로그인하면 우리 아이 학년에 맞는 일정만 볼 수 있어요.
              </p>
            </div>
            <div className="space-y-3">
              {events.map((event) => {
                const dday = getDday(event.event_date);
                return (
                  <div
                    key={event.id}
                    className="flex items-center justify-between py-4 px-5 rounded-lg border border-neutral hover:border-primary/30 transition-colors bg-base-200"
                  >
                    <div className="flex items-center gap-4">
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
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-base-content/50">
                          {event.event_date}
                          {event.end_date && ` ~ ${event.end_date}`}
                          {" · "}
                          {EVENT_CATEGORY_LABELS[event.category]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href="/login">로그인하고 맞춤 일정 보기 →</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section id="features" className="py-20 bg-base-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              이런 걸 해줘요
            </h2>
            <p className="text-base-content/60 text-lg">
              프로필 한 번 등록하면, 맞춤 일정이 자동으로 따라와요.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<GraduationCap className="h-6 w-6 text-primary" />}
              title="자녀 프로필 등록"
              description="학교급, 학년, 지역, 목표만 입력하면 개인화 시작. 30초면 돼요."
            />
            <FeatureCard
              icon={<Clock className="h-6 w-6 text-error" />}
              title="다가오는 일정"
              description="마감 임박 순으로 정렬. D-7 이하는 빨간색으로 강조해요."
            />
            <FeatureCard
              icon={<CalendarDays className="h-6 w-6 text-info" />}
              title="맞춤 캘린더"
              description="월간 캘린더에 우리 아이에게 해당하는 일정만 표시해요."
            />
            <FeatureCard
              icon={<CheckSquare className="h-6 w-6 text-success" />}
              title="월간 체크리스트"
              description="&ldquo;이번 달 꼭 챙겨야 할 것 3가지&rdquo; — 입시 전문가 큐레이션."
            />
            <FeatureCard
              icon={<Bell className="h-6 w-6 text-warning" />}
              title="불안형 알림"
              description="일정 변경 즉시 알림, 마감 7일·3일·1일·당일 다중 알림."
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6 text-secondary" />}
              title="공식 출처 연동"
              description="KICE, 어디가, 고입정보포털 등 공식 사이트 원본 링크 제공."
            />
          </div>
        </div>
      </section>

      {/* Target */}
      <section className="py-20 bg-base-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              이런 분께 딱이에요
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <TargetCard
              emoji="👩‍👧"
              title="중학생 학부모"
              description="고입이 아직 멀게 느껴지지만, 미리 알아두면 불안하지 않아요."
            />
            <TargetCard
              emoji="👨‍👦"
              title="고1·고2 학부모"
              description="내신, 모의고사, 수시 준비... 놓치면 안 되는 것들 한눈에."
            />
            <TargetCard
              emoji="🎯"
              title="특목고·의대 목표"
              description="목표에 맞는 일정만 필터링. 불필요한 정보는 걸러요."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-base-100 border-t border-neutral">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">요금</h2>
            <p className="text-base-content/60 text-lg">
              MVP 기간에는 모든 기능이 무료예요.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free */}
            <Card className="border border-neutral bg-base-200">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-xl font-bold mb-1">무료</h3>
                <p className="text-base-content/50 mb-4">기본 일정 확인</p>
                <div className="text-4xl font-extrabold mb-6">₩0</div>
                <ul className="space-y-3 text-sm">
                  <PricingItem included>공통 일정 보기</PricingItem>
                  <PricingItem included>자녀 프로필 등록</PricingItem>
                  <PricingItem included>기본 캘린더</PricingItem>
                  <PricingItem>맞춤 필터</PricingItem>
                  <PricingItem>다중 알림</PricingItem>
                  <PricingItem>월간 체크리스트</PricingItem>
                </ul>
                <Button className="w-full mt-6" variant="outline" asChild>
                  <Link href="/login">시작하기</Link>
                </Button>
              </CardContent>
            </Card>
            {/* Pro */}
            <Card className="border-2 border-primary bg-base-200 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-content px-4">추천</Badge>
              </div>
              <CardContent className="pt-8 pb-8">
                <h3 className="text-xl font-bold mb-1">프로</h3>
                <p className="text-base-content/50 mb-4">맞춤 관리</p>
                <div className="text-4xl font-extrabold mb-1">₩4,900</div>
                <p className="text-base-content/40 text-sm mb-6">/월</p>
                <ul className="space-y-3 text-sm">
                  <PricingItem included>무료 플랜 전체 포함</PricingItem>
                  <PricingItem included>맞춤 일정 필터</PricingItem>
                  <PricingItem included>다중 알림 (7·3·1·당일)</PricingItem>
                  <PricingItem included>월간 체크리스트</PricingItem>
                  <PricingItem included>일정 변경 즉시 알림</PricingItem>
                  <PricingItem included>광고 제거</PricingItem>
                </ul>
                <Button className="w-full mt-6 bg-primary text-primary-content hover:brightness-110" asChild>
                  <Link href="/login">무료 체험 시작</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-base-200">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            지금 시작하면,
            <br />
            다음 일정을 놓치지 않아요.
          </h2>
          <Button
            size="lg"
            className="h-14 px-10 text-lg bg-primary text-primary-content hover:brightness-110"
            asChild
          >
            <Link href="/login">무료로 시작하기 →</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-base-100 border-t border-neutral">
        <div className="container mx-auto px-4 text-center text-base-content/40 text-sm space-y-2">
          <p>© {new Date().getFullYear()} 입시달력. All rights reserved.</p>
          <p>
            최종 일정은 반드시 해당 기관 공식 홈페이지에서 확인하세요.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              개인정보처리방침
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Sub-components ---

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="border border-neutral hover:border-primary/30 transition-colors bg-base-200">
      <CardContent className="pt-6">
        <div className="mb-4">{icon}</div>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-base-content/60 text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function TargetCard({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <Card className="border border-neutral bg-base-100 text-center">
      <CardContent className="pt-8 pb-8">
        <span className="text-4xl mb-4 block">{emoji}</span>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-base-content/60 text-sm">{description}</p>
      </CardContent>
    </Card>
  );
}

function PricingItem({
  children,
  included = false,
}: {
  children: React.ReactNode;
  included?: boolean;
}) {
  return (
    <li className={`flex items-center gap-2 ${included ? "" : "text-base-content/30"}`}>
      {included ? (
        <span className="text-success">✓</span>
      ) : (
        <span>—</span>
      )}
      {children}
    </li>
  );
}
