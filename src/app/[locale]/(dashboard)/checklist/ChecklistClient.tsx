"use client";

import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ChildProfile, Checklist } from "@/types/admissions";
import {
  SCHOOL_TYPE_LABELS,
  GRADE_LABELS,
} from "@/types/admissions";
import { CheckSquare, ArrowLeft, Lock } from "lucide-react";
import { Header } from "@/components/shared/Header";

export function ChecklistClient({
  profile,
  checklists,
  year,
  month,
}: {
  profile: ChildProfile;
  checklists: Checklist[];
  year: number;
  month: number;
}) {
  return (
    <div className="min-h-screen bg-base-100">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* 뒤로가기 */}
        <Link
          href="/home"
          className="inline-flex items-center gap-1 text-base-content/60 hover:text-base-content mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          홈으로
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-primary" />
            {month}월 체크리스트
          </h1>
          <p className="text-base-content/60 mt-1">
            {SCHOOL_TYPE_LABELS[profile.school_type]}{" "}
            {GRADE_LABELS[profile.grade]} 학부모님을 위한 이번 달 할 일
          </p>
        </div>

        {checklists.length === 0 ? (
          <Card className="border border-neutral">
            <CardContent className="py-12 text-center">
              <CheckSquare className="h-12 w-12 text-base-content/20 mx-auto mb-4" />
              <p className="text-base-content/50 text-lg">
                {year}년 {month}월 체크리스트가 아직 준비되지 않았어요.
              </p>
              <p className="text-base-content/30 mt-2 text-sm">
                매월 초에 업데이트됩니다.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {checklists.map((item, index) => (
              <Card
                key={item.id}
                className={`border transition-all ${
                  item.is_premium
                    ? "border-primary/30 hover:border-primary/50"
                    : "border-neutral hover:border-primary/30"
                }`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-bold">
                        {index + 1}
                      </span>
                      {item.title}
                    </CardTitle>
                    {item.is_premium && (
                      <Badge className="bg-primary/10 text-primary gap-1">
                        <Lock className="h-3 w-3" />
                        PRO
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {item.is_premium ? (
                    <div className="bg-base-200 rounded-lg p-4 text-center">
                      <p className="text-base-content/50 text-sm">
                        유료 구독 시 상세 내용을 확인할 수 있어요.
                      </p>
                      <Link
                        href="/subscription"
                        className="text-primary text-sm hover:underline mt-1 inline-block"
                      >
                        구독하기 →
                      </Link>
                    </div>
                  ) : (
                    <div className="prose prose-sm max-w-none text-base-content/70">
                      {item.content}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <p className="text-xs text-base-content/30 text-center mt-8">
          체크리스트는 입시 전문가 큐레이션 기반으로 매월 업데이트됩니다.
        </p>
      </main>
    </div>
  );
}
