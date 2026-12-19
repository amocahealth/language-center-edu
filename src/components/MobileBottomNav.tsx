import React from "react";
import {
  BookOpen,
  HeartHandshake,
  GraduationCap,
  Languages,
  Menu,
} from "lucide-react";
import { NavigationTab } from "./Sidebar";

interface MobileBottomNavProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenMobileDrawer: () => void;
}

export function MobileBottomNav({
  currentTab,
  onSelectTab,
  onOpenMobileDrawer,
}: MobileBottomNavProps) {
  const primaryTabs: { id: NavigationTab; label: string; icon: typeof BookOpen }[] = [
    { id: "toc", label: "Mục Lục", icon: BookOpen },
    { id: "foundation", label: "Nhập Môn", icon: HeartHandshake },
    { id: "coursebook", label: "Giáo Trình", icon: GraduationCap },
    { id: "dictionary", label: "Từ Điển", icon: Languages },
  ];

  const isMoreActive =
    currentTab === "reader" ||
    currentTab === "phrasebook" ||
    currentTab === "flashcards" ||
    currentTab === "bookmarks" ||
    currentTab === "admin";

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#181614]/95 backdrop-blur-md border-t border-[#A68966]/20 px-2 py-1.5 flex items-center justify-around select-none shadow-lg"
      aria-label="Điều hướng nhanh di động"
    >
      {primaryTabs.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg transition-all min-w-[56px] ${
              isActive
                ? "text-[#CBB292]"
                : "text-[#F5F2ED]/60 hover:text-[#F5F2ED]"
            }`}
          >
            <div className={`p-1 rounded-md ${isActive ? "bg-[#A68966]/20" : ""}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span
              className={`text-[10px] mt-0.5 tracking-tight ${
                isActive ? "font-bold text-[#CBB292]" : "font-normal"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}

      {/* "Thêm" (More) trigger to open full menu */}
      <button
        onClick={onOpenMobileDrawer}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg transition-all min-w-[56px] ${
          isMoreActive
            ? "text-[#CBB292]"
            : "text-[#F5F2ED]/60 hover:text-[#F5F2ED]"
        }`}
        title="Xem thêm các mục"
      >
        <div className={`p-1 rounded-md ${isMoreActive ? "bg-[#A68966]/20" : ""}`}>
          <Menu className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] mt-0.5 tracking-tight ${
            isMoreActive ? "font-bold text-[#CBB292]" : "font-normal"
          }`}
        >
          Thêm
        </span>
      </button>
    </nav>
  );
}
