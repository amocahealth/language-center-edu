import React, { useState, useEffect } from "react";
import { Sidebar, NavigationTab } from "./components/Sidebar";
import { HeaderBar } from "./components/HeaderBar";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { BookTableOfContents } from "./components/BookTableOfContents";
import { TextbookCourseView } from "./components/TextbookCourseView";
import { BookReaderView } from "./components/BookReaderView";
import { DictionaryView } from "./components/DictionaryView";
import { PhrasebookView } from "./components/PhrasebookView";
import { FlashcardsView } from "./components/FlashcardsView";
import { BookmarksView } from "./components/BookmarksView";
import { FoundationCultureView } from "./components/FoundationCultureView";
import { TraineeProfileModal } from "./components/TraineeProfileModal";
import { AuthGateView } from "./components/AuthGateView";
import { GlobalAnnouncementBanner } from "./components/GlobalAnnouncementBanner";
import { AdminConsoleView } from "./components/AdminConsoleView";
import { UserStats, TourismCategory } from "./types";
import { loadUserStats } from "./utils/storageUtils";
import { useAuthAndCloud } from "./contexts/AuthAndCloudContext";
import { CURRICULUM_MODULES } from "./data/curriculum";

export default function App() {
  const {
    authReady,
    profileLoading,
    firebaseUser,
    userAccount,
    isAdmin,
    isSuspended,
    isEmailUnverified,
    allDictionaryEntries,
    publishedUpskillingLessons,
    bookmarks,
    toggleBookmark,
    clearAllBookmarks,
  } = useAuthAndCloud();

  const [currentTab, setCurrentTab] = useState<NavigationTab>("toc");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("leclat_sidebar_collapsed") === "true";
    } catch {
      return false;
    }
  });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Book reader context states
  const [readerCategory, setReaderCategory] = useState<TourismCategory>("All");
  const [readerEntryId, setReaderEntryId] = useState<string | undefined>(undefined);

  // User Stats synced with cloud UserAccount
  const [stats, setStats] = useState<UserStats>(loadUserStats);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    if (userAccount) {
      setStats((prev) => ({
        ...prev,
        traineeName: userAccount.displayName || prev.traineeName,
        hotelProperty: userAccount.hotelProperty || prev.hotelProperty,
      }));
    }
  }, [userAccount]);

  // Prevent non-admin users from staying on "admin" tab
  useEffect(() => {
    if (currentTab === "admin" && !isAdmin) {
      setCurrentTab("toc");
    }
  }, [currentTab, isAdmin]);

  // Sync collapsed state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("leclat_sidebar_collapsed", String(isSidebarCollapsed));
    } catch {
      // ignore
    }
  }, [isSidebarCollapsed]);

  // Require Google sign-in & active verified account before accessing any app content
  if (
    !authReady ||
    profileLoading ||
    !firebaseUser ||
    isSuspended ||
    isEmailUnverified
  ) {
    return <AuthGateView />;
  }

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const handleToggleFavorite = (id: string) => {
    void toggleBookmark(id);
  };

  const handleClearAllBookmarks = () => {
    void clearAllBookmarks();
  };

  const handleOpenChapter = (category: TourismCategory) => {
    setReaderCategory(category);
    setReaderEntryId(undefined);
    setCurrentTab("reader");
  };

  const handleOpenInReader = (id: string) => {
    const entry = allDictionaryEntries.find((e) => e.id === id);
    if (entry) {
      setReaderCategory(entry.category);
    }
    setReaderEntryId(id);
    setCurrentTab("reader");
  };

  const totalModulesCount =
    CURRICULUM_MODULES.length + publishedUpskillingLessons.length;

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A] font-sans flex flex-row selection:bg-[#A68966] selection:text-[#F5F2ED]">
      {/* Editorial Book Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        stats={stats}
        savedCount={bookmarks.length}
        onOpenProfile={() => setIsProfileOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Slim Top Header with Navigation Breadcrumb & Profile */}
        <HeaderBar
          currentTab={currentTab}
          stats={stats}
          savedCount={bookmarks.length}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
          onSelectTab={setCurrentTab}
        />

        {/* Academy-Wide Global Announcement Banner (Broadcast by Admin) */}
        <GlobalAnnouncementBanner onSelectTab={setCurrentTab} />

        {/* Main Content View Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-8">
          {(currentTab === "toc" || (currentTab === "admin" && !isAdmin)) && (
            <BookTableOfContents
              onOpenChapter={handleOpenChapter}
              onOpenReader={() => {
                setReaderCategory("All");
                setReaderEntryId(undefined);
                setCurrentTab("reader");
              }}
              onOpenFoundation={() => setCurrentTab("foundation")}
              onOpenDictionary={() => setCurrentTab("dictionary")}
              onOpenPhrasebook={() => setCurrentTab("phrasebook")}
              onOpenCoursebook={() => setCurrentTab("coursebook")}
              onOpenFlashcards={() => setCurrentTab("flashcards")}
              onOpenBookmarks={() => setCurrentTab("bookmarks")}
              savedCount={bookmarks.length}
            />
          )}

          {currentTab === "foundation" && (
            <FoundationCultureView
              onGoToCoursebook={() => setCurrentTab("coursebook")}
              onGoToPhrasebook={() => setCurrentTab("phrasebook")}
            />
          )}

          {currentTab === "coursebook" && (
            <TextbookCourseView onGoToLexicon={() => setCurrentTab("dictionary")} />
          )}

          {currentTab === "reader" && (
            <BookReaderView
              initialCategory={readerCategory}
              initialEntryId={readerEntryId}
              savedFavorites={bookmarks}
              onToggleFavorite={handleToggleFavorite}
              onGoToDictionary={() => setCurrentTab("dictionary")}
            />
          )}

          {currentTab === "dictionary" && (
            <DictionaryView
              onOpenInReader={handleOpenInReader}
              savedFavorites={bookmarks}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {currentTab === "phrasebook" && <PhrasebookView />}

          {currentTab === "flashcards" && (
            <FlashcardsView
              savedFavorites={bookmarks}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {currentTab === "bookmarks" && (
            <BookmarksView
              savedFavorites={bookmarks}
              onToggleFavorite={handleToggleFavorite}
              onOpenInReader={handleOpenInReader}
              onClearAll={handleClearAllBookmarks}
            />
          )}

          {currentTab === "admin" && isAdmin && <AdminConsoleView />}
        </main>

        {/* Editorial Book Footer */}
        <footer className="bg-[#181614] text-[#F5F2ED] border-t border-[#A68966]/20 py-5 text-[10px] mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A68966]">
                L'ÉCLAT LEXICON
              </span>
              <span className="text-white/20">|</span>
              <span className="font-serif italic text-sm text-[#F5F2ED]/90 tracking-wide">
                Đại Từ Điển & Giáo Trình Nâng Cao Nghiệp Vụ Du Lịch - Khách Sạn - Ẩm Thực (EN • FR • VI)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[10px] uppercase tracking-[0.25em] text-[#F5F2ED]/60 font-medium tabular-nums">
              <span>
                Edition:{" "}
                <strong className="text-[#A68966] font-semibold">
                  {allDictionaryEntries.length} Entries & {totalModulesCount} Modules
                </strong>
              </span>
              <span className="text-white/20">·</span>
              <span>
                Teaching: <strong className="text-[#F5F2ED] font-semibold">English & Français</strong>
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Reader Profile Modal */}
      <TraineeProfileModal
        stats={stats}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onUpdate={setStats}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenMobileDrawer={() => setIsMobileSidebarOpen(true)}
      />
    </div>
  );
}
