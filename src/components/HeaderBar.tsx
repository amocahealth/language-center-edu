import React from "react";
import {
  Menu,
  PanelLeftOpen,
  Bookmark,
  BookOpen,
  HeartHandshake,
  GraduationCap,
  BookText,
  Languages,
  MessageSquareQuote,
  RotateCcw,
  BookmarkCheck,
  ShieldCheck,
} from "lucide-react";
import { NavigationTab } from "./Sidebar";
import { UserStats } from "../types";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";
import { CURRICULUM_MODULES } from "../data/curriculum";

interface HeaderBarProps {
  currentTab: NavigationTab;
  stats: UserStats;
  savedCount: number;
  onOpenProfile: () => void;
  onOpenMobileSidebar: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onSelectTab: (tab: NavigationTab) => void;
}

const QUICK_NAV_TABS: NavigationTab[] = [
  "toc",
  "foundation",
  "coursebook",
  "reader",
  "dictionary",
  "phrasebook",
  "flashcards",
  "bookmarks",
];

export function HeaderBar({
  currentTab,
  stats,
  savedCount,
  onOpenProfile,
  onOpenMobileSidebar,
  isCollapsed,
  onToggleCollapse,
  onSelectTab,
}: HeaderBarProps) {
  const {
    isAdmin,
    userAccount,
    firebaseUser,
    allDictionaryEntries,
    publishedUpskillingLessons,
  } = useAuthAndCloud();

  const totalModules = CURRICULUM_MODULES.length + publishedUpskillingLessons.length;

  const tabMetadata: Record<
    NavigationTab,
    { shortTitle: string; fullTitle: string; subtitle: string; icon: typeof BookOpen }
  > = {
    toc: {
      shortTitle: "Mục Lục",
      fullTitle: "Mục Lục & 9 Chương",
      subtitle: "Tổng quan các chuyên đề nghiệp vụ & ẩm thực",
      icon: BookOpen,
    },
    foundation: {
      shortTitle: "Nhập Môn",
      fullTitle: "Nhập Môn & Văn Hóa",
      subtitle: "Dành cho người mới vào nghề & du khách tôn trọng văn hóa",
      icon: HeartHandshake,
    },
    coursebook: {
      shortTitle: "Giáo Trình",
      fullTitle: "Giáo Trình Nâng Cao",
      subtitle: `${totalModules} Modules thực hành nghiệp vụ song ngữ Anh - Pháp`,
      icon: GraduationCap,
    },
    reader: {
      shortTitle: "Đọc Sách",
      fullTitle: "Đọc Sách Nghiệp Vụ",
      subtitle: "Bản đọc song ngữ & tam ngữ phong cách 2 trang",
      icon: BookText,
    },
    dictionary: {
      shortTitle: "Từ Điển",
      fullTitle: "Từ Điển A–Z",
      subtitle: `${allDictionaryEntries.length} Thuật ngữ du lịch, gastronomy, café & khách sạn`,
      icon: Languages,
    },
    phrasebook: {
      shortTitle: "Mẫu Câu",
      fullTitle: "Sổ Tay Mẫu Câu Vàng",
      subtitle: "Giao tiếp chuẩn 5 sao Forbes, Fine Dining & Specialty Café",
      icon: MessageSquareQuote,
    },
    flashcards: {
      shortTitle: "Thẻ Lật",
      fullTitle: "Thẻ Lật Ghi Nhớ",
      subtitle: "Ôn tập phản xạ từ vựng tương tác",
      icon: RotateCcw,
    },
    bookmarks: {
      shortTitle: "Đã Lưu",
      fullTitle: "Mục Đã Đánh Dấu",
      subtitle: "Sổ tay thuật ngữ cá nhân đồng bộ đám mây & in ấn",
      icon: BookmarkCheck,
    },
    admin: {
      shortTitle: "Quản Trị",
      fullTitle: "Trung Tâm Quản Trị Học Viện",
      subtitle: "Quản lý học liệu đám mây, tiến độ học viên & quyền truy cập",
      icon: ShieldCheck,
    },
  };

  const current = tabMetadata[currentTab] || tabMetadata.toc;
  const CurrentIcon = current.icon;

  const displayName =
    userAccount?.displayName ||
    firebaseUser?.displayName ||
    stats.traineeName ||
    "Học Viên";

  const initials =
    displayName
      .split(" ")
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "HV";

  return (
    <header className="sticky top-0 z-20 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 px-4 sm:px-6 lg:px-8 py-2.5 transition-all">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Left Side: Mobile Menu Button & Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onOpenMobileSidebar}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-[#181614] text-[#F5F2ED] shrink-0 shadow-xs"
            aria-label="Mở danh mục điều hướng"
          >
            <Menu className="w-5 h-5" />
          </button>

          {isCollapsed && (
            <button
              onClick={onToggleCollapse}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg bg-[#E8E4DB] text-[#1A1A1A] hover:bg-[#A68966] hover:text-[#181614] transition-colors shrink-0"
              title="Mở rộng menu bên trái"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-[#A68966]">
              <span>L'Éclat</span>
              <span className="text-[#1A1A1A]/30">/</span>
              <span className="truncate">{current.shortTitle}</span>
            </div>
            <div className="flex items-center gap-2">
              <CurrentIcon className="w-4 h-4 text-[#A68966] shrink-0 hidden sm:block" />
              <h1 className="text-sm sm:text-base font-serif italic font-bold text-[#1A1A1A] tracking-tight truncate leading-tight">
                {current.fullTitle}
              </h1>
            </div>
          </div>
        </div>

        {/* Center: Desktop Uniform Quick Navigation Strip */}
        <nav className="hidden xl:flex items-center gap-1 bg-[#E8E4DB]/80 p-1 rounded-xl border border-[#1A1A1A]/8">
          {QUICK_NAV_TABS.map((tab) => {
            const item = tabMetadata[tab];
            const isActive = currentTab === tab;
            const count = tab === "bookmarks" && savedCount > 0 ? savedCount : null;

            return (
              <button
                key={tab}
                onClick={() => onSelectTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-[#181614] text-[#F5F2ED] font-semibold shadow-xs"
                    : "text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-black/5"
                }`}
              >
                <span>{item.shortTitle}</span>
                {count !== null && (
                  <span
                    className={`text-[10px] font-mono tabular-nums ${
                      isActive ? "text-[#CBB292] font-bold" : "text-[#1A1A1A]/70"
                    }`}
                  >
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side: Exclusive Admin Console Shortcut (amocahealth@gmail.com only), Saved Items & Profile */}
        <div className="flex items-center gap-2 shrink-0">
          {isAdmin && (
            <button
              onClick={() => onSelectTab("admin")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all text-xs whitespace-nowrap shrink-0 ${
                currentTab === "admin"
                  ? "bg-[#181614] text-[#CBB292] border-[#181614] font-semibold"
                  : "bg-[#E8E4DB] hover:bg-[#dfd9ce] border-[#1A1A1A]/12 text-[#181614] font-medium"
              }`}
              title="Trung Tâm Quản Trị Học Viện (Admin Console)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#A68966]" />
              <span className="hidden sm:inline">Quản Trị</span>
            </button>
          )}

          <button
            onClick={() => onSelectTab("bookmarks")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all text-xs whitespace-nowrap shrink-0 ${
              currentTab === "bookmarks"
                ? "bg-[#A68966] text-[#181614] border-[#A68966] font-semibold"
                : "bg-[#E8E4DB] hover:bg-[#dfd9ce] border-[#1A1A1A]/10 text-[#1A1A1A]"
            }`}
            title="Xem các mục đã lưu"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="font-mono tabular-nums font-bold text-xs">{savedCount}</span>
            <span className="hidden sm:inline text-[11px] text-[#1A1A1A]/70">đã lưu</span>
          </button>

          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 pl-2.5 pr-1.5 py-1 rounded-full bg-[#E8E4DB] hover:bg-[#dfd9ce] border border-[#1A1A1A]/10 transition-all text-left group shrink-0"
            title="Hồ sơ học viên & đồng bộ đám mây"
          >
            <span className="text-xs font-serif italic text-[#1A1A1A] font-semibold hidden md:inline truncate max-w-[110px]">
              {displayName}
            </span>
            {firebaseUser?.photoURL ? (
              <img
                src={firebaseUser.photoURL}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-[#1A1A1A]/15 shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[#181614] text-[#F5F2ED] flex items-center justify-center text-[10px] font-serif font-bold group-hover:bg-[#A68966] group-hover:text-[#181614] transition-colors shrink-0">
                {initials}
              </div>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
