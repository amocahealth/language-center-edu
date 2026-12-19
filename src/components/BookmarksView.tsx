import React, { useState, useMemo } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Search,
  Printer,
  Trash2,
  BookOpen,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface BookmarksViewProps {
  savedFavorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenInReader: (id: string) => void;
  onClearAll: () => void;
}

export function BookmarksView({
  savedFavorites,
  onToggleFavorite,
  onOpenInReader,
  onClearAll,
}: BookmarksViewProps) {
  const { allDictionaryEntries } = useAuthAndCloud();
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const bookmarkedEntries = useMemo(() => {
    const favSet = new Set(savedFavorites);
    return allDictionaryEntries.filter((entry) => favSet.has(entry.id));
  }, [allDictionaryEntries, savedFavorites]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return bookmarkedEntries;
    return bookmarkedEntries.filter((item) => {
      const haystack = [
        item.englishTerm,
        item.vietnameseTerm,
        item.vietnameseExplanation,
        item.category,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [bookmarkedEntries, searchQuery]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-[#1F1D1A] text-[#F5F2ED] rounded-2xl border border-[#A68966]/40 p-6 sm:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-[#A68966]/50 text-[#CBB292] text-[10px] uppercase tracking-[0.25em] font-semibold">
            <Bookmark className="w-3 h-3" />
            Reader's Personal Lexicon
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F2ED]">
            Sổ Tay Đánh Dấu Của Độc Giả
          </h1>
          <p className="text-xs text-[#F5F2ED]/70 font-light">
            Bạn đã đánh dấu lưu trữ <strong>{bookmarkedEntries.length} thuật ngữ</strong> để ôn tập và tra cứu nhanh.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {bookmarkedEntries.length > 0 && (
            <>
              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-[#F5F2ED] font-medium flex items-center gap-2 transition"
                title="In trang sổ tay hoặc xuất file PDF"
              >
                <Printer className="w-3.5 h-3.5 text-[#CBB292]" />
                <span>In / Xuất PDF</span>
              </button>

              <button
                onClick={onClearAll}
                className="px-4 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/20 text-xs text-rose-200 font-medium flex items-center gap-1.5 transition"
                title="Xóa toàn bộ đánh dấu"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa hết</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Search within bookmarks */}
      {bookmarkedEntries.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm trong danh sách các từ đã đánh dấu..."
            className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1F1D1A] focus:outline-none focus:border-[#A68966]"
          />
        </div>
      )}

      {/* Bookmarks List */}
      {bookmarkedEntries.length === 0 ? (
        <div className="bg-white border border-[#1A1A1A]/10 rounded-3xl p-12 text-center space-y-3">
          <Bookmark className="w-10 h-10 text-[#A68966]/40 mx-auto" />
          <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
            Chưa có thuật ngữ nào được đánh dấu
          </h3>
          <p className="text-xs text-[#1A1A1A]/60 max-w-md mx-auto leading-relaxed">
            Khi đọc sách hoặc tra cứu từ điển, hãy nhấp vào biểu tượng <strong>Dải ruy băng đánh dấu (Bookmark)</strong> hoặc bấm phím <strong>B</strong> để lưu lại các thuật ngữ cần ôn luyện vào đây.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-[#FCFAF7] border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#A68966]/60 transition space-y-3"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#1A1A1A]/10 pb-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#A68966] font-bold">
                    {entry.category}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1F1D1A]">
                    {entry.englishTerm}
                  </h3>
                  <div className="text-xs font-mono text-[#A68966]">
                    {entry.phoneticIpa} • [{entry.partOfSpeech}]
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onOpenInReader(entry.id)}
                    className="px-3 py-1.5 rounded-lg bg-[#EFEBE4] hover:bg-[#A68966] hover:text-white text-xs font-medium text-[#1F1D1A] transition flex items-center gap-1.5"
                    title="Mở trang này trong sách"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Đọc trong sách</span>
                  </button>

                  <button
                    onClick={() => onToggleFavorite(entry.id)}
                    className="p-1.5 rounded-lg bg-[#A68966] text-white hover:bg-rose-700 transition"
                    title="Bỏ đánh dấu khỏi sổ tay"
                  >
                    <BookmarkCheck className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Translation & explanation */}
              <div className="text-sm font-serif italic font-semibold text-[#8e7454]">
                {entry.vietnameseTerm}
              </div>
              <p className="text-xs font-serif text-[#1F1D1A]/80 leading-relaxed">
                {entry.vietnameseExplanation}
              </p>

              {/* Sample sentence */}
              <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#A68966]/15 space-y-1">
                <p className="text-xs font-serif italic text-[#1F1D1A]">
                  "{entry.sampleSentenceEn}"
                </p>
                <p className="text-[11px] font-serif text-[#1F1D1A]/60">
                  → {entry.sampleSentenceVi}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
