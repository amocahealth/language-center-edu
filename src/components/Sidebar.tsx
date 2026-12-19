import React from "react";
import {
  BookOpen,
  BookText,
  Languages,
  MessageSquareQuote,
  RotateCcw,
  BookmarkCheck,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { UserStats } from "../types";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";
import { CURRICULUM_MODULES } from "../data/curriculum";
import {
  FOUNDATION_WORKER_LESSONS,
  TRAVELER_CULTURE_GUIDES,
} from "../data/foundationCultureData";

export type NavigationTab =
  | "toc"
  | "foundation"
  | "coursebook"
  | "reader"
  | "dictionary"
  | "phrasebook"
  | "flashcards"
  | "bookmarks"
  | "admin";

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  stats: UserStats;
  savedCount: number;
  onOpenProfile: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: NavigationTab;
  label: string;
  vietnameseLabel: string;
  countLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export function Sidebar({
  currentTab,
  onSelectTab,
  stats,
  savedCount,
  onOpenProfile,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const {
    isAdmin,
    userAccount,
    firebaseUser,
    allDictionaryEntries,
    publishedWorkerLessons,
    publishedTravelerLessons,
    publishedUpskillingLessons,
    signOutUser,
  } = useAuthAndCloud();

  const totalFoundationCount =
    FOUNDATION_WORKER_LESSONS.length +
    TRAVELER_CULTURE_GUIDES.length +
    publishedWorkerLessons.length +
    publishedTravelerLessons.length;

  const totalModuleCount =
    CURRICULUM_MODULES.length + publishedUpskillingLessons.length;

  const displayName =
    userAccount?.displayName ||
    firebaseUser?.displayName ||
    stats.traineeName ||
    "Học Viên";

  const displayProperty =
    userAccount?.hotelProperty || stats.hotelProperty || "L'Éclat Hospitality Academy";

  const navGroups: NavGroup[] = [
    {
      title: "Chương Trình Đào Tạo",
      items: [
        {
          id: "toc",
          label: "Mục Lục & 9 Chương",
          vietnameseLabel: "Tổng quan các chuyên đề",
          countLabel: "9 Chương",
          icon: BookOpen,
        },
        {
          id: "foundation",
          label: "Nhập Môn & Văn Hóa",
          vietnameseLabel: "Cho người mới & Du khách",
          countLabel: `${totalFoundationCount} Bài`,
          icon: HeartHandshake,
        },
        {
          id: "coursebook",
          label: "Giáo Trình Nâng Cao",
          vietnameseLabel: "Thực hành song ngữ Anh - Pháp",
          countLabel: `${totalModuleCount} Modules`,
          icon: GraduationCap,
        },
      ],
    },
    {
      title: "Tra Cứu & Luyện Tập",
      items: [
        {
          id: "reader",
          label: "Đọc Sách Song Ngữ",
          vietnameseLabel: "Bản đọc 2 trang kinh điển",
          countLabel: "EN • FR • VI",
          icon: BookText,
        },
        {
          id: "dictionary",
          label: "Từ Điển A–Z",
          vietnameseLabel: "Tra cứu danh mục thuật ngữ",
          countLabel: `${allDictionaryEntries.length} Từ`,
          icon: Languages,
        },
        {
          id: "phrasebook",
          label: "Sổ Tay Mẫu Câu",
          vietnameseLabel: "Giao tiếp 5 sao & Café-Gastronomie",
          countLabel: "5 Sao",
          icon: MessageSquareQuote,
        },
        {
          id: "flashcards",
          label: "Thẻ Lật Ghi Nhớ",
          vietnameseLabel: "Ôn tập phản xạ từ vựng",
          countLabel: "Flashcards",
          icon: RotateCcw,
        },
        {
          id: "bookmarks",
          label: "Mục Đã Đánh Dấu",
          vietnameseLabel: "Sổ tay cá nhân đồng bộ mây",
          icon: BookmarkCheck,
        },
      ],
    },
    ...(isAdmin
      ? [
          {
            title: "Quản Trị Học Viện",
            items: [
              {
                id: "admin" as NavigationTab,
                label: "Admin Console",
                vietnameseLabel: "Học liệu, Học viên & Phân tích",
                countLabel: "Admin",
                icon: ShieldCheck,
              },
            ],
          },
        ]
      : []),
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#181614] text-[#F5F2ED] border-r border-[#A68966]/20 select-none">
      {/* Brand & Title Header */}
      <div className="p-4 sm:p-5 border-b border-[#A68966]/20 flex items-center justify-between">
        {!isCollapsed ? (
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#A68966]/20 border border-[#A68966]/40 flex items-center justify-center text-[#CBB292] shrink-0 shadow-xs">
              <BookOpen className="w-5 h-5 text-[#CBB292]" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#A68966] truncate">
                L'Éclat Lexicon
              </div>
              <div className="font-serif italic font-bold text-base text-[#F5F2ED] tracking-wide truncate">
                Đại Từ Điển Du Lịch
              </div>
              <div className="text-[9px] text-[#F5F2ED]/50 uppercase tracking-widest font-mono">
                Trilingual Edition 2026
              </div>
            </div>
          </div>
        ) : (
          <div className="w-10 h-10 mx-auto rounded-xl bg-[#A68966]/20 border border-[#A68966]/40 flex items-center justify-center text-[#CBB292] shadow-xs">
            <BookOpen className="w-5 h-5 text-[#CBB292]" />
          </div>
        )}

        {/* Desktop Collapse Toggle */}
        <button
          onClick={onToggleCollapse}
          className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-[#F5F2ED]/60 hover:text-white hover:bg-white/10 transition"
          title={isCollapsed ? "Mở rộng menu" : "Thu gọn menu"}
        >
          {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>

        {/* Mobile close button */}
        <button
          onClick={onCloseMobile}
          className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg text-[#F5F2ED]/60 hover:text-white"
          aria-label="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Uniform Grouped Navigation List */}
      <div className="flex-1 py-3 px-3 space-y-4 overflow-y-auto">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1">
            {!isCollapsed && (
              <div className="px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-bold text-[#A68966]/70">
                {group.title}
              </div>
            )}

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                const countBadge =
                  item.id === "bookmarks"
                    ? savedCount > 0
                      ? `${savedCount}`
                      : undefined
                    : item.countLabel;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                      isActive
                        ? "bg-[#A68966] text-[#181614] font-semibold shadow-sm"
                        : "text-[#F5F2ED]/75 hover:bg-white/10 hover:text-white"
                    } ${isCollapsed ? "justify-center px-2" : ""}`}
                    title={item.label}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? "text-[#181614]" : "text-[#A68966]"
                      }`}
                    />

                    {!isCollapsed && (
                      <div className="min-w-0 flex-1 flex items-center justify-between gap-1.5">
                        <div className="truncate min-w-0">
                          <div className="text-xs font-medium tracking-tight truncate leading-tight">
                            {item.label}
                          </div>
                          <div
                            className={`text-[10px] truncate ${
                              isActive ? "text-[#181614]/75" : "text-[#F5F2ED]/45"
                            }`}
                          >
                            {item.vietnameseLabel}
                          </div>
                        </div>

                        {countBadge && (
                          <span
                            className={`text-[10px] font-mono tabular-nums shrink-0 ${
                              isActive
                                ? "text-[#181614] font-bold"
                                : "text-[#CBB292]/75"
                            }`}
                          >
                            {countBadge}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Minimal, Uniform Reader Profile Footer */}
      <div className="p-3 border-t border-[#A68966]/20 bg-black/20">
        {!isCollapsed ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-2 text-[10px] text-[#A68966] font-mono tabular-nums">
              <span>
                {isAdmin ? "Quản trị viên Học viện" : "Đã đồng bộ đám mây"}
              </span>
              <span>{allDictionaryEntries.length} từ</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={onOpenProfile}
                className="flex-1 min-w-0 flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition text-left"
                title="Xem hồ sơ học viên & đồng bộ đám mây"
              >
                {firebaseUser?.photoURL ? (
                  <img
                    src={firebaseUser.photoURL}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full border border-[#A68966]/40 object-cover shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#A68966]/20 border border-[#A68966]/40 flex items-center justify-center font-serif font-bold text-[#CBB292] text-xs shrink-0">
                    {displayName.charAt(0).toUpperCase() || "H"}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-serif font-semibold text-[#F5F2ED] truncate">
                    {displayName}
                  </div>
                  <div className="text-[10px] text-[#A68966] truncate font-light">
                    {displayProperty}
                  </div>
                </div>
              </button>

              <button
                onClick={() => signOutUser()}
                className="p-2 rounded-xl text-[#F5F2ED]/50 hover:text-rose-300 hover:bg-white/5 transition shrink-0"
                title="Đăng xuất tài khoản Google"
                aria-label="Đăng xuất"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={onOpenProfile}
              className="w-8 h-8 rounded-full bg-[#A68966]/20 border border-[#A68966]/40 flex items-center justify-center font-serif font-bold text-[#CBB292] text-xs hover:bg-[#A68966] hover:text-[#181614] transition overflow-hidden"
              title={`${displayName} - ${displayProperty}`}
            >
              {firebaseUser?.photoURL ? (
                <img
                  src={firebaseUser.photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                displayName.charAt(0).toUpperCase() || "H"
              )}
            </button>
            <button
              onClick={() => signOutUser()}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F5F2ED]/50 hover:text-rose-300 hover:bg-white/5 transition"
              title="Đăng xuất"
              aria-label="Đăng xuất"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden md:block transition-all duration-300 shrink-0 sticky top-0 h-screen z-30 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
