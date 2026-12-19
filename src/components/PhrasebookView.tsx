import React, { useState, useMemo } from "react";
import {
  MessageSquareQuote,
  Search,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  ShieldCheck,
  Languages,
  Volume2,
} from "lucide-react";
import { PHRASEBOOK_CATEGORIES } from "../data/phrasebookData";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";
import { playHospitalitySpeech } from "../utils/audioUtils";

export function PhrasebookView() {
  const { allPhraseEntries } = useAuthAndCloud();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [languageMode, setLanguageMode] = useState<"all" | "en" | "fr">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPhrases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPhraseEntries.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory)
        return false;
      if (!q) return true;
      const haystack = [
        item.goldPhrase,
        item.goldPhraseFr,
        item.casualToAvoid,
        item.casualToAvoidFr,
        item.vietnameseMeaning,
        item.contextUsage,
        item.categoryLabel,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allPhraseEntries, activeCategory, searchQuery]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Editorial Header */}
      <div className="bg-[#1F1D1A] text-[#F5F2ED] rounded-2xl border border-[#A68966]/40 p-6 sm:p-8 shadow-md">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-[#CBB292] text-xs font-medium">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#A68966]" />
            <span>Official 5-Star Trilingual Phrasebook · EN · FR · VI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F2ED]">
            Sổ Tay Cụm Từ Vàng Giao Tiếp Chuẩn 5 Sao
          </h1>
          <p className="text-xs sm:text-sm text-[#F5F2ED]/75 font-light leading-relaxed">
            Tuyển tập <strong>{allPhraseEntries.length} mẫu câu</strong> tiếng
            Anh và tiếng Pháp sang trọng theo tiêu chuẩn Forbes Travel Guide và
            khách sạn Palace Paris cho từng điểm chạm: từ Tiền sảnh, Concierge,
            Fine Dining, <strong>Specialty Café & Pâtisserie</strong> đến xử lý
            khiếu nại (L.A.S.T).
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm mẫu câu Fine Dining, Barista Café, Check-in theo Anh, Pháp hoặc Việt..."
              className="w-full bg-[#FAF7F2] border border-[#1A1A1A]/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1F1D1A] focus:outline-none focus:border-[#A68966]"
            />
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-[#1A1A1A]/10 self-start sm:self-center shrink-0">
            <span className="text-xs font-semibold text-[#8e7454] px-2 flex items-center gap-1">
              <Languages className="w-3.5 h-3.5" />
              <span>Ngôn ngữ:</span>
            </span>
            <button
              onClick={() => setLanguageMode("all")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                languageMode === "all"
                  ? "bg-[#1F1D1A] text-white"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Song Ngữ
            </button>
            <button
              onClick={() => setLanguageMode("en")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                languageMode === "en"
                  ? "bg-[#1F1D1A] text-white"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Tiếng Anh
            </button>
            <button
              onClick={() => setLanguageMode("fr")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                languageMode === "fr"
                  ? "bg-[#1F1D1A] text-white"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Tiếng Pháp
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#1A1A1A]/8">
          {PHRASEBOOK_CATEGORIES.map((c) => {
            const count =
              c.id === "all"
                ? allPhraseEntries.length
                : allPhraseEntries.filter((p) => p.category === c.id).length;

            return (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                  activeCategory === c.id
                    ? "bg-[#A68966] text-[#181614] font-semibold"
                    : "bg-[#FAF7F2] text-[#1F1D1A]/75 hover:bg-[#EFEBE4]"
                }`}
              >
                {c.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Phrase Cards Grid */}
      {filteredPhrases.length === 0 ? (
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-12 text-center space-y-2">
          <p className="text-base font-serif font-bold text-[#1F1D1A]">
            Không tìm thấy mẫu câu phù hợp
          </p>
          <p className="text-xs text-[#1A1A1A]/60">
            Vui lòng thử từ khóa khác hoặc chọn "Tất cả các bộ phận".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredPhrases.map((phrase) => (
            <div
              key={phrase.id}
              className="bg-[#FCFAF7] border border-[#1A1A1A]/10 hover:border-[#A68966]/60 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 transition"
            >
              <div className="space-y-3">
                {/* Unboxed Category Metadata */}
                <div className="flex items-center justify-between border-b border-[#1A1A1A]/8 pb-2 text-xs">
                  <span className="font-semibold text-[#8e7454]">
                    {phrase.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#8e7454]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#A68966]" />
                    <span>
                      {phrase.isCustomCloud
                        ? "Học liệu Học viện"
                        : "Forbes & Palace"}
                    </span>
                  </span>
                </div>

                {/* Context Usage Note */}
                <div className="text-xs text-[#1F1D1A]/75 font-serif italic">
                  <strong>Bối cảnh:</strong> {phrase.contextUsage}
                </div>

                {/* Gold Phrases (English & French) — clean all-around hairline border */}
                <div className="bg-white border border-[#A68966]/30 p-4 rounded-xl space-y-3">
                  {(languageMode === "all" || languageMode === "en") && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8e7454]">
                          <Sparkles className="w-3.5 h-3.5 text-[#A68966]" />
                          <span>English 5-Star Phrasing</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              playHospitalitySpeech(phrase.goldPhrase, "uk")
                            }
                            className="text-[11px] text-[#8e7454] hover:text-[#1A1A1A] flex items-center gap-1"
                            title="Nghe phát âm tiếng Anh"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Nghe</span>
                          </button>
                          <button
                            onClick={() =>
                              handleCopy(phrase.goldPhrase, `${phrase.id}-en`)
                            }
                            className="text-[11px] text-[#8e7454] hover:underline flex items-center gap-1"
                            title="Sao chép câu tiếng Anh"
                          >
                            {copiedId === `${phrase.id}-en` ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>
                              {copiedId === `${phrase.id}-en`
                                ? "Đã chép"
                                : "Chép"}
                            </span>
                          </button>
                        </div>
                      </div>
                      <p className="text-sm sm:text-base font-serif italic font-bold text-[#1F1D1A] leading-relaxed">
                        "{phrase.goldPhrase}"
                      </p>
                    </div>
                  )}

                  {(languageMode === "all" || languageMode === "fr") && (
                    <div className="space-y-1 pt-2 border-t border-[#1A1A1A]/8">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#204a87]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Français Palace</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              playHospitalitySpeech(phrase.goldPhraseFr, "fr")
                            }
                            className="text-[11px] text-[#204a87] hover:underline flex items-center gap-1"
                            title="Nghe phát âm tiếng Pháp"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Nghe</span>
                          </button>
                          <button
                            onClick={() =>
                              handleCopy(phrase.goldPhraseFr, `${phrase.id}-fr`)
                            }
                            className="text-[11px] text-[#8e7454] hover:underline flex items-center gap-1"
                            title="Sao chép câu tiếng Pháp"
                          >
                            {copiedId === `${phrase.id}-fr` ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>
                              {copiedId === `${phrase.id}-fr`
                                ? "Đã chép"
                                : "Chép"}
                            </span>
                          </button>
                        </div>
                      </div>
                      <p className="text-sm sm:text-base font-serif italic font-bold text-[#1a2f4c] leading-relaxed">
                        "{phrase.goldPhraseFr}"
                      </p>
                      {phrase.ipaFr && (
                        <div className="text-[11px] font-mono text-[#8e7454]">
                          IPA: {phrase.ipaFr}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="text-xs font-serif text-[#1F1D1A]/80 leading-relaxed pt-2 border-t border-[#1A1A1A]/8">
                    <strong>Dịch nghĩa tiếng Việt:</strong>{" "}
                    {phrase.vietnameseMeaning}
                  </div>
                </div>

                {/* Casual to Avoid Warning Box — clean hairline border */}
                <div className="bg-rose-50/60 border border-rose-200 p-3.5 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-800">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>Ngôn ngữ thông tục cần tránh:</span>
                  </div>
                  {(languageMode === "all" || languageMode === "en") && (
                    <p className="text-xs font-mono text-rose-950/80 line-through">
                      EN: "{phrase.casualToAvoid}"
                    </p>
                  )}
                  {(languageMode === "all" || languageMode === "fr") &&
                    phrase.casualToAvoidFr && (
                      <p className="text-xs font-mono text-rose-950/80 line-through">
                        FR: "{phrase.casualToAvoidFr}"
                      </p>
                    )}
                </div>
              </div>

              {/* Etiquette Tip */}
              <div className="text-xs font-serif text-[#8e7454] italic bg-[#FAF7F2] p-3 rounded-xl border border-[#A68966]/20">
                <strong>Nghi thức phục vụ:</strong> {phrase.etiquetteTip}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
