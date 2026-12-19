import React, { useState, useEffect, useMemo } from "react";
import {
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Layers,
  ArrowRightLeft,
  Languages,
} from "lucide-react";
import { TourismDictionaryEntry, TourismCategory } from "../types";
import { TOURISM_CATEGORIES } from "../data/tourismDictionaryData";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface FlashcardsViewProps {
  savedFavorites: string[];
  onToggleFavorite: (id: string) => void;
}

type LangDirection = "en-vi" | "vi-en" | "fr-vi" | "en-fr";

export function FlashcardsView({ savedFavorites, onToggleFavorite }: FlashcardsViewProps) {
  const { allDictionaryEntries } = useAuthAndCloud();
  const [selectedCategory, setSelectedCategory] = useState<TourismCategory>("All");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [langDirection, setLangDirection] = useState<LangDirection>("en-vi");
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Deck items based on filters
  const deck = useMemo(() => {
    return allDictionaryEntries.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
      if (onlyFavorites && !savedFavorites.includes(item.id)) return false;
      return true;
    });
  }, [allDictionaryEntries, selectedCategory, onlyFavorites, savedFavorites]);

  // Keep index within range
  useEffect(() => {
    if (currentIndex >= deck.length) {
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [deck, currentIndex]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "b" || e.key === "B") {
        const current = deck[currentIndex];
        if (current) onToggleFavorite(current.id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, deck]);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setCurrentIndex(Math.floor(Math.random() * deck.length));
  };

  const currentItem: TourismDictionaryEntry | undefined = deck[currentIndex];
  const isFav = currentItem ? savedFavorites.includes(currentItem.id) : false;

  const getFrontLabel = () => {
    switch (langDirection) {
      case "en-vi":
        return "English Hospitality Term";
      case "vi-en":
        return "Thuật Ngữ Du Lịch Tiếng Việt";
      case "fr-vi":
        return "Terme Français Hôtelier";
      case "en-fr":
        return "English Hospitality Term";
    }
  };

  const getFrontWord = () => {
    if (!currentItem) return "";
    switch (langDirection) {
      case "en-vi":
      case "en-fr":
        return currentItem.englishTerm;
      case "vi-en":
        return currentItem.vietnameseTerm;
      case "fr-vi":
        return currentItem.frenchTerm || currentItem.englishTerm;
    }
  };

  const getBackLabel = () => {
    switch (langDirection) {
      case "en-vi":
        return "Dịch nghĩa Tiếng Việt";
      case "vi-en":
        return "English Standard Term";
      case "fr-vi":
        return "Dịch nghĩa Tiếng Việt & Giải thích";
      case "en-fr":
        return "Français Hôtelier & Palace";
    }
  };

  const getBackWord = () => {
    if (!currentItem) return "";
    switch (langDirection) {
      case "en-vi":
      case "fr-vi":
        return currentItem.vietnameseTerm;
      case "vi-en":
        return currentItem.englishTerm;
      case "en-fr":
        return currentItem.frenchTerm || currentItem.vietnameseTerm;
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Editorial Header */}
      <div className="bg-[#1F1D1A] text-[#F5F2ED] rounded-2xl border border-[#A68966]/40 p-6 sm:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-[#A68966]/50 text-[#CBB292] text-[10px] uppercase tracking-[0.25em] font-semibold">
            <RotateCcw className="w-3 h-3" />
            Tactile Multilingual Flashcards (EN • FR • VI)
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F2ED]">
            Thẻ Lật Ghi Nhớ Thuật Ngữ
          </h1>
          <p className="text-xs text-[#F5F2ED]/70 font-light">
            Luyện trí nhớ không áp lực: Nhấp vào thẻ hoặc bấm phím Cách (Space) để lật mặt thẻ. Luyện tập cả tiếng Anh và tiếng Pháp.
          </p>
        </div>

        {/* Direction switch dropdown */}
        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-xl border border-white/15 shrink-0">
          <Languages className="w-4 h-4 text-[#CBB292]" />
          <select
            value={langDirection}
            onChange={(e) => {
              setIsFlipped(false);
              setLangDirection(e.target.value as LangDirection);
            }}
            className="bg-transparent text-xs text-[#F5F2ED] font-semibold focus:outline-none cursor-pointer"
          >
            <option value="en-vi" className="bg-[#1F1D1A] text-[#F5F2ED]">🇬🇧 Tiếng Anh → 🇻🇳 Tiếng Việt</option>
            <option value="vi-en" className="bg-[#1F1D1A] text-[#F5F2ED]">🇻🇳 Tiếng Việt → 🇬🇧 Tiếng Anh</option>
            <option value="fr-vi" className="bg-[#1F1D1A] text-[#F5F2ED]">🇫🇷 Tiếng Pháp → 🇻🇳 Tiếng Việt</option>
            <option value="en-fr" className="bg-[#1F1D1A] text-[#F5F2ED]">🇬🇧 Tiếng Anh → 🇫🇷 Tiếng Pháp</option>
          </select>
        </div>
      </div>

      {/* Filter and Deck Options */}
      <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value as TourismCategory);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="bg-[#EFEBE4] border border-[#1A1A1A]/15 rounded-xl px-3 py-1.5 text-xs text-[#1F1D1A] font-medium focus:outline-none focus:border-[#A68966]"
          >
            <option value="All">Tất cả chuyên đề ({allDictionaryEntries.length})</option>
            {TOURISM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setOnlyFavorites((prev) => !prev);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition ${
              onlyFavorites
                ? "bg-[#A68966] text-white border-[#A68966]"
                : "bg-[#EFEBE4] text-[#1F1D1A]/70 border-[#1A1A1A]/10"
            }`}
          >
            <Bookmark className="w-3 h-3" />
            <span>Chỉ từ đã đánh dấu ({savedFavorites.length})</span>
          </button>
        </div>

        <button
          onClick={handleShuffle}
          className="px-3 py-1.5 rounded-xl bg-[#EFEBE4] hover:bg-[#dfd9ce] text-xs font-medium text-[#1F1D1A] flex items-center gap-1.5 transition"
          title="Trộn ngẫu nhiên thẻ"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Xáo thẻ</span>
        </button>
      </div>

      {/* The Physical Paper Flip Card */}
      {deck.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/50 font-serif italic">
          Không có thẻ nào trong bộ lọc này. Hãy thử chọn chuyên đề khác hoặc bỏ lọc từ đánh dấu.
        </div>
      ) : (
        currentItem && (
          <div className="space-y-4">
            {/* Card Progress */}
            <div className="flex items-center justify-between text-xs text-[#1F1D1A]/60 font-mono px-2">
              <span>
                Thẻ <strong>{currentIndex + 1}</strong> / {deck.length}
              </span>
              <span>{Math.round(((currentIndex + 1) / deck.length) * 100)}% hoàn thành</span>
            </div>

            {/* Flashcard container */}
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              className="relative min-h-[380px] sm:min-h-[420px] bg-[#FCFAF7] border-2 border-[#D9D1C5] hover:border-[#A68966] rounded-3xl p-8 sm:p-12 shadow-lg cursor-pointer flex flex-col justify-between transition-all duration-300 select-none group"
            >
              {/* Card top bar */}
              <div className="flex items-center justify-between text-xs border-b border-[#A68966]/20 pb-3">
                <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#A68966] font-bold">
                  {currentItem.category}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#1F1D1A]/40 font-serif italic">
                    {isFlipped ? "Mặt Sau (Đáp Án)" : "Mặt Trước (Câu Hỏi)"}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(currentItem.id);
                    }}
                    className={`p-1.5 rounded-lg border transition ${
                      isFav
                        ? "bg-[#A68966] text-white border-[#A68966]"
                        : "bg-[#EFEBE4] text-[#1F1D1A]/60 border-transparent hover:text-[#1F1D1A]"
                    }`}
                    title="Đánh dấu thẻ này"
                  >
                    {isFav ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Card Main Content */}
              <div className="py-6 my-auto text-center space-y-4">
                {!isFlipped ? (
                  // Front of Card
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#A68966] font-mono font-bold block">
                      {getFrontLabel()}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1F1D1A] tracking-tight">
                      {getFrontWord()}
                    </h2>

                    {langDirection === "en-vi" && (
                      <div className="text-sm font-mono text-[#A68966] font-medium">
                        {currentItem.phoneticIpa} • [{currentItem.partOfSpeech}]
                      </div>
                    )}

                    {langDirection === "fr-vi" && currentItem.frenchIpa && (
                      <div className="text-sm font-mono text-[#204a87] font-medium">
                        IPA: {currentItem.frenchIpa}
                      </div>
                    )}

                    <div className="pt-4 text-xs font-serif italic text-[#1F1D1A]/40 group-hover:text-[#A68966] transition-colors">
                      (Nhấp vào thẻ để xem nghĩa đầy đủ & câu mẫu)
                    </div>
                  </div>
                ) : (
                  // Back of Card
                  <div className="space-y-4 text-left max-w-2xl mx-auto">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#A68966] font-mono font-bold block mb-1">
                        {getBackLabel()}
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-[#1F1D1A]">
                        {getBackWord()}
                      </h3>

                      {currentItem.frenchTerm && langDirection !== "fr-vi" && (
                        <div className="text-xs font-serif italic text-[#204a87] pt-1">
                          🇫🇷 Tiếng Pháp: <strong>{currentItem.frenchTerm}</strong> {currentItem.frenchIpa && `(${currentItem.frenchIpa})`}
                        </div>
                      )}

                      <div className="text-xs font-mono text-[#A68966] pt-1">
                        {currentItem.phoneticIpa} • [{currentItem.partOfSpeech}]
                      </div>
                    </div>

                    <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#A68966]/20">
                      <p className="text-xs sm:text-sm font-serif text-[#1F1D1A]/85 leading-relaxed">
                        {currentItem.vietnameseExplanation}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#A68966] block">
                        Câu đàm thoại mẫu 5 sao:
                      </span>
                      <p className="text-xs font-serif italic text-[#1F1D1A]">
                        🇬🇧 "{currentItem.sampleSentenceEn}"
                      </p>
                      {currentItem.sampleSentenceFr && (
                        <p className="text-xs font-serif italic text-[#204a87]">
                          🇫🇷 "{currentItem.sampleSentenceFr}"
                        </p>
                      )}
                      <p className="text-[11px] font-serif text-[#1F1D1A]/60">
                        🇻🇳 → {currentItem.sampleSentenceVi}
                      </p>
                    </div>

                    {currentItem.luxuryHospitalityTip && (
                      <div className="text-[11px] text-[#A68966] italic bg-[#A68966]/5 p-2 rounded-lg border border-[#A68966]/15">
                        ✦ Lưu ý nghiệp vụ: {currentItem.luxuryHospitalityTip}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Card Footer hint */}
              <div className="border-t border-[#A68966]/15 pt-3 text-center text-[10px] text-[#1F1D1A]/40 font-mono">
                Bấm phím Cách (Space) để lật mặt thẻ • Mũi tên ← → để chuyển thẻ
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                onClick={handlePrev}
                className="px-6 py-2.5 rounded-full bg-white border border-[#1A1A1A]/15 text-xs font-semibold uppercase tracking-widest text-[#1F1D1A] flex items-center gap-2 hover:bg-[#A68966] hover:text-white transition shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Thẻ Trước</span>
              </button>

              <button
                onClick={() => setIsFlipped((prev) => !prev)}
                className="px-6 py-2.5 rounded-full bg-[#1F1D1A] text-white text-xs font-semibold uppercase tracking-widest flex items-center gap-2 hover:bg-[#A68966] transition shadow-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isFlipped ? "Lật Về Trước" : "Lật Xem Nghĩa"}</span>
              </button>

              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-full bg-white border border-[#1A1A1A]/15 text-xs font-semibold uppercase tracking-widest text-[#1F1D1A] flex items-center gap-2 hover:bg-[#A68966] hover:text-white transition shadow-xs"
              >
                <span>Thẻ Tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
