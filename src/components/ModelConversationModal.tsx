import { useState } from "react";
import {
  CheckCircle2,
  Crown,
  Languages,
  Lightbulb,
  Plus,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { ThemedConversation, ThemedConversationTurn } from "../types";
import { playHospitalitySpeech } from "../utils/audioUtils";

interface ModelConversationModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversation?: ThemedConversation;
  onSelectPhrase?: (phrase: string) => void;
}

export function ModelConversationModal({
  isOpen,
  onClose,
  conversation,
  onSelectPhrase,
}: ModelConversationModalProps) {
  if (!isOpen || !conversation) return null;

  const [isBilingual, setIsBilingual] = useState(true);
  const [playingTurnId, setPlayingTurnId] = useState<string | null>(null);

  const handlePlayTurn = (turn: ThemedConversationTurn) => {
    setPlayingTurnId(turn.id);
    const voice = turn.audioVoice || (turn.speaker === "guest" ? "us" : "uk");
    playHospitalitySpeech(turn.textEn, voice);
  };

  return (
    <div
      id="modal-model-conversation"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="bg-[#FAF8F5] text-[#1A1A1A] w-full max-w-2xl max-h-[85vh] rounded-2xl border border-[#A68966]/40 shadow-xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#1A1A1A] text-[#F5F2ED] border-b border-[#A68966]/30 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] bg-[#A68966]/15 px-2 py-0.5 rounded border border-[#A68966]/30">
                5-Star Master Script
              </span>
              <span className="text-[10px] font-mono text-white/50">{conversation.difficulty}</span>
            </div>
            <h3 className="text-xl font-serif italic font-semibold text-[#F5F2ED]">
              {conversation.title}
            </h3>
            <p className="text-xs text-[#F5F2ED]/65 font-light">{conversation.vietnameseTitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBilingual(!isBilingual)}
              className={`px-2.5 py-1 rounded-lg text-xs border flex items-center gap-1.5 transition ${
                isBilingual
                  ? "bg-[#A68966] text-[#1A1A1A] font-bold border-[#A68966]"
                  : "bg-white/10 text-white/70 border-white/20 hover:text-white"
              }`}
              title="Bật/tắt song ngữ"
            >
              <Languages className="w-3.5 h-3.5" />
              <span className="text-[10px]">{isBilingual ? "Song Ngữ" : "English"}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#F5F2ED]/70 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Context box */}
          <div className="bg-[#E8E4DB]/50 border border-[#1A1A1A]/10 rounded-xl p-4 text-xs space-y-1 text-[#1A1A1A]/80 font-light">
            <p className="font-medium text-[#1A1A1A]">{conversation.context}</p>
            {isBilingual && <p className="text-[#1A1A1A]/60 italic">{conversation.vietnameseContext}</p>}
          </div>

          {/* Dialogue Turns */}
          <div className="space-y-3.5">
            {conversation.turns.map((turn) => {
              const isStaff = turn.speaker === "staff";
              const isPlaying = playingTurnId === turn.id;

              return (
                <div
                  key={turn.id}
                  className={`rounded-xl border p-4 transition ${
                    isStaff
                      ? "bg-white border-[#A68966]/40 shadow-2xs"
                      : "bg-[#F5F2ED] border-[#1A1A1A]/10"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-serif font-bold ${
                          isStaff
                            ? "bg-[#1A1A1A] text-[#A68966]"
                            : "bg-[#E8E4DB] text-[#1A1A1A]"
                        }`}
                      >
                        {isStaff ? <Crown className="w-3 h-3 text-[#A68966]" /> : turn.speakerName[0]}
                      </div>
                      <span className="text-xs font-bold font-serif italic text-[#1A1A1A]">
                        {turn.speakerName}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-[#1A1A1A]/50 bg-[#1A1A1A]/5 px-2 py-0.5 rounded-full">
                        {turn.speakerRole}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handlePlayTurn(turn)}
                        className={`p-1.5 rounded-full text-xs transition ${
                          isPlaying
                            ? "bg-[#A68966] text-white"
                            : "hover:bg-[#E8E4DB] text-[#1A1A1A]"
                        }`}
                        title="Nghe phát âm"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>

                      {isStaff && onSelectPhrase && (
                        <button
                          onClick={() => {
                            onSelectPhrase(turn.textEn);
                            onClose();
                          }}
                          className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] text-[10px] uppercase tracking-wider font-semibold transition"
                          title="Áp dụng câu này vào khung trả lời"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Dùng Câu Này</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm font-serif italic text-[#1A1A1A] leading-relaxed">
                    "{turn.textEn}"
                  </p>

                  {isBilingual && (
                    <p className="text-xs text-[#1A1A1A]/70 font-light mt-1 pt-1 border-t border-[#1A1A1A]/5">
                      {turn.textVi}
                    </p>
                  )}

                  {isStaff && turn.etiquetteTip && (
                    <div className="mt-2.5 pt-2 border-t border-[#A68966]/20 bg-[#FAF8F5] p-2.5 rounded-lg text-xs text-[#1A1A1A]/80 flex items-start gap-2">
                      <Lightbulb className="w-3.5 h-3.5 text-[#A68966] shrink-0 mt-0.5" />
                      <span className="font-light text-[11px] leading-relaxed">
                        <strong className="text-[#A68966] font-semibold">Forbes Craft: </strong>
                        {turn.etiquetteTip}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Key Takeaways */}
          {conversation.keyTakeaways && conversation.keyTakeaways.length > 0 && (
            <div className="p-4 bg-[#E8E4DB]/40 border border-[#1A1A1A]/10 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                <Sparkles className="w-3.5 h-3.5 text-[#A68966]" />
                <span>Tiêu Chuẩn Cốt Lõi</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#1A1A1A]/75 font-light">
                {conversation.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3 h-3 text-[#A68966] shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-[#1A1A1A]/10 flex items-center justify-between">
          <span className="text-[11px] text-[#1A1A1A]/50 italic">
            L'Éclat Academy • Chuẩn mực đàm thoại Forbes 5 sao
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] text-xs uppercase tracking-wider font-medium transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
