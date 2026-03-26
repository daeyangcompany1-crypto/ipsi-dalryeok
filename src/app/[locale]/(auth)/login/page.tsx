"use client";

import { useState } from "react";
import { Link } from "@/i18n/routing";
import {
  loginWithGoogle,
  loginWithMagicLink,
} from "@/services/auth/actions";
import { CalendarDays, Loader2, Mail, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    await loginWithGoogle();
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setMessage(null);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("올바른 이메일 주소를 입력해주세요.");
      return;
    }

    setIsEmailSending(true);
    const res = await loginWithMagicLink(email);

    if (res?.error) {
      setEmailError(res.error);
    } else {
      setMessage("이메일을 확인해주세요! 로그인 링크를 보냈어요.");
      setEmail("");
    }
    setIsEmailSending(false);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 헤더 */}
      <header className="border-b border-[#f2f3f5]">
        <div className="max-w-lg mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#f7f8fa] transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-[#333d4b]" />
          </Link>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#3182f6]" />
            <span className="font-bold text-[#333d4b]">입시달력</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* 본문 */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        <div className="w-full max-w-sm">
          {/* 타이틀 */}
          <div className="text-center mb-10">
            <h1 className="text-2xl font-extrabold text-[#191f28] mb-2">
              로그인
            </h1>
            <p className="text-[#8b95a1]">
              입시달력을 시작해볼까요?
            </p>
          </div>

          {/* Google 로그인 */}
          <button
            onClick={handleGoogleLogin}
            disabled={isGoogleLoading}
            className="w-full h-13 flex items-center justify-center gap-3 rounded-2xl border-2 border-[#e5e8eb] hover:border-[#c9cdd2] hover:bg-[#f7f8fa] transition-all font-semibold text-[#333d4b] disabled:opacity-50 py-3.5"
          >
            {isGoogleLoading ? (
              <Loader2 className="h-5 w-5 animate-spin text-[#8b95a1]" />
            ) : (
              <>
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google로 계속하기
              </>
            )}
          </button>

          {/* 구분선 */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-[#e5e8eb]" />
            <span className="text-xs text-[#8b95a1] font-medium">
              또는 이메일로
            </span>
            <div className="flex-1 h-px bg-[#e5e8eb]" />
          </div>

          {/* 이메일 Magic Link */}
          <form onSubmit={handleMagicLink} className="space-y-3">
            <div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#8b95a1]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError(null);
                  }}
                  placeholder="이메일 주소"
                  className={`w-full h-13 pl-12 pr-4 rounded-2xl border-2 text-[#191f28] placeholder:text-[#b0b8c1] focus:outline-none transition-colors py-3.5 ${
                    emailError
                      ? "border-[#f04452] focus:border-[#f04452]"
                      : "border-[#e5e8eb] focus:border-[#3182f6]"
                  }`}
                />
              </div>
              {emailError && (
                <p className="text-xs text-[#f04452] mt-1.5 pl-1">
                  {emailError}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isEmailSending}
              className="w-full h-13 rounded-2xl bg-[#3182f6] text-white font-semibold hover:bg-[#1b6ff5] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 py-3.5"
            >
              {isEmailSending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  전송 중...
                </>
              ) : (
                "로그인 링크 받기"
              )}
            </button>
          </form>

          {/* 성공 메시지 */}
          {message && (
            <div className="mt-5 p-4 rounded-2xl bg-[#e6f9ef] text-center">
              <p className="text-sm font-medium text-[#00875a]">{message}</p>
            </div>
          )}

          {/* 약관 동의 */}
          <p className="text-xs text-[#b0b8c1] text-center mt-8 leading-relaxed">
            로그인 시{" "}
            <Link
              href="/terms"
              className="underline hover:text-[#8b95a1] transition-colors"
            >
              이용약관
            </Link>{" "}
            및{" "}
            <Link
              href="/privacy"
              className="underline hover:text-[#8b95a1] transition-colors"
            >
              개인정보처리방침
            </Link>
            에 동의하는 것으로 간주됩니다.
          </p>
        </div>
      </main>
    </div>
  );
}
