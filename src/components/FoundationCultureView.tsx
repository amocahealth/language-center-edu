import React, { useState } from "react";
import {
  Users,
  Compass,
  CheckCircle2,
  AlertCircle,
  Volume2,
  Copy,
  Check,
  Printer,
  Sparkles,
  HelpCircle,
  Languages,
  ShieldCheck,
  Landmark,
  UtensilsCrossed,
  ShieldAlert,
  GraduationCap,
  HeartHandshake,
  Heart,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import {
  FOUNDATION_WORKER_LESSONS,
  TRAVELER_CULTURE_GUIDES,
  CULTURAL_AND_BASIC_QUIZ,
  FoundationWorkerLesson,
  TravelerCultureGuide,
} from "../data/foundationCultureData";
import { playHospitalitySpeech } from "../utils/audioUtils";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface FoundationCultureViewProps {
  onGoToCoursebook?: () => void;
  onGoToPhrasebook?: () => void;
}

export function FoundationCultureView({
  onGoToCoursebook: _onGoToCoursebook,
  onGoToPhrasebook: _onGoToPhrasebook,
}: FoundationCultureViewProps) {
  const {
    completedFoundationIds,
    toggleCompletedFoundation,
    recordQuizScore,
    publishedWorkerLessons,
    publishedTravelerLessons,
  } = useAuthAndCloud();

  const [activeMainTab, setActiveMainTab] = useState<"worker" | "traveler" | "quiz">("worker");
  const [selectedWorkerLessonId, setSelectedWorkerLessonId] = useState<string>(
    FOUNDATION_WORKER_LESSONS[0].id
  );
  const [selectedTravelerGuideId, setSelectedTravelerGuideId] = useState<string>(
    TRAVELER_CULTURE_GUIDES[0].id
  );
  const [langMode, setLangMode] = useState<"trilingual" | "en-vi" | "fr-vi">("trilingual");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  const mergedWorkerLessons: FoundationWorkerLesson[] = [
    ...FOUNDATION_WORKER_LESSONS,
    ...publishedWorkerLessons.map((cl, idx) => ({
      id: cl.id,
      number: FOUNDATION_WORKER_LESSONS.length + idx + 1,
      titleEn: cl.titleEn,
      titleFr: cl.titleFr,
      titleVi: cl.titleVi,
      subtitleEn: cl.department,
      subtitleFr: cl.department,
      subtitleVi: cl.subtitleVi,
      iconName: "Sparkles",
      keyPrinciples: [
        {
          ruleEn: cl.titleEn,
          ruleFr: cl.titleFr,
          ruleVi: cl.subtitleVi,
          explanation: cl.corePrincipleVi,
        },
      ],
      starterPhrases: [
        {
          id: `${cl.id}-phrase-1`,
          contextUsage: cl.department,
          phraseEn: cl.keyPhraseEn,
          ipaEn: "/—/",
          phraseFr: cl.keyPhraseFr,
          ipaFr: "/—/",
          phraseVi: cl.keyPhraseVi,
          beginnerTip: cl.doGuidelineVi,
        },
      ],
      dosAndDonts: {
        dos: [cl.doGuidelineVi],
        donts: [cl.dontGuidelineVi],
      },
    })),
  ];

  const mergedTravelerGuides: TravelerCultureGuide[] = [
    ...TRAVELER_CULTURE_GUIDES,
    ...publishedTravelerLessons.map((cl) => ({
      id: cl.id,
      category: "dining_etiquette" as const,
      titleEn: cl.titleEn,
      titleFr: cl.titleFr,
      titleVi: cl.titleVi,
      subtitleEn: cl.department,
      subtitleFr: cl.department,
      subtitleVi: cl.subtitleVi,
      iconName: "Landmark",
      culturalBackground: {
        vi: cl.corePrincipleVi,
        en: cl.subtitleVi,
        fr: cl.titleFr,
      },
      rulesOfRespect: [
        {
          title: "Recommended Practice",
          titleFr: "Bonne Pratique",
          titleVi: "Nên làm (Do's)",
          descriptionVi: cl.doGuidelineVi,
          descriptionEn: cl.keyPhraseEn,
          descriptionFr: cl.keyPhraseFr,
          importance: "Essential" as const,
        },
        {
          title: "Cultural Precaution",
          titleFr: "À Éviter",
          titleVi: "Cần tránh (Don'ts)",
          descriptionVi: cl.dontGuidelineVi,
          descriptionEn: cl.titleEn,
          descriptionFr: cl.titleFr,
          importance: "Highly Recommended" as const,
        },
      ],
      travelerPhrases: [
        {
          id: `${cl.id}-tp-1`,
          contextUsage: cl.department,
          phraseEn: cl.keyPhraseEn,
          ipaEn: "/—/",
          phraseFr: cl.keyPhraseFr,
          ipaFr: "/—/",
          phraseVi: cl.keyPhraseVi,
          beginnerTip: cl.doGuidelineVi,
        },
      ],
    })),
  ];

  const activeWorkerLesson: FoundationWorkerLesson =
    mergedWorkerLessons.find((l) => l.id === selectedWorkerLessonId) ||
    mergedWorkerLessons[0];

  const activeTravelerGuide: TravelerCultureGuide =
    mergedTravelerGuides.find((g) => g.id === selectedTravelerGuideId) ||
    mergedTravelerGuides[0];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSelectQuiz = (qId: string, idx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const correctQuizCount = CULTURAL_AND_BASIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-8 pb-16">
      {/* Top Hero Banner */}
      <div className="bg-[#1C1A17] text-[#F5F2ED] rounded-3xl p-6 sm:p-10 border border-[#A68966]/30 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A68966]/20 border border-[#A68966]/40 text-[#D4AF37] text-[10px] uppercase tracking-[0.25em] font-bold">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Nghi Thức Nhập Môn & Tôn Trọng Văn Hóa Bản Địa</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#FAF7F2]">
            Bài Học Cơ Bản Cho Người Mới Vào Nghề & Văn Hóa Du Khách
          </h1>

          <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed font-serif font-light">
            Chương trình đào tạo khởi đầu dành riêng cho <strong>người lao động chưa có kinh nghiệm</strong> trong ngành dịch vụ và <strong>du khách văn minh</strong> mong muốn thấu hiểu, tôn trọng phong tục tập quán địa phương.
          </p>

          {/* Quick Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveMainTab("worker")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition flex items-center gap-2 ${
                activeMainTab === "worker"
                  ? "bg-[#A68966] text-white shadow-xs"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>1. Người Mới Vào Nghề (New Workers)</span>
            </button>

            <button
              onClick={() => setActiveMainTab("traveler")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition flex items-center gap-2 ${
                activeMainTab === "traveler"
                  ? "bg-[#204a87] text-white shadow-xs"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>2. Du Khách Văn Minh (Traveler Culture)</span>
            </button>

            <button
              onClick={() => setActiveMainTab("quiz")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition flex items-center gap-2 ${
                activeMainTab === "quiz"
                  ? "bg-white text-[#1C1A17] font-bold shadow-xs"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>3. Trắc Nghiệm Đánh Giá</span>
            </button>
          </div>
        </div>
      </div>

      {/* Global Language Track & Print Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF8F5] p-4 rounded-2xl border border-[#1A1A1A]/10">
        <div className="flex items-center gap-2 text-xs">
          <Languages className="w-4 h-4 text-[#A68966]" />
          <span className="font-bold text-[#1F1D1A]">Chế Độ Ngôn Ngữ Giảng Dạy:</span>
          <div className="inline-flex rounded-xl bg-white p-1 border border-[#1A1A1A]/10">
            <button
              onClick={() => setLangMode("trilingual")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                langMode === "trilingual"
                  ? "bg-[#1A1A1A] text-white shadow-2xs"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Tam Ngữ (Anh • Pháp • Việt)
            </button>
            <button
              onClick={() => setLangMode("en-vi")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                langMode === "en-vi"
                  ? "bg-[#1A1A1A] text-white shadow-2xs"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Anh • Việt
            </button>
            <button
              onClick={() => setLangMode("fr-vi")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                langMode === "fr-vi"
                  ? "bg-[#204a87] text-white shadow-2xs"
                  : "text-[#204a87] hover:bg-[#204a87]/10"
              }`}
            >
              <span>🇫🇷</span>
              <span>Pháp • Việt</span>
            </button>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#1A1A1A]/15 bg-white text-xs font-medium text-[#1A1A1A] hover:bg-[#EFEBE4] transition self-start sm:self-auto"
        >
          <Printer className="w-3.5 h-3.5 text-[#A68966]" />
          <span>In Sổ Tay Cẩm Nang (Print)</span>
        </button>
      </div>

      {/* ============================================================== */}
      {/* TRACK 1: FOUNDATION FOR WORKERS WITH NO PRIOR EXPERIENCE */}
      {/* ============================================================== */}
      {activeMainTab === "worker" && (
        <div className="space-y-6">
          {/* Module Selector Pill Bar */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#A68966] block">
              Chọn Bài Học Nhập Môn Tuyến Đầu:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {mergedWorkerLessons.map((lesson) => {
                const isSelected = lesson.id === selectedWorkerLessonId;
                const isDone = completedFoundationIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => setSelectedWorkerLessonId(lesson.id)}
                    className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#1F1D1A] text-[#F5F2ED] border-[#A68966] shadow-sm"
                        : "bg-white text-[#1F1D1A] border-[#1A1A1A]/10 hover:border-[#A68966]/60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className={isSelected ? "text-[#A68966] font-bold" : "text-[#8e7454] font-bold"}>
                          Bài {lesson.number < 10 ? `0${lesson.number}` : lesson.number}
                        </span>
                        <span className="text-[10px]">
                          {isDone ? "✓ Đã hoàn thành" : "Nhập môn"}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-serif font-bold line-clamp-1">
                        {lesson.titleVi}
                      </h4>
                      <p className={`text-[11px] font-serif italic mt-0.5 line-clamp-1 ${
                        isSelected ? "text-white/70" : "text-[#1F1D1A]/60"
                      }`}>
                        {lesson.titleEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Lesson Content Container */}
          <div className="bg-[#FCFAF7] border border-[#1A1A1A]/12 rounded-3xl p-6 sm:p-9 shadow-sm space-y-7">
            {/* Lesson Title Header + Cloud Completion Toggle */}
            <div className="border-b border-[#1A1A1A]/10 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-mono font-bold text-[#A68966] block">
                  Cẩm Nang Khởi Đầu Nghề Dịch Vụ • Bài {activeWorkerLesson.number < 10 ? `0${activeWorkerLesson.number}` : activeWorkerLesson.number}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1D1A] mt-1">
                  {activeWorkerLesson.titleVi}
                </h2>
                <div className="text-sm font-serif italic text-[#A68966] font-medium mt-0.5">
                  EN: {activeWorkerLesson.titleEn}
                </div>
                {activeWorkerLesson.titleFr && (
                  <div className="text-xs font-serif italic text-[#204a87] font-medium mt-0.5">
                    FR: {activeWorkerLesson.titleFr}
                  </div>
                )}
              </div>

              <button
                onClick={() => void toggleCompletedFoundation(activeWorkerLesson.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 shrink-0 self-start cursor-pointer ${
                  completedFoundationIds.includes(activeWorkerLesson.id)
                    ? "bg-emerald-700 text-white"
                    : "bg-white border border-[#1A1A1A]/15 text-[#1F1D1A] hover:border-[#A68966]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {completedFoundationIds.includes(activeWorkerLesson.id)
                    ? "Đã hoàn thành bài học"
                    : "Đánh dấu hoàn thành"}
                </span>
              </button>
            </div>

            {/* Core Golden Principles */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#A68966]">
                <Sparkles className="w-4 h-4 text-[#A68966]" />
                <span>Quy Tắc Vàng Cốt Lõi Cần Khắc Ghi (Key Principles):</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeWorkerLesson.keyPrinciples.map((principle, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 shadow-xs space-y-2 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#A68966] bg-[#A68966]/10 px-2 py-0.5 rounded">
                          Nguyên Tắc 0{idx + 1}
                        </span>
                      </div>
                      <h5 className="text-sm font-serif font-bold text-[#1F1D1A]">
                        {principle.ruleVi}
                      </h5>
                      {(langMode === "trilingual" || langMode === "en-vi") && (
                        <div className="text-[11px] font-serif italic text-[#A68966] mt-0.5">
                          🇬🇧 {principle.ruleEn}
                        </div>
                      )}
                      {(langMode === "trilingual" || langMode === "fr-vi") && (
                        <div className="text-[11px] font-serif italic text-[#204a87] mt-0.5">
                          🇫🇷 {principle.ruleFr}
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-serif text-[#1F1D1A]/80 leading-relaxed pt-2 border-t border-[#1A1A1A]/5">
                      {principle.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Essential Starter Phrases with Dual Audio */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#A68966]">
                  <Volume2 className="w-4 h-4 text-[#A68966]" />
                  <span>Mẫu Câu Căn Bản Bắt Buộc (Starter Phrases with Audio):</span>
                </div>
                <span className="text-[11px] text-[#1F1D1A]/50 font-serif italic">
                  Bấm vào biểu tượng loa để nghe phát âm chuẩn
                </span>
              </div>

              <div className="space-y-3.5">
                {activeWorkerLesson.starterPhrases.map((phrase) => (
                  <div
                    key={phrase.id}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono font-bold text-[#8e7454] bg-[#FAF7F2] px-2.5 py-1 rounded-md border border-[#A68966]/20">
                        {phrase.contextUsage}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => playHospitalitySpeech(phrase.phraseEn, "uk")}
                          className="px-2.5 py-1 rounded-full text-xs bg-[#F5F2ED] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#F5F2ED] border border-[#1A1A1A]/10 transition flex items-center gap-1"
                          title="Nghe phát âm tiếng Anh"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span className="text-[10px] font-bold font-mono">🇬🇧 EN</span>
                        </button>
                        <button
                          onClick={() => playHospitalitySpeech(phrase.phraseFr, "fr")}
                          className="px-2.5 py-1 rounded-full text-xs bg-[#204a87]/10 hover:bg-[#204a87] text-[#204a87] hover:text-white border border-[#204a87]/30 transition flex items-center gap-1"
                          title="Nghe phát âm tiếng Pháp"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span className="text-[10px] font-bold font-mono">🇫🇷 FR</span>
                        </button>
                        <button
                          onClick={() => handleCopy(phrase.phraseEn, phrase.id)}
                          className="p-1.5 rounded-full hover:bg-[#EFEBE4] text-[#A68966] transition"
                          title="Sao chép"
                        >
                          {copiedId === phrase.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Phrases Display */}
                    <div className="space-y-2">
                      {(langMode === "trilingual" || langMode === "en-vi") && (
                        <div>
                          <p className="text-base font-serif italic font-bold text-[#1F1D1A]">
                            🇬🇧 "{phrase.phraseEn}"
                          </p>
                          <div className="text-[11px] font-mono text-[#A68966]">
                            IPA: {phrase.ipaEn}
                          </div>
                        </div>
                      )}

                      {(langMode === "trilingual" || langMode === "fr-vi") && (
                        <div className="pt-1.5 border-t border-[#1A1A1A]/5">
                          <p className="text-base font-serif italic font-semibold text-[#1a2f4c]">
                            🇫🇷 "{phrase.phraseFr}"
                          </p>
                          <div className="text-[11px] font-mono text-[#204a87]/80">
                            Phonétique: {phrase.ipaFr}
                          </div>
                        </div>
                      )}

                      <div className="pt-1.5 border-t border-[#1A1A1A]/5">
                        <p className="text-xs sm:text-sm font-serif text-[#8C6D46] font-medium">
                          🇻🇳 {phrase.phraseVi}
                        </p>
                      </div>
                    </div>

                    {/* Beginner Tip */}
                    <div className="bg-[#FAF7F2] p-2.5 rounded-xl text-xs text-[#1F1D1A]/80 border border-[#A68966]/15 flex items-start gap-2">
                      <Heart className="w-3.5 h-3.5 text-[#A68966] shrink-0 mt-0.5" />
                      <span>
                        <strong>Mẹo cho người mới:</strong> {phrase.beginnerTip}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Do's and Don'ts Comparison Table */}
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-wider font-bold text-[#1F1D1A] block">
                Bảng Đối Chiếu Hành Vi Nên Làm vs Cần Tránh Cho Người Mới:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Do's */}
                <div className="bg-[#F2FAF4] border border-emerald-300 rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Nên Làm (Recommended Do's):</span>
                  </div>
                  <ul className="space-y-2">
                    {activeWorkerLesson.dosAndDonts.dos.map((item, i) => (
                      <li key={i} className="text-xs text-emerald-950 font-serif flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Don'ts */}
                <div className="bg-[#FAF2F2] border border-rose-300 rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-rose-800">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>Tuyệt Đối Tránh (Crucial Don'ts):</span>
                  </div>
                  <ul className="space-y-2">
                    {activeWorkerLesson.dosAndDonts.donts.map((item, i) => (
                      <li key={i} className="text-xs text-rose-950 font-serif flex items-start gap-2">
                        <span className="text-rose-600 font-bold">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TRACK 2: CULTURAL ETIQUETTE & RESPECT FOR TRAVELERS */}
      {/* ============================================================== */}
      {activeMainTab === "traveler" && (
        <div className="space-y-6">
          {/* Guide Selector Pill Bar */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#204a87] block">
              Chọn Chủ Đề Văn Hóa & Phong Tục Bản Địa:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {mergedTravelerGuides.map((guide) => {
                const isSelected = guide.id === selectedTravelerGuideId;
                const isDone = completedFoundationIds.includes(guide.id);
                return (
                  <button
                    key={guide.id}
                    onClick={() => setSelectedTravelerGuideId(guide.id)}
                    className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#182333] text-white border-[#204a87] shadow-sm"
                        : "bg-white text-[#1F1D1A] border-[#1A1A1A]/10 hover:border-[#204a87]/60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className={isSelected ? "text-[#8db3e2] font-bold" : "text-[#204a87] font-bold"}>
                          Chuyên Đề
                        </span>
                        <span className="text-[9px] uppercase tracking-wider">
                          {isDone ? "✓ Đã hoàn thành" : "Văn Hóa"}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-serif font-bold line-clamp-1">
                        {guide.titleVi}
                      </h4>
                      <p className={`text-[11px] font-serif italic mt-0.5 line-clamp-1 ${
                        isSelected ? "text-white/70" : "text-[#1F1D1A]/60"
                      }`}>
                        {guide.titleEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Guide Content Container */}
          <div className="bg-[#FCFAF7] border border-[#1A1A1A]/12 rounded-3xl p-6 sm:p-9 shadow-sm space-y-7">
            {/* Guide Header */}
            <div className="border-b border-[#1A1A1A]/10 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-mono font-bold text-[#204a87] block">
                  Cẩm Nang Du Khách Văn Minh • Tôn Trọng Bản Sắc
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1D1A] mt-1">
                  {activeTravelerGuide.titleVi}
                </h2>
                <div className="text-sm font-serif italic text-[#204a87] font-medium mt-0.5">
                  🇬🇧 {activeTravelerGuide.titleEn}
                </div>
                <div className="text-xs font-serif italic text-[#8e7454] mt-0.5">
                  🇫🇷 {activeTravelerGuide.titleFr}
                </div>
              </div>

              <button
                onClick={() => toggleCompletedFoundation(activeTravelerGuide.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 shrink-0 self-start ${
                  completedFoundationIds.includes(activeTravelerGuide.id)
                    ? "bg-emerald-700 text-white"
                    : "bg-[#E8E4DB] hover:bg-[#dfd9ce] text-[#1F1D1A]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {completedFoundationIds.includes(activeTravelerGuide.id)
                    ? "Đã hoàn thành chuyên đề"
                    : "Đánh dấu hoàn thành"}
                </span>
              </button>
            </div>

            {/* Cultural Context Background */}
            <div className="bg-white border border-[#204a87]/20 rounded-2xl p-5 space-y-2">
              <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#204a87] block">
                Ý Nghĩa Văn Hóa & Nguồn Cội Tập Quán:
              </span>
              <p className="text-xs sm:text-sm font-serif text-[#1F1D1A]/85 leading-relaxed">
                {activeTravelerGuide.culturalBackground.vi}
              </p>
              {(langMode === "trilingual" || langMode === "en-vi") && (
                <p className="text-xs font-serif italic text-[#1F1D1A]/70 leading-relaxed pt-1.5 border-t border-[#1A1A1A]/5">
                  🇬🇧 {activeTravelerGuide.culturalBackground.en}
                </p>
              )}
              {(langMode === "trilingual" || langMode === "fr-vi") && (
                <p className="text-xs font-serif italic text-[#204a87]/80 leading-relaxed pt-1.5 border-t border-[#1A1A1A]/5">
                  🇫🇷 {activeTravelerGuide.culturalBackground.fr}
                </p>
              )}
            </div>

            {/* Rules of Respect Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#204a87]">
                <ShieldCheck className="w-4 h-4 text-[#204a87]" />
                <span>Những Quy Tắc Tôn Trọng Cần Biết (Rules of Respect):</span>
              </div>

              <div className="space-y-3">
                {activeTravelerGuide.rulesOfRespect.map((rule, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#204a87]/10 text-[#204a87] flex items-center justify-center font-bold text-xs shrink-0">
                          {idx + 1}
                        </span>
                        <h4 className="text-sm sm:text-base font-serif font-bold text-[#1F1D1A]">
                          {rule.titleVi}
                        </h4>
                      </div>
                      <span className="text-[9px] uppercase tracking-wider font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#A68966]/15 text-[#8C6D46] self-start sm:self-center">
                        {rule.importance}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-serif text-[#1F1D1A]/85 leading-relaxed pl-8">
                      {rule.descriptionVi}
                    </p>

                    {(langMode === "trilingual" || langMode === "en-vi") && (
                      <p className="text-xs font-serif italic text-[#1F1D1A]/70 leading-relaxed pl-8 pt-1 border-t border-[#1A1A1A]/5">
                        🇬🇧 {rule.descriptionEn}
                      </p>
                    )}

                    {(langMode === "trilingual" || langMode === "fr-vi") && (
                      <p className="text-xs font-serif italic text-[#204a87]/80 leading-relaxed pl-8 pt-1 border-t border-[#1A1A1A]/5">
                        🇫🇷 {rule.descriptionFr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Traveler Phrases if available */}
            {activeTravelerGuide.travelerPhrases && activeTravelerGuide.travelerPhrases.length > 0 && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#A68966]">
                  <Volume2 className="w-4 h-4 text-[#A68966]" />
                  <span>Mẫu Câu Du Khách Lịch Thiệp (Polite Traveler Expressions):</span>
                </div>

                <div className="space-y-3">
                  {activeTravelerGuide.travelerPhrases.map((phrase) => (
                    <div
                      key={phrase.id}
                      className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-mono font-bold text-[#204a87] bg-[#204a87]/10 px-2 py-0.5 rounded">
                          {phrase.contextUsage}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => playHospitalitySpeech(phrase.phraseEn, "uk")}
                            className="px-2.5 py-1 rounded-full text-xs bg-[#F5F2ED] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#F5F2ED] border border-[#1A1A1A]/10 transition flex items-center gap-1"
                          >
                            <Volume2 className="w-3 h-3" />
                            <span className="text-[10px] font-mono font-bold">🇬🇧 EN</span>
                          </button>
                          <button
                            onClick={() => playHospitalitySpeech(phrase.phraseFr, "fr")}
                            className="px-2.5 py-1 rounded-full text-xs bg-[#204a87]/10 hover:bg-[#204a87] text-[#204a87] hover:text-white border border-[#204a87]/30 transition flex items-center gap-1"
                          >
                            <Volume2 className="w-3 h-3" />
                            <span className="text-[10px] font-mono font-bold">🇫🇷 FR</span>
                          </button>
                        </div>
                      </div>

                      <p className="text-base font-serif italic font-bold text-[#1F1D1A]">
                        🇬🇧 "{phrase.phraseEn}"
                      </p>
                      <p className="text-sm font-serif italic text-[#1a2f4c]">
                        🇫🇷 "{phrase.phraseFr}"
                      </p>
                      <p className="text-xs font-serif text-[#8C6D46] font-medium pt-1 border-t border-[#1A1A1A]/5">
                        🇻🇳 {phrase.phraseVi}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TRACK 3: INTERACTIVE CULTURAL & VOCATIONAL QUIZ */}
      {/* ============================================================== */}
      {activeMainTab === "quiz" && (
        <div className="space-y-6">
          <div className="bg-[#FCFAF7] border border-[#1A1A1A]/12 rounded-3xl p-6 sm:p-9 shadow-sm space-y-6">
            <div className="border-b border-[#1A1A1A]/10 pb-4">
              <span className="text-[10px] uppercase tracking-[0.25em] font-mono font-bold text-[#A68966] block">
                Kiểm Tra Hiểu Biết & Tự Đánh Giá
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1D1A] mt-1">
                Bài Trắc Nghiệm Ứng Xử Văn Hóa & Nghiệp Vụ Cơ Bản
              </h2>
              <p className="text-xs sm:text-sm text-[#1F1D1A]/70 font-serif mt-1">
                Bộ câu hỏi trắc nghiệm thực tế giúp người mới đi làm và du khách củng cố sự tinh tế trong giao tiếp đa văn hóa.
              </p>
            </div>

            <div className="space-y-6">
              {CULTURAL_AND_BASIC_QUIZ.map((q, qIdx) => {
                const selectedOpt = quizAnswers[q.id];
                const isAnswered = selectedOpt !== undefined;
                const isCorrect = selectedOpt === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono font-bold text-[#A68966]">
                        Câu Hỏi {qIdx + 1 < 10 ? `0${qIdx + 1}` : qIdx + 1} • {q.targetGroup === "worker" ? "Nghiệp Vụ Người Mới" : "Văn Hóa Du Khách"}
                      </span>
                      {showQuizResults && isAnswered && (
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            isCorrect
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {isCorrect ? "✓ Chính Xác" : "✗ Chưa Đúng"}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-base font-serif font-bold text-[#1F1D1A]">
                      {q.questionVi}
                    </h4>

                    {(langMode === "trilingual" || langMode === "en-vi") && (
                      <p className="text-xs font-serif italic text-[#1F1D1A]/70">
                        🇬🇧 {q.questionEn}
                      </p>
                    )}

                    {/* Options list */}
                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        let optStyle =
                          "bg-[#FAF8F5] border-[#1A1A1A]/10 text-[#1F1D1A] hover:bg-[#EFEBE4]";

                        if (isChosen) {
                          optStyle = "bg-[#1F1D1A] text-white border-[#1F1D1A]";
                        }

                        if (showQuizResults) {
                          if (optIdx === q.correctIndex) {
                            optStyle =
                              "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-1 ring-emerald-500";
                          } else if (isChosen && !isCorrect) {
                            optStyle =
                              "bg-rose-50 border-rose-400 text-rose-950 line-through";
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectQuiz(q.id, optIdx)}
                            className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-serif transition flex items-start gap-2.5 ${optStyle}`}
                          >
                            <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <div className="space-y-0.5">
                              <div>{opt.textVi}</div>
                              {langMode === "trilingual" && (
                                <div className="text-[11px] opacity-75 italic">
                                  {opt.textEn}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {showQuizResults && (
                      <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#A68966]/20 text-xs text-[#1F1D1A]/85 mt-2">
                        <strong className="text-[#A68966] block text-[10px] uppercase tracking-wider mb-0.5">
                          Giải Thích Chuyên Gia:
                        </strong>
                        <span className="font-serif leading-relaxed">
                          {q.explanationVi}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quiz Action & Results Banner */}
            <div className="pt-4 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                {showQuizResults ? (
                  <div className="text-sm font-serif">
                    Kết quả của bạn:{" "}
                    <strong className="text-lg text-[#A68966]">
                      {correctQuizCount} / {CULTURAL_AND_BASIC_QUIZ.length}
                    </strong>{" "}
                    câu đúng.
                  </div>
                ) : (
                  <div className="text-xs text-[#1F1D1A]/60 font-serif italic">
                    Đã hoàn thành {Object.keys(quizAnswers).length} / {CULTURAL_AND_BASIC_QUIZ.length} câu hỏi.
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!showQuizResults ? (
                  <button
                    onClick={() => {
                      setShowQuizResults(true);
                      const pct = Math.round(
                        (correctQuizCount / CULTURAL_AND_BASIC_QUIZ.length) * 100
                      );
                      void recordQuizScore("foundation", pct);
                    }}
                    disabled={Object.keys(quizAnswers).length === 0}
                    className="px-5 py-2.5 rounded-xl bg-[#A68966] hover:bg-[#8e7454] disabled:opacity-40 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs"
                  >
                    Xem Kết Quả & Lưu Điểm Đám Mây
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setQuizAnswers({});
                      setShowQuizResults(false);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#1F1D1A] text-white font-bold text-xs uppercase tracking-wider transition shadow-xs"
                  >
                    Làm Lại Trắc Nghiệm
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
