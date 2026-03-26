"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertChildProfile } from "@/services/admissions/actions";
import type { SchoolType, Grade, Region, Goal } from "@/types/admissions";
import {
  SCHOOL_TYPE_LABELS,
  REGION_LABELS,
  GOAL_LABELS,
} from "@/types/admissions";
import {
  ChevronLeft,
  ArrowRight,
  CalendarDays,
  Loader2,
} from "lucide-react";

type Step = 1 | 2 | 3 | 4;

const SCHOOL_TYPE_META: Record<
  SchoolType,
  { icon: string; sub: string }
> = {
  middle: { icon: "🏫", sub: "중학교 1~3학년" },
  high: { icon: "🎓", sub: "고등학교 1~3학년" },
};

const REGION_META: Record<Region, { icon: string }> = {
  seoul: { icon: "🏙️" },
  gyeonggi: { icon: "🌳" },
  busan: { icon: "🌊" },
  other: { icon: "📍" },
};

const GOAL_META: Record<Goal, { icon: string; sub: string }> = {
  general_high: { icon: "📚", sub: "일반 고등학교 진학" },
  special_high: { icon: "⭐", sub: "외고·국제고·자사고 등" },
  sky: { icon: "🏛️", sub: "서울대·고려대·연세대" },
  medical: { icon: "🩺", sub: "의학계열 진학" },
};

export function OnboardingClient() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [schoolType, setSchoolType] = useState<SchoolType | null>(null);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(selectedGoal: Goal | null = goal) {
    if (!schoolType || !grade || !region) return;
    setIsSubmitting(true);

    const result = await upsertChildProfile({
      school_type: schoolType,
      grade,
      region,
      goal: selectedGoal,
    });

    if (result.success) {
      router.push("/home");
    }
    setIsSubmitting(false);
  }

  function goBack() {
    if (step > 1) setStep((step - 1) as Step);
  }

  const gradeLabel = schoolType === "middle" ? "중" : "고";

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#f2f3f5]">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <div className="w-10">
            {step > 1 && (
              <button
                onClick={goBack}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#f7f8fa] transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-[#333d4b]" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#3182f6]" />
            <span className="font-bold text-[#333d4b]">입시달력</span>
          </div>
          <div className="w-10 text-right text-sm text-[#8b95a1] font-medium">
            {step}/4
          </div>
        </div>
      </header>

      {/* 진행 바 */}
      <div className="max-w-lg mx-auto w-full px-6 pt-2">
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                s <= step ? "bg-[#3182f6]" : "bg-[#e5e8eb]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 컨텐츠 */}
      <main className="flex-1 max-w-lg mx-auto w-full px-6 pt-10 pb-8">
        {/* Step 1: 학교급 */}
        {step === 1 && (
          <div>
            <h1 className="text-2xl font-extrabold text-[#191f28] mb-2">
              자녀의 학교급을 알려주세요
            </h1>
            <p className="text-[#8b95a1] mb-8">
              학교급에 따라 맞춤 입시 일정을 보여드려요
            </p>
            <div className="space-y-3">
              {(Object.keys(SCHOOL_TYPE_LABELS) as SchoolType[]).map(
                (type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSchoolType(type);
                      setGrade(null);
                      setStep(2);
                    }}
                    className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] ${
                      schoolType === type
                        ? "border-[#3182f6] bg-[#f8fbff]"
                        : "border-[#e5e8eb] hover:border-[#c9cdd2]"
                    }`}
                  >
                    <span className="text-3xl">
                      {SCHOOL_TYPE_META[type].icon}
                    </span>
                    <div className="flex-1">
                      <p className="text-lg font-bold text-[#333d4b]">
                        {SCHOOL_TYPE_LABELS[type]}
                      </p>
                      <p className="text-sm text-[#8b95a1] mt-0.5">
                        {SCHOOL_TYPE_META[type].sub}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[#d1d6db]" />
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* Step 2: 학년 */}
        {step === 2 && schoolType && (
          <div>
            <h1 className="text-2xl font-extrabold text-[#191f28] mb-2">
              몇 학년인가요?
            </h1>
            <p className="text-[#8b95a1] mb-8">
              {SCHOOL_TYPE_LABELS[schoolType]} 학년을 선택해주세요
            </p>
            <div className="grid grid-cols-3 gap-3">
              {([1, 2, 3] as Grade[]).map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    setGrade(g);
                    setStep(3);
                  }}
                  className={`flex flex-col items-center justify-center py-7 rounded-2xl border-2 transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] ${
                    grade === g
                      ? "border-[#3182f6] bg-[#f8fbff]"
                      : "border-[#e5e8eb] hover:border-[#c9cdd2]"
                  }`}
                >
                  <span className="text-3xl font-extrabold text-[#3182f6] mb-1">
                    {g}
                  </span>
                  <span className="text-sm font-medium text-[#4e5968]">
                    {gradeLabel}{g}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: 지역 */}
        {step === 3 && (
          <div>
            <h1 className="text-2xl font-extrabold text-[#191f28] mb-2">
              어느 지역에 사시나요?
            </h1>
            <p className="text-[#8b95a1] mb-8">
              지역에 따라 고입·교육청 일정이 달라요
            </p>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(REGION_LABELS) as Region[]).map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setRegion(r);
                    setStep(4);
                  }}
                  className={`flex flex-col items-center justify-center py-6 rounded-2xl border-2 transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] ${
                    region === r
                      ? "border-[#3182f6] bg-[#f8fbff]"
                      : "border-[#e5e8eb] hover:border-[#c9cdd2]"
                  }`}
                >
                  <span className="text-2xl mb-1.5">
                    {REGION_META[r].icon}
                  </span>
                  <span className="text-base font-bold text-[#333d4b]">
                    {REGION_LABELS[r]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: 목표 (선택) */}
        {step === 4 && (
          <div>
            <h1 className="text-2xl font-extrabold text-[#191f28] mb-2">
              목표가 있으신가요?
            </h1>
            <p className="text-[#8b95a1] mb-8">
              선택하면 관련 일정을 강조해드려요.
              <br />
              아직 정하지 않았다면 건너뛰어도 돼요.
            </p>
            <div className="space-y-3">
              {(Object.keys(GOAL_LABELS) as Goal[]).map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    setGoal(g);
                    handleSubmit(g);
                  }}
                  disabled={isSubmitting}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] ${
                    goal === g
                      ? "border-[#3182f6] bg-[#f8fbff]"
                      : "border-[#e5e8eb] hover:border-[#c9cdd2]"
                  }`}
                >
                  <span className="text-2xl">{GOAL_META[g].icon}</span>
                  <div className="flex-1">
                    <p className="text-base font-bold text-[#333d4b]">
                      {GOAL_LABELS[g]}
                    </p>
                    <p className="text-sm text-[#8b95a1] mt-0.5">
                      {GOAL_META[g].sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* 건너뛰기 + 완료 */}
            <div className="mt-6 space-y-3">
              <button
                onClick={() => handleSubmit(null)}
                disabled={isSubmitting}
                className="w-full h-14 rounded-2xl bg-[#3182f6] text-white text-base font-semibold hover:bg-[#1b6ff5] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    저장 중...
                  </>
                ) : goal ? (
                  "완료"
                ) : (
                  "건너뛰기"
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* 하단 안내 */}
      <div className="max-w-lg mx-auto w-full px-6 pb-8">
        <p className="text-center text-xs text-[#b0b8c1]">
          입력하신 정보는 맞춤 일정 제공에만 사용되며, 언제든 변경할 수
          있어요.
        </p>
      </div>
    </div>
  );
}
