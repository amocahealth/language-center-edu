import React, { useState, useMemo } from "react";
import {
  Search,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Layers,
  Copy,
  Check,
  Sparkles,
  Hotel,
  Compass,
  Utensils,
  Plane,
  Landmark,
  ShieldCheck,
  Flower2,
  Briefcase,
  Waves,
  Globe,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { TourismCategory } from "../types";
import { TOURISM_CATEGORIES } from "../data/tourismDictionaryData";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface DictionaryViewProps {
  onOpenInReader?: (id: string) => void;
  savedFavorites: string[];
  onToggleFavorite: (id: string) => void;
}

export function DictionaryView({
  onOpenInReader,
  savedFavorites,
  onToggleFavorite,
}: DictionaryViewProps) {
  const { allDictionaryEntries } = useAuthAndCloud();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TourismCategory>("All");
  const [showOnly5Star, setShowOnly5Star] = useState(false);
  const [showOnlyFrench, setShowOnlyFrench] = useState(false);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Alphabet letters list for A-Z thumb-index
  const alphabetLetters = [
    "All", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
  ];

  // Helper for accent-insensitive search in Vietnamese & English
  const normalizeText = (text: string) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();

  // Filtered entries
  const filteredEntries = useMemo(() => {
    const qRaw = searchQuery.trim().toLowerCase();
    const qNorm = normalizeText(searchQuery);

    return allDictionaryEntries.filter((entry) => {
      // Category filter
      if (selectedCategory !== "All" && entry.category !== selectedCategory) {
        return false;
      }
      // 5-Star filter
      if (showOnly5Star && !entry.isEssentialFor5Star) {
        return false;
      }
      // French filter
      if (showOnlyFrench && !entry.frenchTerm) {
        return false;
      }
      // Favorites filter
      if (showOnlyFavorites && !savedFavorites.includes(entry.id)) {
        return false;
      }
      // Alphabet thumb index
      if (selectedLetter !== "All") {
        const firstLetter = entry.englishTerm.trim().charAt(0).toUpperCase();
        if (firstLetter !== selectedLetter) return false;
      }
      // Search query filter
      if (!qRaw) return true;

      const haystackRaw = [
        entry.englishTerm,
        entry.vietnameseTerm,
        entry.frenchTerm,
        entry.vietnameseExplanation,
        entry.category,
        entry.sampleSentenceEn,
        entry.sampleSentenceFr,
        entry.sampleSentenceVi,
        entry.luxuryHospitalityTip,
        ...(entry.relatedTerms || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const haystackNorm = normalizeText(haystackRaw);

      return haystackRaw.includes(qRaw) || haystackNorm.includes(qNorm);
    });
  }, [
    allDictionaryEntries,
    searchQuery,
    selectedCategory,
    showOnly5Star,
    showOnlyFrench,
    showOnlyFavorites,
    selectedLetter,
    savedFavorites,
  ]);

  const handleCopySentence = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Hotel & Front Office":
        return <Hotel className="w-3.5 h-3.5 text-[#A68966]" />;
      case "Tours & Sightseeing":
        return <Compass className="w-3.5 h-3.5 text-[#A68966]" />;
      case "Dining & Gastronomy":
        return <Utensils className="w-3.5 h-3.5 text-[#A68966]" />;
      case "Transit & Transportation":
        return <Plane className="w-3.5 h-3.5 text-[#A68966]" />;
      case "Cultural Heritage":
        return <Landmark className="w-3.5 h-3.5 text-[#A68966]" />;
      case "VIP Guest Relations":
        return <ShieldCheck className="w-3.5 h-3.5 text-[#A68966]" />;
      case "Wellness & Luxury Spa":
        return <Flower2 className="w-3.5 h-3.5 text-[#A68966]" />;
      case "MICE & Events":
        return <Briefcase className="w-3.5 h-3.5 text-[#A68966]" />;
      case "Recreation & Marine Sports":
        return <Waves className="w-3.5 h-3.5 text-[#A68966]" />;
      default:
        return <Globe className="w-3.5 h-3.5 text-[#A68966]" />;
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Editorial Luxury Header Banner */}
      <div className="bg-[#1F1D1A] border border-[#A68966]/40 rounded-3xl p-6 sm:p-8 text-[#F5F2ED] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-[#A68966] text-[#CBB292] text-[10px] uppercase tracking-[0.25em] font-bold">
            <BookOpen className="w-3 h-3 text-[#CBB292]" />
            Bilingual Lexicon A–Z Catalog • Tra Cứu Từ Điển
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F2ED] tracking-tight">
            English – Vietnamese Tourism & Hospitality Lexicon
          </h1>
          <p className="text-[#F5F2ED]/70 text-xs sm:text-sm leading-relaxed font-light">
            Tra cứu chuẩn xác <strong>{allDictionaryEntries.length} thuật ngữ</strong> chuyên sâu về Khách sạn 5 sao, 
            Ẩm thực Michelin, Specialty Café & Pâtisserie, Tuyến điểm, Vận chuyển, Di sản và Spa. Đồng bộ đánh dấu tức thì trên đám mây.
          </p>
        </div>

        {/* Quick count indicator */}
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 shrink-0">
          <div>
            <div className="text-2xl font-serif font-bold text-[#CBB292]">{filteredEntries.length}</div>
            <div className="text-[10px] uppercase tracking-wider text-[#F5F2ED]/60">Thuật ngữ hiển thị</div>
          </div>
          <div className="h-8 w-px bg-white/15" />
          <div>
            <div className="text-2xl font-serif font-bold text-[#F5F2ED]">{savedFavorites.length}</div>
            <div className="text-[10px] uppercase tracking-wider text-[#F5F2ED]/60">Đã đánh dấu</div>
          </div>
        </div>
      </div>

      {/* Search and Filters Container */}
      <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-4">
        {/* Search input bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tra cứu từ vựng tiếng Anh, tiếng Việt, nghĩa giải thích hoặc mẹo 5 sao..."
            className="w-full bg-[#FAF7F2] border border-[#1A1A1A]/15 rounded-xl pl-10 pr-10 py-3 text-xs text-[#1F1D1A] focus:outline-none focus:border-[#A68966] transition placeholder:text-[#1A1A1A]/40"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 hover:text-[#1F1D1A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* A–Z Thumb-Index Ribbon */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs border-b border-[#1A1A1A]/10 pt-1">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#1A1A1A]/50 mr-2 shrink-0">
            Chữ cái:
          </span>
          {alphabetLetters.map((letter) => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              className={`px-2 py-1 rounded-md text-[11px] font-mono transition shrink-0 ${
                selectedLetter === letter
                  ? "bg-[#1F1D1A] text-[#F5F2ED] font-bold"
                  : "text-[#1F1D1A]/60 hover:bg-[#EFEBE4] hover:text-[#1F1D1A]"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Category Pills & Quick Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Chapter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-3 py-1 rounded-full text-xs transition ${
                selectedCategory === "All"
                  ? "bg-[#A68966] text-white font-semibold"
                  : "bg-[#EFEBE4] text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Tất cả các chương ({allDictionaryEntries.length})
            </button>
            {TOURISM_CATEGORIES.map((cat) => {
              const count = allDictionaryEntries.filter((e) => e.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-xs transition ${
                    selectedCategory === cat
                      ? "bg-[#A68966] text-white font-semibold"
                      : "bg-[#EFEBE4] text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Toggle Switches */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowOnly5Star((prev) => !prev)}
              className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 transition ${
                showOnly5Star
                  ? "bg-[#1F1D1A] text-[#F5F2ED] border-[#1F1D1A]"
                  : "bg-white text-[#1F1D1A]/70 border-[#1A1A1A]/15"
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#A68966]" />
              <span>Chỉ chuẩn 5 sao Forbes</span>
            </button>

            <button
              onClick={() => setShowOnlyFrench((prev) => !prev)}
              className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 transition ${
                showOnlyFrench
                  ? "bg-[#204a87] text-white border-[#204a87]"
                  : "bg-white text-[#204a87] border-[#204a87]/30"
              }`}
            >
              <span>🇫🇷</span>
              <span>Có tiếng Pháp ({allDictionaryEntries.filter(e => e.frenchTerm).length})</span>
            </button>

            <button
              onClick={() => setShowOnlyFavorites((prev) => !prev)}
              className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 transition ${
                showOnlyFavorites
                  ? "bg-[#A68966] text-white border-[#A68966]"
                  : "bg-white text-[#1F1D1A]/70 border-[#1A1A1A]/15"
              }`}
            >
              <Bookmark className="w-3 h-3" />
              <span>Đã đánh dấu ({savedFavorites.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dictionary Entries Grid */}
      {filteredEntries.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-3xl border border-[#1A1A1A]/10 space-y-3">
          <BookOpen className="w-10 h-10 text-[#A68966]/40 mx-auto" />
          <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
            Không tìm thấy thuật ngữ phù hợp
          </h3>
          <p className="text-xs text-[#1A1A1A]/60 max-w-sm mx-auto">
            Vui lòng thử tìm kiếm bằng từ khóa khác hoặc điều chỉnh lại các bộ lọc chuyên đề.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredEntries.map((entry) => {
            const isFav = savedFavorites.includes(entry.id);

            return (
              <div
                key={entry.id}
                className="bg-[#FCFAF7] border border-[#1A1A1A]/12 hover:border-[#A68966] rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Top Category and Action Bar */}
                  <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3 mb-3 text-xs">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(entry.category)}
                      <span className="text-[10px] uppercase tracking-[0.2em] font-mono font-bold text-[#A68966]">
                        {entry.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {onOpenInReader && (
                        <button
                          onClick={() => onOpenInReader(entry.id)}
                          className="px-2 py-0.5 rounded-md bg-[#EFEBE4] hover:bg-[#A68966] hover:text-white text-[10px] font-medium text-[#1F1D1A] transition flex items-center gap-1"
                          title="Mở thuật ngữ này trong trang sách (Reader View)"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>Đọc sách</span>
                        </button>
                      )}

                      <button
                        onClick={() => onToggleFavorite(entry.id)}
                        className={`p-1.5 rounded-lg border transition ${
                          isFav
                            ? "bg-[#A68966] text-white border-[#A68966]"
                            : "bg-[#EFEBE4] text-[#1F1D1A]/60 border-transparent hover:text-[#1F1D1A]"
                        }`}
                        title={isFav ? "Bỏ đánh dấu" : "Đánh dấu từ vựng này"}
                      >
                        {isFav ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Headword, IPA, Translation */}
                  <div className="space-y-1 mb-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-serif font-bold text-[#1F1D1A] leading-snug">
                        {entry.englishTerm}
                      </h3>
                      {entry.isEssentialFor5Star && (
                        <span className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-[#A68966]/15 text-[#9E7D47] shrink-0">
                          5★ Forbes
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#A68966]">
                      <span>{entry.phoneticIpa}</span>
                      <span className="text-[#1F1D1A]/40 font-serif italic">• [{entry.partOfSpeech}]</span>
                    </div>

                    <div className="text-sm font-serif italic font-semibold text-[#8e7454] pt-1">
                      {entry.vietnameseTerm}
                    </div>

                    {/* French Term if available */}
                    {entry.frenchTerm && (
                      <div className="flex flex-wrap items-baseline gap-2 pt-1 border-t border-[#A68966]/15 mt-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-[#204a87] bg-[#204a87]/10 px-1.5 py-0.5 rounded">
                          🇫🇷 Français
                        </span>
                        <span className="text-xs font-serif italic font-bold text-[#1a2f4c]">
                          {entry.frenchTerm}
                        </span>
                        {entry.frenchIpa && (
                          <span className="text-[10px] font-mono text-[#A68966]">
                            {entry.frenchIpa}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Explanation */}
                  <p className="text-xs font-serif text-[#1F1D1A]/80 leading-relaxed mb-4">
                    {entry.vietnameseExplanation}
                  </p>

                  {/* Sample Sentence Quote */}
                  <div className="bg-[#FAF7F2] border border-[#A68966]/25 p-3 rounded-xl space-y-1 relative group mb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-widest font-mono text-[#A68966] font-bold">
                        Spoken Usage (EN • FR • VI)
                      </span>
                      <button
                        onClick={() => handleCopySentence(entry.sampleSentenceEn, entry.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-[#A68966] flex items-center gap-1 hover:underline"
                        title="Sao chép câu mẫu"
                      >
                        {copiedId === entry.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === entry.id ? "Đã chép" : "Chép câu"}</span>
                      </button>
                    </div>
                    <p className="text-xs font-serif italic text-[#1F1D1A] leading-relaxed">
                      🇬🇧 "{entry.sampleSentenceEn}"
                    </p>
                    {entry.sampleSentenceFr && (
                      <p className="text-xs font-serif italic text-[#204a87] leading-relaxed pt-0.5">
                        🇫🇷 "{entry.sampleSentenceFr}"
                      </p>
                    )}
                    <p className="text-[11px] font-serif text-[#1F1D1A]/60 leading-relaxed">
                      🇻🇳 → {entry.sampleSentenceVi}
                    </p>
                  </div>

                  {/* Luxury Hospitality Tip */}
                  {entry.luxuryHospitalityTip && (
                    <div className="text-[11px] text-[#A68966] italic leading-relaxed pt-1">
                      ✦ {entry.luxuryHospitalityTip}
                    </div>
                  )}
                </div>

                {/* Related Terms chips at bottom */}
                {entry.relatedTerms && entry.relatedTerms.length > 0 && (
                  <div className="pt-3 border-t border-[#1A1A1A]/8 flex flex-wrap gap-1 mt-auto">
                    {entry.relatedTerms.map((t) => (
                      <span
                        key={t}
                        onClick={() => setSearchQuery(t)}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-[#EFEBE4] text-[#1F1D1A]/70 font-medium hover:bg-[#A68966] hover:text-white transition cursor-pointer"
                        title={`Tìm kiếm từ liên quan: ${t}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
