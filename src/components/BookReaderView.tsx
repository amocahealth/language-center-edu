import React, { useState, useEffect, useMemo } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  Columns,
  Square,
  Sparkles,
  SlidersHorizontal,
  Share2,
  Maximize2,
  RotateCcw,
} from "lucide-react";
import { TourismDictionaryEntry, TourismCategory } from "../types";
import { TOURISM_CATEGORIES } from "../data/tourismDictionaryData";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface BookReaderViewProps {
  initialCategory?: TourismCategory;
  initialEntryId?: string;
  savedFavorites: string[];
  onToggleFavorite: (id: string) => void;
  onGoToDictionary: () => void;
}

type ReaderTheme = "parchment" | "linen" | "midnight";

export function BookReaderView({
  initialCategory = "All",
  initialEntryId,
  savedFavorites,
  onToggleFavorite,
  onGoToDictionary,
}: BookReaderViewProps) {
  const { allDictionaryEntries } = useAuthAndCloud();
  const [selectedCategory, setSelectedCategory] = useState<TourismCategory>(initialCategory);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDualSpread, setIsDualSpread] = useState(true);
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>("parchment");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter entries based on active chapter
  const currentEntries = useMemo(() => {
    if (selectedCategory === "All") return allDictionaryEntries;
    return allDictionaryEntries.filter((e) => e.category === selectedCategory);
  }, [allDictionaryEntries, selectedCategory]);

  // Jump to initial entry if provided
  useEffect(() => {
    if (initialEntryId) {
      const idx = currentEntries.findIndex((e) => e.id === initialEntryId);
      if (idx !== -1) {
        setCurrentIndex(idx);
      }
    }
  }, [initialEntryId, currentEntries]);

  // Reset index if category changes and index is out of bounds
  useEffect(() => {
    if (currentIndex >= currentEntries.length) {
      setCurrentIndex(0);
    }
  }, [currentEntries, currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "b" || e.key === "B") {
        const entry = currentEntries[currentIndex];
        if (entry) onToggleFavorite(entry.id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, currentEntries, isDualSpread]);

  const handleNext = () => {
    const step = isDualSpread ? 2 : 1;
    setCurrentIndex((prev) => Math.min(prev + step, Math.max(0, currentEntries.length - 1)));
  };

  const handlePrev = () => {
    const step = isDualSpread ? 2 : 1;
    setCurrentIndex((prev) => Math.max(0, prev - step));
  };

  const handleCopySentence = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const leftEntry: TourismDictionaryEntry | undefined = currentEntries[currentIndex];
  const rightEntry: TourismDictionaryEntry | undefined = isDualSpread
    ? currentEntries[currentIndex + 1]
    : undefined;

  // Theme styling configurations
  const themeStyles = {
    parchment: {
      bg: "bg-[#FAF7F2]",
      bookWrapper: "bg-[#FDFBF7] border-[#D9D1C5]",
      textPrimary: "text-[#1F1D1A]",
      textMuted: "text-[#1F1D1A]/70",
      accent: "text-[#9E7D47]",
      border: "border-[#E5DDD0]",
      spineBg: "bg-[#EFE7DC]",
      quoteBg: "bg-[#F5EFE6]",
      tagBg: "bg-[#EFE8DC]",
    },
    linen: {
      bg: "bg-[#F3ECE2]",
      bookWrapper: "bg-[#F7F2EB] border-[#D5CABB]",
      textPrimary: "text-[#231F1C]",
      textMuted: "text-[#231F1C]/70",
      accent: "text-[#8E6A36]",
      border: "border-[#DED4C5]",
      spineBg: "bg-[#E6DCB]",
      quoteBg: "bg-[#EDE4D6]",
      tagBg: "bg-[#E6DCCF]",
    },
    midnight: {
      bg: "bg-[#181614]",
      bookWrapper: "bg-[#23201D] border-[#3D3731]",
      textPrimary: "text-[#F2ECE4]",
      textMuted: "text-[#F2ECE4]/70",
      accent: "text-[#D6B580]",
      border: "border-[#3A342E]",
      spineBg: "bg-[#1B1917]",
      quoteBg: "bg-[#2B2724]",
      tagBg: "bg-[#332E2A]",
    },
  }[readerTheme];

  // Render an individual book page folio
  const renderPage = (entry?: TourismDictionaryEntry, pageNumber?: number, isLeftPage: boolean = true) => {
    if (!entry) {
      return (
        <div className={`h-full min-h-[520px] p-8 sm:p-10 flex flex-col items-center justify-center text-center ${themeStyles.textMuted} opacity-40 font-serif italic`}>
          <span>~ Finis Voluminis ~</span>
          <span className="text-xs mt-2">Hết chương sách này</span>
        </div>
      );
    }

    const isFav = savedFavorites.includes(entry.id);

    return (
      <div className={`relative h-full min-h-[560px] p-6 sm:p-10 flex flex-col justify-between select-text`}>
        {/* Top Header of Page */}
        <div>
          <div className="flex items-center justify-between border-b border-[#A68966]/20 pb-3 mb-6 text-[10px] uppercase tracking-[0.25em] font-serif">
            <span className={themeStyles.accent}>
              {entry.category}
            </span>
            <span className={themeStyles.textMuted}>
              Folio § {pageNumber}
            </span>
          </div>

          {/* Headword Section */}
          <div className="space-y-2 mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className={`text-2xl sm:text-3xl font-serif font-bold tracking-tight ${themeStyles.textPrimary} leading-tight`}>
                  {entry.englishTerm}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className={`text-xs font-mono font-medium ${themeStyles.accent}`}>
                    {entry.phoneticIpa}
                  </span>
                  <span className={`text-[11px] italic font-serif ${themeStyles.textMuted}`}>
                    • [{entry.partOfSpeech}]
                  </span>
                  {entry.isEssentialFor5Star && (
                    <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#A68966]/20 text-[#9E7D47] font-bold">
                      <Sparkles className="w-2.5 h-2.5" />
                      Forbes 5-Star
                    </span>
                  )}
                </div>
              </div>

              {/* Bookmark Ribbon Button */}
              <button
                onClick={() => onToggleFavorite(entry.id)}
                className={`p-2 rounded-xl border transition-all shrink-0 ${
                  isFav
                    ? "bg-[#A68966] text-white border-[#A68966]"
                    : `${themeStyles.tagBg} ${themeStyles.textMuted} hover:${themeStyles.textPrimary} border-transparent`
                }`}
                title={isFav ? "Bỏ đánh dấu trang" : "Đánh dấu trang sách (Phím B)"}
              >
                {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>
            </div>

            {/* Vietnamese Main Translation */}
            <div className={`text-base sm:text-lg font-serif italic font-semibold ${themeStyles.accent} pt-1`}>
              {entry.vietnameseTerm}
            </div>

            {/* French Term (French as teaching language) */}
            {entry.frenchTerm && (
              <div className="flex flex-wrap items-baseline gap-2 pt-1.5 mt-1 border-t border-[#A68966]/15">
                <span className="text-[9px] uppercase font-mono font-bold text-[#A68966] bg-[#A68966]/15 px-2 py-0.5 rounded-md">
                  🇫🇷 Français de Luxe
                </span>
                <span className={`text-sm sm:text-base font-serif italic font-semibold ${themeStyles.textPrimary}`}>
                  {entry.frenchTerm}
                </span>
                {entry.frenchIpa && (
                  <span className="text-[11px] font-mono text-[#A68966]">
                    {entry.frenchIpa}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* In-depth Vocational Definition */}
          <div className="mb-6 space-y-2">
            <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#A68966]/80">
              Định nghĩa & Nghiệp vụ khách sạn:
            </div>
            <p className={`text-sm sm:text-[15px] leading-relaxed font-serif ${themeStyles.textPrimary}`}>
              {entry.vietnameseExplanation}
            </p>
          </div>

          {/* Trilingual Sample Usage Box */}
          <div className={`${themeStyles.quoteBg} border border-[#A68966]/25 rounded-xl p-4 sm:p-5 mb-5 space-y-2 relative group`}>
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#A68966] font-bold">
                Gold Standard Spoken Usage (EN • FR • VI)
              </span>
              <button
                onClick={() => handleCopySentence(entry.sampleSentenceEn, entry.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] flex items-center gap-1 text-[#A68966] hover:underline"
                title="Sao chép câu đối thoại"
              >
                {copiedId === entry.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedId === entry.id ? "Đã chép" : "Chép câu"}</span>
              </button>
            </div>

            <p className={`text-sm font-serif italic ${themeStyles.textPrimary} leading-relaxed`}>
              🇬🇧 "{entry.sampleSentenceEn}"
            </p>

            {entry.sampleSentenceFr && (
              <p className={`text-xs font-serif italic text-[#8e7454] leading-relaxed pt-1 border-t border-[#A68966]/10`}>
                🇫🇷 "{entry.sampleSentenceFr}"
              </p>
            )}

            <p className={`text-xs ${themeStyles.textMuted} font-serif leading-relaxed`}>
              🇻🇳 → {entry.sampleSentenceVi}
            </p>
          </div>

          {/* 5-Star Luxury Service Tip */}
          {entry.luxuryHospitalityTip && (
            <div className="text-xs space-y-1 mb-4">
              <div className="flex items-center gap-1.5 text-[#A68966] font-semibold text-[11px]">
                <span>✦</span>
                <span className="uppercase tracking-wider text-[10px]">Forbes Hospitality Standard Note:</span>
              </div>
              <p className={`${themeStyles.textMuted} italic pl-3 leading-relaxed`}>
                {entry.luxuryHospitalityTip}
              </p>
            </div>
          )}
        </div>

        {/* Bottom Page Folio & Related terms */}
        <div className="pt-4 border-t border-[#A68966]/15 mt-auto">
          {entry.relatedTerms && entry.relatedTerms.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-3">
              <span className={`text-[10px] uppercase tracking-wider ${themeStyles.textMuted} mr-1`}>
                Từ liên quan:
              </span>
              {entry.relatedTerms.map((term) => (
                <span
                  key={term}
                  className={`text-[10px] px-2 py-0.5 rounded-md ${themeStyles.tagBg} ${themeStyles.textPrimary} font-medium`}
                >
                  {term}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between text-[11px] font-serif text-[#A68966]/70">
            <span>{isLeftPage ? "L'Éclat Lexicon" : "Bilingual Edition 2026"}</span>
            <span>— {pageNumber} —</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`space-y-6 pb-16 ${themeStyles.bg} -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pt-4 transition-colors duration-200`}>
      {/* Book Reader Control Ribbon */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/80 dark:bg-black/20 backdrop-blur-md p-4 rounded-2xl border border-[#1A1A1A]/10 shadow-xs">
        {/* Chapter Selection Dropdown */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-serif font-bold text-[#1F1D1A]">
            <BookOpen className="w-4 h-4 text-[#A68966]" />
            <span>Chương:</span>
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value as TourismCategory);
              setCurrentIndex(0);
            }}
            className="bg-[#EFEBE4] border border-[#1A1A1A]/15 rounded-xl px-3 py-1.5 text-xs text-[#1F1D1A] font-medium focus:outline-none focus:border-[#A68966]"
          >
            <option value="All">Toàn bộ 9 Chương ({allDictionaryEntries.length} từ)</option>
            {TOURISM_CATEGORIES.map((cat) => {
              const count = allDictionaryEntries.filter((e) => e.category === cat).length;
              return (
                <option key={cat} value={cat}>
                  {cat} ({count} từ)
                </option>
              );
            })}
          </select>

          {/* Trilingual badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EFEBE4] text-[10px] uppercase tracking-wider font-mono font-bold text-[#8e7454] border border-[#1A1A1A]/10">
            <span>🇬🇧 EN</span>
            <span>•</span>
            <span>🇫🇷 FR</span>
            <span>•</span>
            <span>🇻🇳 VI</span>
          </div>

          {/* Jump to index input */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#1F1D1A]/70">
            <span>Mục:</span>
            <input
              type="number"
              min={1}
              max={currentEntries.length}
              value={currentIndex + 1}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val) && val >= 1 && val <= currentEntries.length) {
                  setCurrentIndex(val - 1);
                }
              }}
              className="w-14 bg-[#EFEBE4] border border-[#1A1A1A]/15 rounded-lg px-2 py-1 text-xs text-center font-mono"
            />
            <span className="text-[#1F1D1A]/40">/ {currentEntries.length}</span>
          </div>
        </div>

        {/* View Layout & Theme Controls */}
        <div className="flex items-center gap-2.5">
          {/* Dual vs Single Spread Toggle */}
          <div className="hidden md:flex items-center bg-[#EFEBE4] rounded-xl p-1 border border-[#1A1A1A]/10 text-xs">
            <button
              onClick={() => setIsDualSpread(true)}
              className={`p-1.5 rounded-lg transition ${
                isDualSpread ? "bg-white text-[#1F1D1A] shadow-xs" : "text-[#1F1D1A]/60"
              }`}
              title="Hai trang sách song song (Dual-Page Spread)"
            >
              <Columns className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsDualSpread(false)}
              className={`p-1.5 rounded-lg transition ${
                !isDualSpread ? "bg-white text-[#1F1D1A] shadow-xs" : "text-[#1F1D1A]/60"
              }`}
              title="Một trang sách đơn (Single Page)"
            >
              <Square className="w-4 h-4" />
            </button>
          </div>

          {/* Paper Theme Picker */}
          <div className="flex items-center bg-[#EFEBE4] rounded-xl p-1 border border-[#1A1A1A]/10 text-xs">
            <button
              onClick={() => setReaderTheme("parchment")}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition ${
                readerTheme === "parchment" ? "bg-white text-[#1F1D1A] shadow-xs" : "text-[#1F1D1A]/60"
              }`}
              title="Giấy kem Parchment"
            >
              Kem
            </button>
            <button
              onClick={() => setReaderTheme("linen")}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition ${
                readerTheme === "linen" ? "bg-[#EDE4D6] text-[#231F1C] shadow-xs" : "text-[#1F1D1A]/60"
              }`}
              title="Giấy linen cổ điển"
            >
              Cổ
            </button>
            <button
              onClick={() => setReaderTheme("midnight")}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition ${
                readerTheme === "midnight" ? "bg-[#23201D] text-white shadow-xs" : "text-[#1F1D1A]/60"
              }`}
              title="Bìa da đêm Noir"
            >
              Đêm
            </button>
          </div>

          {/* Quick jump to A-Z index */}
          <button
            onClick={onGoToDictionary}
            className="px-3 py-1.5 rounded-xl bg-[#A68966] hover:bg-[#8e7454] text-white text-xs font-semibold uppercase tracking-wider transition"
            title="Mở bảng tra cứu danh mục A-Z"
          >
            Tra Cứu A–Z
          </button>
        </div>
      </div>

      {/* The Physical Open Book Presentation */}
      <div className="max-w-6xl mx-auto">
        <div
          className={`relative rounded-3xl border ${themeStyles.bookWrapper} shadow-2xl overflow-hidden transition-all duration-300`}
        >
          {/* Subtle center spine shadow in dual-spread mode */}
          {isDualSpread && (
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-8 -ml-4 pointer-events-none z-10 bg-gradient-to-r from-black/10 via-black/20 to-black/10" />
          )}

          {/* Pages Grid */}
          <div className={`grid ${isDualSpread ? "grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#A68966]/20" : "grid-cols-1"}`}>
            {/* Left Page (or single page) */}
            <div className="relative">
              {renderPage(leftEntry, currentIndex + 1, true)}
            </div>

            {/* Right Page (dual-spread mode on larger viewports) */}
            {isDualSpread && (
              <div className="hidden md:block relative">
                {renderPage(rightEntry, currentIndex + 2, false)}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Page Flipping Controls Bar */}
        <div className="flex items-center justify-between mt-6 px-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-4 sm:px-6 py-2.5 rounded-full bg-white dark:bg-stone-800 border border-[#1A1A1A]/15 text-xs font-semibold uppercase tracking-widest text-[#1F1D1A] dark:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center gap-2 hover:bg-[#A68966] hover:text-white transition shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Trang Trước</span>
          </button>

          <div className="text-center">
            <span className="text-xs font-serif text-[#1F1D1A]/70">
              Trang <strong>{currentIndex + 1}</strong>
              {isDualSpread && rightEntry ? ` - ${currentIndex + 2}` : ""} trên tổng số <strong>{currentEntries.length}</strong>
            </span>
            <div className="text-[10px] text-[#A68966] uppercase tracking-widest font-mono">
              (Dùng phím mũi tên ← → để lật trang)
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex >= currentEntries.length - (isDualSpread ? 2 : 1)}
            className="px-4 sm:px-6 py-2.5 rounded-full bg-white dark:bg-stone-800 border border-[#1A1A1A]/15 text-xs font-semibold uppercase tracking-widest text-[#1F1D1A] dark:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center gap-2 hover:bg-[#A68966] hover:text-white transition shadow-sm"
          >
            <span>Trang Sau</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
