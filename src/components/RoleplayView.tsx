import { useState, useRef, useEffect } from "react";
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Crown,
  FastForward,
  Info,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  Zap,
} from "lucide-react";
import { CURRICULUM_MODULES } from "../data/curriculumData";
import { THEMED_CONVERSATIONS } from "../data/themedConversations";
import { ChatMessage, RoleplayScenario, TurnFeedback, UserStats } from "../types";
import { AudioRecorderService, playHospitalitySpeech } from "../utils/audioUtils";
import { recordScenarioLog } from "../utils/storageUtils";
import { ModelConversationModal } from "./ModelConversationModal";

interface RoleplayViewProps {
  initialScenario?: RoleplayScenario;
  onStatsUpdate: (stats: UserStats) => void;
  onGoToAssessment: () => void;
}

export function RoleplayView({ initialScenario, onStatsUpdate, onGoToAssessment }: RoleplayViewProps) {
  // Collect all scenarios
  const allScenarios = CURRICULUM_MODULES.flatMap((m) => m.scenarios);
  const [currentScenario, setCurrentScenario] = useState<RoleplayScenario>(
    initialScenario || allScenarios[0]
  );
  const [isModelConvModalOpen, setIsModelConvModalOpen] = useState(false);

  const allThemedConversations = Object.values(THEMED_CONVERSATIONS).flat();
  const matchingModelConversation =
    allThemedConversations.find((c) => c.recommendedScenarioId === currentScenario.id) ||
    allThemedConversations.find((c) =>
      c.title.toLowerCase().includes(currentScenario.department.toLowerCase())
    ) ||
    allThemedConversations[0];

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "initial-msg",
      sender: "guest",
      text: (initialScenario || allScenarios[0]).guestInitialMessage,
      timestamp: "Just now",
    },
  ]);

  const [guestMood, setGuestMood] = useState<string>(
    (initialScenario || allScenarios[0]).initialMood
  );

  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isAwaitingReply, setIsAwaitingReply] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [lastLatencyMs, setLastLatencyMs] = useState<number | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const audioRecorderRef = useRef<AudioRecorderService | null>(null);
  const timerRef = useRef<any>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAwaitingReply, isTranscribing]);

  // Reset when scenario changes
  const handleSelectScenario = (sc: RoleplayScenario) => {
    setCurrentScenario(sc);
    setGuestMood(sc.initialMood);
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: "guest",
        text: sc.guestInitialMessage,
        timestamp: "Just now",
      },
    ]);
    setErrorNotice(null);
  };

  // Start microphone recording
  const handleToggleRecording = async () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      clearInterval(timerRef.current);
      setRecordingSeconds(0);

      try {
        setIsTranscribing(true);
        setErrorNotice(null);

        if (!audioRecorderRef.current) {
          throw new Error("Audio recorder is not initialized.");
        }

        const { base64, mimeType } = await audioRecorderRef.current.stopRecording();

        // Call backend audio transcription with gemini-3.5-transcribe
        const res = await fetch("/api/transcribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ audioBase64: base64, mimeType }),
        });

        const data = await res.json();
        if (data.error) {
          throw new Error(data.error);
        }

        const transcribed = data.transcription || "";
        setInputText((prev) => (prev ? `${prev} ${transcribed}` : transcribed));
      } catch (err: any) {
        console.error("Transcription error:", err);
        setErrorNotice(
          "Microphone transcription note: " +
            (err.message || "Could not transcribe audio. You may also type your response directly.")
        );
      } finally {
        setIsTranscribing(false);
      }
    } else {
      // Start recording
      try {
        setErrorNotice(null);
        audioRecorderRef.current = new AudioRecorderService();
        await audioRecorderRef.current.startRecording();
        setIsRecording(true);
        setRecordingSeconds(0);
        timerRef.current = setInterval(() => {
          setRecordingSeconds((s) => s + 1);
        }, 1000);
      } catch (err: any) {
        console.error("Failed to start recording:", err);
        setErrorNotice(
          "Microphone access required. Please allow microphone permissions or type your response."
        );
      }
    }
  };

  // Submit trainee message
  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputText).trim();
    if (!textToSend || isAwaitingReply) return;

    setInputText("");
    setErrorNotice(null);

    const userMessage: ChatMessage = {
      id: `trainee-${Date.now()}`,
      sender: "trainee",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setIsAwaitingReply(true);

    const startTime = performance.now();

    try {
      // Call low-latency roleplay endpoint with gemini-3.1-flash-lite
      const response = await fetch("/api/roleplay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioTitle: currentScenario.title,
          guestPersona: currentScenario.guestPersona,
          guestMood: guestMood,
          department: currentScenario.department,
          conversationHistory: newHistory.map((m) => ({
            role: m.sender,
            text: m.text,
          })),
          traineeInput: textToSend,
        }),
      });

      const latency = Math.round(performance.now() - startTime);
      setLastLatencyMs(latency);

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Attach feedback to trainee message
      const feedback: TurnFeedback = {
        etiquetteScore: data.etiquetteScore ?? 88,
        luxuryRating: data.luxuryRating ?? "Refined & Courteous",
        critique: data.critique ?? "Polite delivery conforming to luxury protocol.",
        suggestedLuxuryAlternative:
          data.suggestedLuxuryAlternative ??
          "Certainly, allow me to handle this with the highest priority.",
        newGuestMood: data.newGuestMood ?? "Reassured",
      };

      const guestMessage: ChatMessage = {
        id: `guest-${Date.now()}`,
        sender: "guest",
        text: data.guestReply || "Thank you. I appreciate your prompt attention.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      // Update feedback on trainee message
      const updatedMessages = newHistory.map((m) =>
        m.id === userMessage.id ? { ...m, feedback } : m
      );
      const finalMessages = [...updatedMessages, guestMessage];

      setMessages(finalMessages);
      if (data.newGuestMood) {
        setGuestMood(data.newGuestMood);
      }

      // Persist to user stats
      const updatedStats = recordScenarioLog(currentScenario.id, finalMessages);
      onStatsUpdate(updatedStats);
    } catch (err: any) {
      console.error("Roleplay response error:", err);
      setErrorNotice("Could not retrieve AI guest response: " + err.message);
    } finally {
      setIsAwaitingReply(false);
    }
  };

  const handleResetScenario = () => {
    handleSelectScenario(currentScenario);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Scenario Control Bar */}
      <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] px-3 py-0.5 rounded-full border border-[#A68966] text-[#A68966]">
              {currentScenario.department}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
              Standard: {currentScenario.difficulty}
            </span>
            {lastLatencyMs && (
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-[#1A1A1A] bg-[#E8E4DB] px-2.5 py-0.5 rounded-full border border-[#1A1A1A]/10">
                <Zap className="w-3 h-3 text-[#A68966]" />
                {lastLatencyMs}ms (gemini-3.1-flash-lite)
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A]">
            {currentScenario.title}
          </h2>
        </div>

        {/* Scenario Switcher Dropdown */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              value={currentScenario.id}
              onChange={(e) => {
                const target = allScenarios.find((s) => s.id === e.target.value);
                if (target) handleSelectScenario(target);
              }}
              aria-label="Select role-play scenario"
              className="appearance-none bg-[#F5F2ED] border border-[#1A1A1A]/20 text-[#1A1A1A] text-xs font-serif italic py-2.5 pl-4 pr-9 rounded-full focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
            >
              {allScenarios.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.department}: {sc.title}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#1A1A1A]/50 absolute right-3.5 top-3 pointer-events-none" />
          </div>

          <button
            onClick={handleResetScenario}
            className="p-2.5 rounded-full border border-[#1A1A1A]/20 hover:bg-[#E8E4DB] text-[#1A1A1A] transition"
            title="Restart Scenario"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Simulation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Guest Profile & Context Dossier */}
        <div className="lg:col-span-4 space-y-4">
          {/* Guest Dossier Card */}
          <div className="bg-[#1A1A1A] border border-[#1A1A1A]/10 text-[#F5F2ED] rounded-2xl p-6 sm:p-7 shadow-xs">
            <div className="flex items-start gap-4 pb-5 border-b border-white/10">
              <div className="w-12 h-12 rounded-full border border-[#A68966] p-0.5 shrink-0">
                <div className="w-full h-full rounded-full bg-[#1A1A1A] border border-white/10 text-[#F5F2ED] font-serif italic font-bold text-xl flex items-center justify-center">
                  {currentScenario.guestName.charAt(0)}
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif italic text-xl text-[#F5F2ED] truncate">
                    {currentScenario.guestName}
                  </h3>
                  <Crown className="w-3.5 h-3.5 text-[#A68966] shrink-0" />
                </div>
                <p className="text-xs text-[#F5F2ED]/60 font-light mt-0.5">
                  {currentScenario.guestTitle}
                </p>
              </div>
            </div>

            {/* Current Guest Emotional State */}
            <div className="py-4 border-b border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5F2ED]/50 font-bold">
                  Guest Demeanor
                </span>
                <span className="font-serif italic text-xs text-[#A68966] px-3 py-0.5 rounded-full border border-[#A68966]/40">
                  {guestMood}
                </span>
              </div>
              <p className="text-xs text-[#F5F2ED]/75 font-light leading-relaxed italic">
                "{currentScenario.guestPersona}"
              </p>
            </div>

            {/* Situation Context */}
            <div className="py-4 border-b border-white/10 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#A68966] block">
                Situation Background
              </span>
              <p className="text-xs text-[#F5F2ED]/70 leading-relaxed font-light">
                {currentScenario.situationContext}
              </p>
            </div>

            {/* Recommended High-Stakes Vocabulary */}
            <div className="pt-4 space-y-2.5">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#F5F2ED]/50 block">
                Recommended 5-Star Phrasing
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentScenario.recommendedVocabulary.map((vocab, i) => (
                  <button
                    key={i}
                    onClick={() => setInputText((prev) => (prev ? `${prev} ${vocab}` : vocab))}
                    className="text-[11px] font-serif italic bg-white/5 hover:bg-white/15 text-[#F5F2ED] border border-white/10 px-3 py-1 rounded-full transition"
                  >
                    + {vocab}
                  </button>
                ))}
              </div>
            </div>

            {/* Themed Model Conversation Reference */}
            {matchingModelConversation && (
              <div className="pt-3 border-t border-white/10">
                <button
                  id="btn-view-model-conversation"
                  onClick={() => setIsModelConvModalOpen(true)}
                  className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-[#A68966] text-[#F5F2ED] text-xs font-serif italic border border-white/15 transition flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#A68966] group-hover:text-white" />
                    <span>Hội Thoại Mẫu (Model Conversation)</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded-full">
                    Xem Mẫu
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Quick AI Assessment Launch */}
          <div className="bg-[#E8E4DB] border border-[#1A1A1A]/10 rounded-2xl p-5 text-[#1A1A1A] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] block">
                Performance Evaluation
              </span>
              <p className="text-xs text-[#1A1A1A]/70 font-light mt-0.5">
                Generate audited Forbes 5-star report.
              </p>
            </div>
            <button
              onClick={onGoToAssessment}
              className="px-4 py-2 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-xs"
            >
              View Report
            </button>
          </div>
        </div>

        {/* Right Chat Stream & Input Area */}
        <div className="lg:col-span-8 flex flex-col h-[700px] bg-white border border-[#1A1A1A]/10 rounded-2xl shadow-xs overflow-hidden">
          {/* Simulation Header with Editorial Voice bars */}
          <div className="px-6 py-4 bg-[#F5F2ED]/70 border-b border-[#1A1A1A]/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#A68966]">
                Interactive Audio Session
              </span>
              <div className="flex items-center gap-1 h-4">
                <div className={`w-0.5 h-2 bg-[#1A1A1A] ${isRecording ? "animate-pulse h-4" : "opacity-30"}`} />
                <div className={`w-0.5 h-3.5 bg-[#A68966] ${isRecording ? "animate-pulse h-5" : "opacity-40"}`} />
                <div className={`w-0.5 h-4 bg-[#1A1A1A] ${isRecording ? "animate-pulse h-6" : "opacity-30"}`} />
                <div className={`w-0.5 h-2 bg-[#A68966] ${isRecording ? "animate-pulse h-3" : "opacity-20"}`} />
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3 h-3 text-[#A68966]" />
              Automated Feedback Active
            </span>
          </div>

          {/* Error Banner if any */}
          {errorNotice && (
            <div className="mx-6 mt-4 p-3.5 rounded-xl bg-[#E8E4DB] border border-[#1A1A1A]/20 text-[#1A1A1A] text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A68966]" />
              <span>{errorNotice}</span>
            </div>
          )}

          {/* Conversation Stream */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg) => {
              const isTrainee = msg.sender === "trainee";

              return (
                <div key={msg.id} className="space-y-3">
                  <div className={`flex items-start gap-3.5 ${isTrainee ? "flex-row-reverse" : ""}`}>
                    {/* Avatar */}
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-serif text-xs font-bold shrink-0 border ${
                        isTrainee
                          ? "bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]"
                          : "bg-[#E8E4DB] text-[#1A1A1A] border-[#1A1A1A]/20"
                      }`}
                    >
                      {isTrainee ? "Staff" : currentScenario.guestName.charAt(0)}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`max-w-[82%] rounded-2xl p-5 shadow-2xs ${
                        isTrainee
                          ? "bg-[#1A1A1A] text-[#F5F2ED] rounded-tr-none"
                          : "bg-[#E8E4DB]/40 text-[#1A1A1A] border border-[#1A1A1A]/10 rounded-tl-none"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                            isTrainee ? "text-[#A68966]" : "text-[#1A1A1A]/70"
                          }`}
                        >
                          {isTrainee ? "Hotel Personnel (You)" : currentScenario.guestName}
                        </span>
                        <span className="text-[10px] opacity-40 font-mono">{msg.timestamp}</span>
                      </div>
                      <p className="text-sm font-sans leading-relaxed font-light">{msg.text}</p>

                      {/* Guest Speech Audio Playback */}
                      {!isTrainee && (
                        <button
                          onClick={() => playHospitalitySpeech(msg.text, "uk")}
                          className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#1A1A1A]/70 hover:text-[#1A1A1A] font-medium pt-1.5 border-t border-[#1A1A1A]/10"
                          title="Listen to Guest Audio"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#A68966]" />
                          Hear Spoken Cadence
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Automated Turn Feedback Card for Trainee Responses */}
                  {isTrainee && msg.feedback && (
                    <div className="max-w-[82%] ml-auto bg-[#F5F2ED] border border-[#A68966]/40 rounded-xl p-4.5 space-y-2.5 text-[#1A1A1A]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Award className="w-3.5 h-3.5 text-[#A68966]" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966]">
                            Automated Service Feedback
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#1A1A1A]/20 font-medium text-[#1A1A1A]">
                            {msg.feedback.luxuryRating}
                          </span>
                          <span className="text-xs font-mono font-bold text-[#1A1A1A]">
                            {msg.feedback.etiquetteScore}/100
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-light">
                        <strong className="font-semibold text-[#1A1A1A]">Critique:</strong> {msg.feedback.critique}
                      </p>

                      <div className="bg-white p-3 rounded-lg border border-[#1A1A1A]/10 text-xs">
                        <span className="font-bold text-[#A68966] uppercase tracking-[0.2em] text-[9px] block mb-1">
                          5-Star Suggested Phrasing:
                        </span>
                        <p className="font-serif italic text-sm text-[#1A1A1A] leading-relaxed">
                          "{msg.feedback.suggestedLuxuryAlternative}"
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Low-latency typing loader */}
            {isAwaitingReply && (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E8E4DB] text-[#1A1A1A] flex items-center justify-center font-serif italic text-sm border border-[#1A1A1A]/20">
                  {currentScenario.guestName.charAt(0)}
                </div>
                <div className="bg-[#E8E4DB]/40 border border-[#1A1A1A]/10 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-2 text-xs text-[#1A1A1A]/70">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#A68966]" />
                  <span className="font-serif italic">{currentScenario.guestName} is formulating response...</span>
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Trainee Input Section */}
          <div className="p-4 sm:p-5 bg-[#F5F2ED]/60 border-t border-[#1A1A1A]/10 space-y-3">
            {/* Quick Inspiration Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] pb-1">
              <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold whitespace-nowrap">
                Starters:
              </span>
              <button
                onClick={() =>
                  setInputText(
                    "Certainly, allow me to attend to this matter personally with the utmost urgency."
                  )
                }
                className="px-3 py-1 bg-white hover:bg-[#E8E4DB] text-[#1A1A1A] rounded-full border border-[#1A1A1A]/15 whitespace-nowrap transition font-serif italic text-xs"
              >
                "Certainly, allow me..."
              </button>
              <button
                onClick={() =>
                  setInputText(
                    "It is our absolute privilege to welcome you; please allow me to escort you."
                  )
                }
                className="px-3 py-1 bg-white hover:bg-[#E8E4DB] text-[#1A1A1A] rounded-full border border-[#1A1A1A]/15 whitespace-nowrap transition font-serif italic text-xs"
              >
                "It is our absolute privilege..."
              </button>
              <button
                onClick={() =>
                  setInputText(
                    "I completely appreciate how frustrating this delay is, and I am taking direct ownership."
                  )
                }
                className="px-3 py-1 bg-white hover:bg-[#E8E4DB] text-[#1A1A1A] rounded-full border border-[#1A1A1A]/15 whitespace-nowrap transition font-serif italic text-xs"
              >
                "I completely appreciate..."
              </button>
            </div>

            {/* Input & Microphone Bar */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Microphone Toggle Button */}
              <button
                onClick={handleToggleRecording}
                disabled={isTranscribing || isAwaitingReply}
                className={`px-5 py-3 rounded-full flex items-center gap-2 font-medium text-xs uppercase tracking-[0.15em] transition shadow-xs ${
                  isRecording
                    ? "bg-rose-600 hover:bg-rose-700 text-white animate-pulse"
                    : isTranscribing
                    ? "bg-[#E8E4DB] text-[#1A1A1A] cursor-wait"
                    : "bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED]"
                }`}
                title={
                  isRecording
                    ? "Stop recording & transcribe with gemini-3.5-transcribe"
                    : "Speak with Microphone (gemini-3.5-transcribe)"
                }
              >
                {isRecording ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    <span>Stop ({recordingSeconds}s)</span>
                  </>
                ) : isTranscribing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#A68966]" />
                    <span>Transcribing...</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-[#A68966]" />
                    <span className="hidden sm:inline">Record</span>
                  </>
                )}
              </button>

              {/* Text Input */}
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Speak via microphone or articulate your luxury hospitality response..."
                disabled={isAwaitingReply}
                className="flex-1 bg-white border border-[#1A1A1A]/20 rounded-full px-5 py-3 text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A] focus:ring-1 focus:ring-[#1A1A1A]"
              />

              {/* Send Button */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isAwaitingReply}
                className="px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] disabled:opacity-30 disabled:hover:bg-[#1A1A1A] text-[#F5F2ED] text-xs uppercase tracking-[0.2em] font-medium flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 px-2 gap-1">
              <span>
                Speech: <strong className="text-[#1A1A1A]">gemini-3.5-transcribe</strong>
              </span>
              <span>
                Dialogue Engine: <strong className="text-[#1A1A1A]">gemini-3.1-flash-lite</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Model Conversation Reference Modal */}
      <ModelConversationModal
        isOpen={isModelConvModalOpen}
        onClose={() => setIsModelConvModalOpen(false)}
        conversation={matchingModelConversation}
        onSelectPhrase={(phrase) => {
          setInputText((prev) => (prev ? `${prev} ${phrase}` : phrase));
        }}
      />
    </div>
  );
}
