"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { upsertChildProfile } from "@/services/admissions/actions";
import type { SchoolType, Grade, Region, Goal } from "@/types/admissions";
import {
  SCHOOL_TYPE_LABELS,
  GRADE_LABELS,
  REGION_LABELS,
  GOAL_LABELS,
} from "@/types/admissions";
import { GraduationCap, MapPin, Target, ChevronRight } from "lucide-react";

type Step = "school_type" | "grade" | "region" | "goal";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("school_type");
  const [schoolType, setSchoolType] = useState<SchoolType | null>(null);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps: Step[] = ["school_type", "grade", "region", "goal"];
  const currentStepIndex = steps.indexOf(step);

  async function handleSubmit() {
    if (!schoolType || !grade || !region) return;
    setIsSubmitting(true);

    const result = await upsertChildProfile({
      school_type: schoolType,
      grade,
      region,
      goal,
    });

    if (result.success) {
      router.push("/dashboard");
    }
    setIsSubmitting(false);
  }

  function nextStep() {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    } else {
      handleSubmit();
    }
  }

  function prevStep() {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  }

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* 진행 표시 */}
        <div className="flex gap-2 mb-8">
          {steps.map((s, i) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= currentStepIndex ? "bg-primary" : "bg-base-300"
              }`}
            />
          ))}
        </div>

        <Card className="border border-neutral">
          {/* Step 1: 학교급 */}
          {step === "school_type" && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">자녀의 학교급</CardTitle>
                </div>
                <CardDescription>
                  현재 자녀가 다니는 학교급을 선택해주세요.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(Object.keys(SCHOOL_TYPE_LABELS) as SchoolType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSchoolType(type);
                      setGrade(null); // 학교급 변경 시 학년 초기화
                      nextStep();
                    }}
                    className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between ${
                      schoolType === type
                        ? "border-primary bg-primary/10"
                        : "border-neutral hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-medium">
                      {SCHOOL_TYPE_LABELS[type]}
                    </span>
                    <ChevronRight className="h-5 w-5 text-base-content/40" />
                  </button>
                ))}
              </CardContent>
            </>
          )}

          {/* Step 2: 학년 */}
          {step === "grade" && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">학년 선택</CardTitle>
                </div>
                <CardDescription>
                  {schoolType && SCHOOL_TYPE_LABELS[schoolType]} 몇 학년인가요?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {([1, 2, 3] as Grade[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setGrade(g);
                      nextStep();
                    }}
                    className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between ${
                      grade === g
                        ? "border-primary bg-primary/10"
                        : "border-neutral hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-medium">
                      {GRADE_LABELS[g]}
                    </span>
                    <ChevronRight className="h-5 w-5 text-base-content/40" />
                  </button>
                ))}
                <Button
                  variant="ghost"
                  onClick={prevStep}
                  className="w-full mt-2"
                >
                  이전으로
                </Button>
              </CardContent>
            </>
          )}

          {/* Step 3: 지역 */}
          {step === "region" && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">지역 선택</CardTitle>
                </div>
                <CardDescription>
                  거주하시는 지역을 선택해주세요.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(Object.keys(REGION_LABELS) as Region[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRegion(r);
                      nextStep();
                    }}
                    className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between ${
                      region === r
                        ? "border-primary bg-primary/10"
                        : "border-neutral hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-medium">
                      {REGION_LABELS[r]}
                    </span>
                    <ChevronRight className="h-5 w-5 text-base-content/40" />
                  </button>
                ))}
                <Button
                  variant="ghost"
                  onClick={prevStep}
                  className="w-full mt-2"
                >
                  이전으로
                </Button>
              </CardContent>
            </>
          )}

          {/* Step 4: 목표 (선택) */}
          {step === "goal" && (
            <>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">목표 선택</CardTitle>
                </div>
                <CardDescription>
                  목표가 있다면 선택해주세요. 건너뛸 수도 있어요.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(Object.keys(GOAL_LABELS) as Goal[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setGoal(g);
                    }}
                    className={`w-full p-4 rounded-lg border text-left transition-all ${
                      goal === g
                        ? "border-primary bg-primary/10"
                        : "border-neutral hover:border-primary/50"
                    }`}
                  >
                    <span className="text-lg font-medium">
                      {GOAL_LABELS[g]}
                    </span>
                  </button>
                ))}
                <div className="flex gap-3 mt-4">
                  <Button
                    variant="ghost"
                    onClick={prevStep}
                    className="flex-1"
                  >
                    이전으로
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 bg-primary text-primary-content"
                  >
                    {isSubmitting ? "저장 중..." : goal ? "완료" : "건너뛰기"}
                  </Button>
                </div>
              </CardContent>
            </>
          )}
        </Card>

        <p className="text-center text-sm text-base-content/40 mt-6">
          입력하신 정보는 맞춤 일정 제공에만 사용됩니다.
        </p>
      </div>
    </div>
  );
}
