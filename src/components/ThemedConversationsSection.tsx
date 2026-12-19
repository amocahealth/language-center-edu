import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Crown,
  Headphones,
  Languages,
  Lightbulb,
  MessageSquare,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from "lucide-react";
import { RoleplayScenario, ThemedConversation, ThemedConversationTurn } from "../types";
import { playHospitalitySpeech } from "../utils/audioUtils";

interface ThemedConversationsSectionProps {
  conversations?: ThemedConversation[];
  allScenarios: RoleplayScenario[];
  onStartScenario?: (scenario: RoleplayScenario) => void;
}

export function ThemedConversationsSection({
  conversations,
  allScenarios,
  onStartScenario,
}: ThemedConversationsSectionProps) {
  if (!conversations || conversations.length === 0) {
    return null;
  }

  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id || "");
  const [langMode, setLangMode] = useState<"trilingual" | "en-vi" | "fr-vi" | "en" | "fr">("trilingual");
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState<number | null>(null);

  // Sync if conversations list updates
  useEffect(() => {
    if (conversations.length > 0 && !conversations.some((c) => c.id === activeConvId)) {
      setActiveConvId(conversations[0].id);
      stopAutoPlay();
    }
  }, [conversations, activeConvId]);

  const activeConversation =
    conversations.find((c) => c.id === activeConvId) || conversations[0];

  // Stop auto-play on unmount or conversation change
  const autoPlayTimerRef = useRef<any>(null);

  const stopAutoPlay = () => {
    if (autoPlayTimerRef.current) {
      clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAll(false);
    setCurrentPlayingIndex(null);
  };

  useEffect(() => {
    return () => {
      stopAutoPlay();
    };
  }, []);

  // Play a single turn (supports en or fr)
  const handlePlayTurn = (turn: ThemedConversationTurn, index?: number, lang: "en" | "fr" = "en") => {
    if (index !== undefined) {
      setCurrentPlayingIndex(index);
    }
    if (lang === "fr" && turn.textFr) {
      playHospitalitySpeech(turn.textFr, "fr");
    } else {
      const voice = turn.audioVoice === "fr" ? "uk" : (turn.audioVoice || (turn.speaker === "guest" ? "us" : "uk"));
      playHospitalitySpeech(turn.textEn, voice);
    }
  };

  // Auto-play through all turns with realistic pauses
  const handleToggleAutoPlay = () => {
    if (isPlayingAll) {
      stopAutoPlay();
      return;
    }

    if (!activeConversation || activeConversation.turns.length === 0) return;

    setIsPlayingAll(true);
    let step = 0;

    const playNextStep = () => {
      if (step >= activeConversation.turns.length) {
        stopAutoPlay();
        return;
      }

      const turn = activeConversation.turns[step];
      setCurrentPlayingIndex(step);
      if (langMode === "fr" || langMode === "fr-vi") {
        if (turn.textFr) {
          playHospitalitySpeech(turn.textFr, "fr");
        } else {
          playHospitalitySpeech(turn.textEn, "uk");
        }
      } else {
        const voice = turn.audioVoice === "fr" ? "uk" : (turn.audioVoice || (turn.speaker === "guest" ? "us" : "uk"));
        playHospitalitySpeech(turn.textEn, voice);
      }

      // Estimate duration based on word count + delay (approx 160 words per minute)
      const textToMeasure = (langMode === "fr" && turn.textFr) ? turn.textFr : turn.textEn;
      const wordCount = textToMeasure.split(/\s+/).length;
      const durationMs = Math.max(2500, (wordCount / 2.5) * 1000 + 1200);

      step++;
      autoPlayTimerRef.current = setTimeout(playNextStep, durationMs);
    };

    playNextStep();
  };

  // Find linked scenario if trainee wants to practice in roleplay
  const linkedScenario =
    allScenarios.find((s) => s.id === activeConversation.recommendedScenarioId) ||
    allScenarios.find((s) => s.department === allScenarios[0]?.department) ||
    allScenarios[0];

  return (
    <div id="themed-conversations-section" className="pt-8 border-t border-[#1A1A1A]/10 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-[#A68966]/40 text-[#A68966] text-[10px] uppercase tracking-[0.25em] font-bold mb-1.5">
            <MessageSquare className="w-3 h-3 text-[#A68966]" />
            5-Star Exemplar Dialogue Scripts
          </div>
          <h3 className="text-xl sm:text-2xl font-serif italic font-semibold text-[#1A1A1A]">
            Hội Thoại Tình Huống Mẫu Chuẩn Forbes
          </h3>
          <p className="text-xs text-[#1A1A1A]/60 font-light mt-0.5">
            Mô hình đối thoại thực tế giữa khách thượng lưu và nhân sự khách sạn 5 sao, kèm giải mã kỹ thuật giao tiếp và phát âm.
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {/* Language Track Selector */}
          <div className="inline-flex rounded-xl bg-[#E8E4DB]/50 p-1 border border-[#1A1A1A]/10 text-xs">
            <button
              onClick={() => setLangMode("trilingual")}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                langMode === "trilingual"
                  ? "bg-[#1A1A1A] text-[#F5F2ED] shadow-xs"
                  : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
              }`}
            >
              Tam Ngữ (Trilingual)
            </button>
            <button
              onClick={() => setLangMode("en-vi")}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                langMode === "en-vi"
                  ? "bg-[#1A1A1A] text-[#F5F2ED] shadow-xs"
                  : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
              }`}
            >
              Anh • Việt
            </button>
            <button
              onClick={() => setLangMode("fr-vi")}
              className={`px-2.5 py-1 rounded-lg font-medium transition flex items-center gap-1 ${
                langMode === "fr-vi"
                  ? "bg-[#204a87] text-white shadow-xs"
                  : "text-[#204a87] hover:bg-[#204a87]/10"
              }`}
            >
              <span>🇫🇷</span>
              <span>Pháp • Việt</span>
            </button>
          </div>

          {/* Auto-Play Conversation */}
          <button
            id="btn-autoplay-conversation"
            onClick={handleToggleAutoPlay}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition ${
              isPlayingAll
                ? "bg-[#A68966] text-white border-[#A68966] shadow-xs"
                : "bg-white text-[#1A1A1A] border-[#1A1A1A]/20 hover:bg-[#E8E4DB]/50"
            }`}
            title="Tự động phát toàn bộ bài hội thoại từ đầu đến cuối"
          >
            {isPlayingAll ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span className="text-[11px] uppercase tracking-wider font-semibold">Tạm dừng</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current text-[#A68966]" />
                <span className="text-[11px] uppercase tracking-wider font-semibold">Nghe Cả Bài</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Conversation Tabs if multiple */}
      {conversations.length > 1 && (
        <div className="flex flex-wrap gap-2 border-b border-[#1A1A1A]/10 pb-3">
          {conversations.map((conv, idx) => {
            const isActive = conv.id === activeConversation.id;
            return (
              <button
                key={conv.id}
                id={`tab-conversation-${conv.id}`}
                onClick={() => {
                  stopAutoPlay();
                  setActiveConvId(conv.id);
                }}
                className={`px-4 py-2 rounded-xl text-left transition border ${
                  isActive
                    ? "bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A] shadow-xs"
                    : "bg-white/80 text-[#1A1A1A]/80 border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30"
                }`}
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A68966] font-bold">
                    Case 0{idx + 1}
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded font-semibold ${
                      isActive ? "bg-white/15 text-white" : "bg-[#1A1A1A]/5 text-[#1A1A1A]/60"
                    }`}
                  >
                    {conv.difficulty}
                  </span>
                </div>
                <div className="text-xs font-serif italic font-semibold line-clamp-1">
                  {conv.title}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Conversation Context Banner */}
      <div className="bg-[#FAF8F5] border border-[#A68966]/30 rounded-2xl p-5 sm:p-6 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#A68966]/20 pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] block mb-1">
              Bối Cảnh Tình Huống • {activeConversation.difficulty}
            </span>
            <h4 className="text-lg sm:text-xl font-serif italic font-bold text-[#1A1A1A]">
              {activeConversation.title}
            </h4>
            <p className="text-xs text-[#1A1A1A]/70 italic mt-0.5">
              {activeConversation.vietnameseTitle}
            </p>
          </div>

          {onStartScenario && linkedScenario && (
            <button
              id="btn-launch-roleplay-from-conv"
              onClick={() => onStartScenario(linkedScenario)}
              className="flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition shadow-xs self-start sm:self-auto shrink-0"
            >
              <Headphones className="w-3.5 h-3.5 text-[#A68966]" />
              <span>Thực Hành Với Voice AI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Narrative Scenario Description */}
        <div className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-light space-y-1">
          <p className="font-medium text-[#1A1A1A]">🇬🇧 {activeConversation.context}</p>
          {(langMode === "trilingual" || langMode === "en-vi" || langMode === "fr-vi") && (
            <p className="text-[#1A1A1A]/70 italic">🇻🇳 {activeConversation.vietnameseContext}</p>
          )}
        </div>

        {/* Persona & Learning Focus Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
          <div className="bg-white/80 border border-[#1A1A1A]/10 rounded-xl p-3">
            <span className="text-[10px] uppercase tracking-wider text-[#A68966] font-bold block mb-1">
              Hồ Sơ Khách Hàng (Guest Persona)
            </span>
            <p className="text-[#1A1A1A]/85 font-light leading-relaxed">
              {activeConversation.guestPersona}
            </p>
          </div>
          <div className="bg-white/80 border border-[#1A1A1A]/10 rounded-xl p-3">
            <span className="text-[10px] uppercase tracking-wider text-[#A68966] font-bold block mb-1">
              Trọng Tâm Huấn Luyện (Learning Focus)
            </span>
            <p className="text-[#1A1A1A]/85 font-light leading-relaxed">
              {activeConversation.learningFocus}
            </p>
          </div>
        </div>
      </div>

      {/* Alternating Turns Dialogue Stream */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between text-xs text-[#1A1A1A]/60 px-1">
          <span className="uppercase tracking-widest text-[10px] font-bold">
            Trình Tự Đối Thoại ({activeConversation.turns.length} lượt thoại)
          </span>
          <span className="text-[10px] italic">Bấm biểu tượng loa để nghe phát âm mẫu</span>
        </div>

        {activeConversation.turns.map((turn, index) => {
          const isStaff = turn.speaker === "staff";
          const isCurrentlyPlaying = currentPlayingIndex === index;

          return (
            <div
              key={turn.id}
              id={`dialogue-turn-${turn.id}`}
              className={`rounded-2xl border transition-all duration-300 p-4 sm:p-5 ${
                isCurrentlyPlaying
                  ? "ring-2 ring-[#A68966] shadow-sm bg-white"
                  : isStaff
                  ? "bg-white border-[#A68966]/40 shadow-2xs"
                  : "bg-[#F5F2ED]/60 border-[#1A1A1A]/10"
              }`}
            >
              {/* Turn Speaker Header */}
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-serif font-bold shrink-0 ${
                      isStaff
                        ? "bg-[#1A1A1A] text-[#A68966] border border-[#A68966]"
                        : "bg-[#E8E4DB] text-[#1A1A1A] border border-[#1A1A1A]/20"
                    }`}
                  >
                    {isStaff ? <Crown className="w-3.5 h-3.5 text-[#A68966]" /> : turn.speakerName[0]}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-serif italic font-bold text-[#1A1A1A]">
                        {turn.speakerName}
                      </span>
                      <span
                        className={`text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                          isStaff
                            ? "bg-[#A68966]/15 text-[#8C6D46] border border-[#A68966]/30 font-bold"
                            : "bg-[#1A1A1A]/5 text-[#1A1A1A]/60"
                        }`}
                      >
                        {turn.speakerRole}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Audio Buttons (EN & FR) */}
                <div className="flex items-center gap-1.5">
                  <button
                    id={`btn-play-turn-en-${turn.id}`}
                    onClick={() => handlePlayTurn(turn, index, "en")}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs transition border ${
                      isCurrentlyPlaying && langMode !== "fr"
                        ? "bg-[#A68966] text-white border-[#A68966]"
                        : "bg-[#F5F2ED] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#F5F2ED] border-[#1A1A1A]/15"
                    }`}
                    title="Nghe phát âm tiếng Anh chuẩn"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="text-[10px] uppercase font-bold tracking-wider hidden sm:inline">
                      🇬🇧 EN
                    </span>
                  </button>

                  {turn.textFr && (
                    <button
                      id={`btn-play-turn-fr-${turn.id}`}
                      onClick={() => handlePlayTurn(turn, index, "fr")}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs transition border ${
                        isCurrentlyPlaying && (langMode === "fr" || langMode === "fr-vi")
                          ? "bg-[#204a87] text-white border-[#204a87]"
                          : "bg-[#204a87]/10 hover:bg-[#204a87] text-[#204a87] hover:text-white border-[#204a87]/30"
                      }`}
                      title="Nghe phát âm tiếng Pháp chuẩn"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span className="text-[10px] uppercase font-bold tracking-wider hidden sm:inline">
                        🇫🇷 FR
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Turn Dialogue Content */}
              <div className="space-y-2.5">
                {/* English Text */}
                {(langMode === "trilingual" || langMode === "en-vi" || langMode === "en") && (
                  <div>
                    <div className="text-[10px] uppercase tracking-wider font-mono text-[#A68966] font-bold flex items-center gap-1 mb-0.5">
                      <span>🇬🇧</span>
                      <span>English 5-Star Protocol</span>
                    </div>
                    <p className="text-sm sm:text-base font-serif italic text-[#1A1A1A] leading-relaxed pl-1">
                      "{turn.textEn}"
                    </p>
                  </div>
                )}

                {/* French Text */}
                {(langMode === "trilingual" || langMode === "fr-vi" || langMode === "fr") && turn.textFr && (
                  <div className="pt-1.5 border-t border-[#1A1A1A]/5">
                    <div className="text-[10px] uppercase tracking-wider font-mono text-[#204a87] font-bold flex items-center gap-1 mb-0.5">
                      <span>🇫🇷</span>
                      <span>Français Hôtelier & Protocole de Palace</span>
                    </div>
                    <p className="text-sm sm:text-base font-serif italic text-[#1a2f4c] leading-relaxed pl-1 font-medium">
                      "{turn.textFr}"
                    </p>
                    {turn.phoneticIpaFr && (
                      <div className="text-[11px] font-mono text-[#204a87]/80 pl-1 pt-0.5">
                        Phonétique: {turn.phoneticIpaFr}
                      </div>
                    )}
                  </div>
                )}

                {/* Vietnamese Translation */}
                {(langMode === "trilingual" || langMode === "en-vi" || langMode === "fr-vi") && (
                  <div className="pt-1 border-t border-[#1A1A1A]/5">
                    <div className="text-[10px] uppercase tracking-wider font-mono text-[#8C6D46] font-bold flex items-center gap-1 mb-0.5">
                      <span>🇻🇳</span>
                      <span>Bản Dịch Tiếng Việt</span>
                    </div>
                    <p className="text-xs text-[#1A1A1A]/80 font-light leading-relaxed pl-1">
                      {turn.textVi}
                    </p>
                  </div>
                )}

                {/* Staff Phonetic IPA & Etiquette Note */}
                {isStaff && (
                  <div className="mt-3 pt-2.5 border-t border-[#A68966]/20 space-y-2">
                    {turn.phoneticIpa && (langMode === "trilingual" || langMode === "en-vi" || langMode === "en") && (
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#A68966]">
                        <span className="text-[9px] uppercase tracking-widest font-sans font-bold bg-[#A68966]/10 px-1.5 py-0.5 rounded">
                          English IPA
                        </span>
                        <span>{turn.phoneticIpa}</span>
                      </div>
                    )}

                    {turn.etiquetteTip && (
                      <div className="bg-[#FAF8F5] border border-[#A68966]/30 rounded-xl p-3 text-xs text-[#1A1A1A]/85 flex items-start gap-2.5">
                        <Lightbulb className="w-4 h-4 text-[#A68966] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[10px] uppercase tracking-wider text-[#A68966] block mb-0.5">
                            Forbes 5-Star Craft & Rationale
                          </span>
                          <span className="font-light leading-relaxed text-[#1A1A1A]/80">
                            {turn.etiquetteTip}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Key Takeaways Card */}
      {activeConversation.keyTakeaways && activeConversation.keyTakeaways.length > 0 && (
        <div className="bg-[#E8E4DB]/40 border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A68966]" />
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
              Quy Tắc Vàng Cần Khắc Ghi (5-Star Golden Protocols)
            </h5>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeConversation.keyTakeaways.map((takeaway, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-3.5 border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/85 flex items-start gap-2 shadow-2xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A68966] shrink-0 mt-0.5" />
                <span className="leading-relaxed font-light">{takeaway}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
