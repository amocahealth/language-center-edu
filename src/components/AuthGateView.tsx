import React, { useState } from "react";
import { BookOpen, AlertCircle, LogOut, ShieldAlert } from "lucide-react";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";
import { TOURISM_DICTIONARY } from "../data/tourismDictionaryData";
import { CURRICULUM_MODULES } from "../data/curriculum";
import {
  FOUNDATION_WORKER_LESSONS,
  TRAVELER_CULTURE_GUIDES,
} from "../data/foundationCultureData";

export function AuthGateView() {
  const {
    authReady,
    profileLoading,
    firebaseUser,
    isSuspended,
    isEmailUnverified,
    authError,
    clearAuthError,
    signInWithGoogle,
    signOutUser,
  } = useAuthAndCloud();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGoogleContinue = async () => {
    clearAuthError();
    setIsSubmitting(true);
    try {
      await signInWithGoogle();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!authReady || profileLoading) {
    return (
      <div className="min-h-screen bg-[#181614] text-[#F5F2ED] flex flex-col items-center justify-center p-6">
        <div className="max-w-sm w-full text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#A68966]/15 border border-[#A68966]/40 flex items-center justify-center text-[#CBB292]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="font-serif italic text-xl text-[#F5F2ED]">
            L'Éclat Lexicon & Academy
          </div>
          <p className="text-xs text-[#F5F2ED]/60 tracking-wide">
            Đang xác thực phiên học tập và đồng bộ sổ tay cá nhân...
          </p>
        </div>
      </div>
    );
  }

  // Suspended or Unverified account gate
  if (firebaseUser && (isSuspended || isEmailUnverified)) {
    return (
      <div className="min-h-screen bg-[#181614] text-[#F5F2ED] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#221F1C] border border-[#A68966]/35 rounded-2xl p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-950/60 border border-rose-500/30 flex items-center justify-center text-rose-300 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-[#A68966] font-medium">
                {isSuspended ? "Trạng thái tài khoản" : "Xác minh email"}
              </div>
              <h1 className="text-xl font-serif font-bold text-[#F5F2ED]">
                {isSuspended
                  ? "Quyền truy cập tạm thời bị hạn chế"
                  : "Yêu cầu tài khoản Google đã xác minh email"}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#F5F2ED]/75 leading-relaxed">
            {isSuspended ? (
              <>
                Tài khoản <strong>{firebaseUser.email}</strong> hiện đang tạm
                ngưng truy cập theo chính sách quản trị của Học viện L'Éclat.
                Vui lòng liên hệ quản trị viên nếu bạn cần kích hoạt lại hồ sơ
                học viên.
              </>
            ) : (
              <>
                Tài khoản <strong>{firebaseUser.email}</strong> chưa xác minh
                địa chỉ email trên Google. Vui lòng đăng nhập bằng tài khoản
                Google đã xác minh để đồng bộ tiến độ học tập.
              </>
            )}
          </p>

          <div className="pt-3 border-t border-[#F5F2ED]/10 flex justify-end">
            <button
              onClick={signOutUser}
              className="px-5 py-2.5 rounded-xl bg-[#A68966] hover:bg-[#8e7454] text-[#181614] text-xs font-semibold transition flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất & Đổi tài khoản</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalFoundationLessons =
    FOUNDATION_WORKER_LESSONS.length + TRAVELER_CULTURE_GUIDES.length;

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A] flex flex-col lg:flex-row">
      {/* Left Editorial Monograph Column */}
      <div className="lg:w-7/12 bg-[#181614] text-[#F5F2ED] p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#A68966]/25">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#A68966]/15 border border-[#A68966]/40 flex items-center justify-center text-[#CBB292]">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-lg tracking-wide text-[#F5F2ED]">
              L'Éclat Lexicon
            </span>
          </div>
          <span className="text-xs text-[#CBB292]/80 font-serif italic">
            English · Français · Tiếng Việt
          </span>
        </div>

        <div className="my-12 lg:my-0 max-w-xl space-y-6">
          <p className="text-xs text-[#A68966] tracking-wide font-medium">
            Đại Từ Điển & Giáo Trình Nghiệp Vụ Du Lịch · Khách Sạn · Ẩm Thực 5 Sao
          </p>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#F5F2ED] leading-tight text-balance">
            Chuẩn mực ngôn phong hiếu khách quốc tế & tôn trọng văn hóa bản địa.
          </h1>

          <p className="text-sm sm:text-base text-[#F5F2ED]/75 leading-relaxed font-light">
            Nền tảng học tập và tra cứu tam ngữ dành cho nhân sự mới vào nghề,
            chuyên viên khách sạn – nhà hàng Fine Dining – Specialty Café và du
            khách văn minh. Toàn bộ sổ tay từ vựng đánh dấu, bài học hoàn thành
            và điểm trắc nghiệm được đồng bộ tự động theo tài khoản của bạn.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#F5F2ED]/12">
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#CBB292] tabular-nums">
                {TOURISM_DICTIONARY.length}+
              </div>
              <div className="text-xs text-[#F5F2ED]/65 mt-0.5">
                Thuật ngữ tam ngữ & IPA
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#CBB292] tabular-nums">
                {CURRICULUM_MODULES.length}
              </div>
              <div className="text-xs text-[#F5F2ED]/65 mt-0.5">
                Modules nghiệp vụ 5 sao
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#CBB292] tabular-nums">
                {totalFoundationLessons}
              </div>
              <div className="text-xs text-[#F5F2ED]/65 mt-0.5">
                Bài nhập môn & văn hóa
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-[#F5F2ED]/45 flex flex-wrap items-center gap-2">
          <span>Forbes Travel Guide & French Palace Service Standards</span>
          <span>·</span>
          <span>Gastronomy, Fine Dining & Specialty Café Edition</span>
        </div>
      </div>

      {/* Right Sign-Up / Sign-In Panel */}
      <div className="lg:w-5/12 flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-[#F5F2ED]">
        <div className="max-w-md w-full space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#8e7454]">
              Cổng Học Viên & Độc Giả
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] text-balance">
              Đăng ký hoặc đăng nhập để bắt đầu học tập
            </h2>
            <p className="text-sm text-[#1A1A1A]/70 leading-relaxed">
              Sử dụng tài khoản Google cá nhân hoặc doanh nghiệp của bạn để tạo
              hồ sơ học viên mới hoặc tiếp tục lộ trình đang theo học.
            </p>
          </div>

          {authError && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-3 text-xs text-rose-900">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{authError}</span>
            </div>
          )}

          <div className="bg-white border border-[#1A1A1A]/12 rounded-2xl p-6 sm:p-7 space-y-5">
            <button
              type="button"
              onClick={handleGoogleContinue}
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 rounded-xl bg-[#181614] hover:bg-[#2b2723] disabled:opacity-60 text-[#F5F2ED] text-sm font-semibold transition flex items-center justify-center gap-3 cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
                />
              </svg>
              <span>
                {isSubmitting
                  ? "Đang kết nối với Google..."
                  : "Tiếp tục với tài khoản Google"}
              </span>
            </button>

            <div className="pt-4 border-t border-[#1A1A1A]/8 space-y-2.5 text-xs text-[#1A1A1A]/70">
              <div className="font-semibold text-[#1A1A1A]">
                Quyền lợi tài khoản học viên đồng bộ đám mây:
              </div>
              <p className="leading-relaxed">
                1. Tự động khởi tạo hồ sơ học viên ngay lần đăng nhập đầu tiên
                (không cần mật khẩu riêng).
              </p>
              <p className="leading-relaxed">
                2. Lưu trữ sổ tay từ vựng đánh dấu, tiến độ hoàn thành bài học
                Nhập môn – Giáo trình và kết quả trắc nghiệm trên mọi thiết bị.
              </p>
              <p className="leading-relaxed">
                3. Nhận ngay các thuật ngữ Ẩm thực, Fine Dining, Specialty Café
                và bài học mới nhất do Học viện xuất bản.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
