import React, { useState } from "react";
import { Megaphone, ArrowRight, X } from "lucide-react";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";
import { NavigationTab } from "./Sidebar";

interface GlobalAnnouncementBannerProps {
  onSelectTab: (tab: NavigationTab) => void;
}

const TAB_LABELS: Record<string, string> = {
  toc: "Mở Mục Lục",
  foundation: "Học Nhập Môn & Văn Hóa",
  coursebook: "Mở Giáo Trình",
  reader: "Đọc Sách Song Ngữ",
  dictionary: "Tra Từ Điển A–Z",
  phrasebook: "Xem Sổ Tay Mẫu Câu",
  flashcards: "Luyện Thẻ Lật",
  bookmarks: "Xem Sổ Tay Đã Lưu",
};

export function GlobalAnnouncementBanner({
  onSelectTab,
}: GlobalAnnouncementBannerProps) {
  const { activeAnnouncements } = useAuthAndCloud();
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const visible = activeAnnouncements.filter(
    (ann) => !dismissedIds.includes(ann.id)
  );

  if (visible.length === 0) return null;

  const latest = visible[0];

  const toneStyle =
    latest.tone === "urgent"
      ? "bg-[#2A1818] text-[#F5F2ED] border-b border-rose-500/30"
      : latest.tone === "curriculum"
      ? "bg-[#1F1D1A] text-[#F5F2ED] border-b border-[#A68966]/35"
      : "bg-[#E8E4DB] text-[#1A1A1A] border-b border-[#1A1A1A]/10";

  const toneLabel =
    latest.tone === "urgent"
      ? "Thông báo khẩn"
      : latest.tone === "curriculum"
      ? "Học liệu mới"
      : "Thông tin Học viện";

  return (
    <div className={`${toneStyle} px-4 sm:px-6 lg:px-8 py-2.5 text-xs`}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <Megaphone className="w-4 h-4 text-[#A68966] shrink-0 mt-0.5 sm:mt-0" />
          <div className="min-w-0 leading-relaxed">
            <span className="font-semibold text-[#A68966]">{toneLabel}</span>
            <span className="mx-1.5 opacity-40">·</span>
            <strong className="font-semibold">{latest.title}:</strong>{" "}
            <span className="opacity-85">{latest.message}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            onClick={() => onSelectTab(latest.targetTab as NavigationTab)}
            className="px-3 py-1 rounded-lg bg-[#A68966] hover:bg-[#8e7454] text-[#181614] font-semibold transition flex items-center gap-1 whitespace-nowrap"
          >
            <span>{TAB_LABELS[latest.targetTab] || "Xem ngay"}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
          <button
            onClick={() =>
              setDismissedIds((prev) => [...prev, latest.id])
            }
            className="p-1 rounded-lg opacity-60 hover:opacity-100 transition"
            aria-label="Ẩn thông báo này"
            title="Ẩn thông báo trong phiên này"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
