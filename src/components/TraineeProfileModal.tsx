import React, { useEffect, useState, FormEvent } from "react";
import { Crown, LogOut, ShieldCheck, X } from "lucide-react";
import { UserStats } from "../types";
import { saveUserStats } from "../utils/storageUtils";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface TraineeProfileModalProps {
  stats: UserStats;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (updated: UserStats) => void;
}

export function TraineeProfileModal({
  stats,
  isOpen,
  onClose,
  onUpdate,
}: TraineeProfileModalProps) {
  const {
    firebaseUser,
    userAccount,
    learnerProgress,
    isAdmin,
    updateProfile,
    signOutUser,
  } = useAuthAndCloud();

  const [name, setName] = useState(
    userAccount?.displayName || stats.traineeName
  );
  const [property, setProperty] = useState(
    userAccount?.hotelProperty || stats.hotelProperty
  );
  const [department, setDepartment] = useState(
    userAccount?.department || "Food & Beverage"
  );
  const [role, setRole] = useState(userAccount?.roleTitle || stats.currentRole);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName(userAccount?.displayName || stats.traineeName);
      setProperty(userAccount?.hotelProperty || stats.hotelProperty);
      setDepartment(userAccount?.department || "Food & Beverage");
      setRole(userAccount?.roleTitle || stats.currentRole);
    }
  }, [isOpen, userAccount, stats]);

  if (!isOpen) return null;

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const nextName = name.trim() || stats.traineeName;
    const nextProperty = property.trim() || stats.hotelProperty;
    const nextDept = department.trim() || "Food & Beverage";
    const nextRole = role.trim() || stats.currentRole;

    try {
      await updateProfile({
        displayName: nextName,
        hotelProperty: nextProperty,
        department: nextDept,
        roleTitle: nextRole,
      });

      const updatedLocal: UserStats = {
        ...stats,
        traineeName: nextName,
        hotelProperty: nextProperty,
        currentRole: nextRole,
      };
      saveUserStats(updatedLocal);
      onUpdate(updatedLocal);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    onClose();
    await signOutUser();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-xs">
      <div className="bg-[#F5F2ED] border border-[#1A1A1A]/15 rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#A68966] text-[#A68966] flex items-center justify-center shrink-0">
              {isAdmin ? (
                <ShieldCheck className="w-4 h-4" />
              ) : (
                <Crown className="w-4 h-4" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">
                Hồ Sơ Tài Khoản & Đồng Bộ Đám Mây
              </h3>
              <div className="text-xs text-[#8e7454]">
                {firebaseUser?.email} ·{" "}
                {isAdmin ? "Quản trị viên (Admin)" : "Học viên"}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#E8E4DB] transition"
            aria-label="Đóng hồ sơ"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cloud Progress Summary Strip */}
        {learnerProgress && (
          <div className="grid grid-cols-3 gap-2.5 bg-white border border-[#1A1A1A]/10 rounded-xl p-3 text-center">
            <div>
              <div className="text-base font-serif font-bold text-[#1A1A1A] tabular-nums">
                {learnerProgress.bookmarks.length}
              </div>
              <div className="text-[11px] text-[#1A1A1A]/60">Từ đã lưu</div>
            </div>
            <div className="border-x border-[#1A1A1A]/8">
              <div className="text-base font-serif font-bold text-[#1A1A1A] tabular-nums">
                {learnerProgress.completedLessonsCount}
              </div>
              <div className="text-[11px] text-[#1A1A1A]/60">Bài hoàn thành</div>
            </div>
            <div>
              <div className="text-base font-serif font-bold text-[#8e7454] tabular-nums">
                {Math.max(
                  learnerProgress.foundationQuizBestScore,
                  learnerProgress.coursebookQuizBestScore
                )}
                %
              </div>
              <div className="text-[11px] text-[#1A1A1A]/60">Điểm Quiz cao nhất</div>
            </div>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
              Họ và tên hiển thị
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Nguyễn Minh Anh"
              className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3.5 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A68966]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
              Khách sạn / Nhà hàng / Đơn vị công tác
            </label>
            <input
              type="text"
              required
              maxLength={160}
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              placeholder="e.g. The Grand Metropole & Specialty Café"
              className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3.5 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A68966]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                Bộ phận / Lĩnh vực
              </label>
              <input
                type="text"
                required
                maxLength={80}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Fine Dining & Café"
                className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3.5 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A68966]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                Vị trí / Mục tiêu học tập
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Sommelier & Head Barista"
                className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3.5 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A68966]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="px-3.5 py-2 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-800 transition flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng xuất</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[#1A1A1A]/65 hover:text-[#1A1A1A] transition"
              >
                Đóng
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-[#181614] hover:bg-[#A68966] text-[#F5F2ED] hover:text-[#181614] text-xs font-semibold transition cursor-pointer"
              >
                {isSaving ? "Đang đồng bộ..." : "Lưu Hồ Sơ"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
