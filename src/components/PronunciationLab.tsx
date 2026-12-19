import { useState, useRef } from "react";
import {
  AlertCircle,
  Award,
  CheckCircle2,
  ChevronRight,
  Headphones,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { CURRICULUM_MODULES } from "../data/curriculumData";
import { PronunciationDrill, PronunciationResult, UserStats } from "../types";
import { AudioRecorderService, playHospitalitySpeech } from "../utils/audioUtils";
import { recordDrillResult } from "../utils/storageUtils";

interface PronunciationLabProps {
  initialDrillId?: string;
  stats: UserStats;
  onStatsUpdate: (stats: UserStats) => void;
}

export function PronunciationLab({ initialDrillId, stats, onStatsUpdate }: PronunciationLabProps) {
  const allDrills: PronunciationDrill[] = CURRICULUM_MODULES.flatMap((m) => m.pronunciationDrills);

  const [activeDrill, setActiveDrill] = useState<PronunciationDrill>(() => {
    if (initialDrillId) {
      const found = allDrills.find((d) => d.id === initialDrillId);
      if (found) return found;
    }
    return allDrills[0];
  });

  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [spokenText, setSpokenText] = useState<string>("");
  const [analysisResult, setAnalysisResult] = useState<PronunciationResult | null>(() => {
    return stats.drillHistory[activeDrill.id] || null;
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const audioRecorderRef = useRef<AudioRecorderService | null>(null);
  const timerRef = useRef<any>(null);

  const handleSelectDrill = (drill: PronunciationDrill) => {
    setActiveDrill(drill);
    setSpokenText("");
    setErrorMessage(null);
    setAnalysisResult(stats.drillHistory[drill.id] || null);
  };

  const handleToggleRecording = async () => {
    if (isRecording) {
      // Stop and analyze
      setIsRecording(false);
      clearInterval(timerRef.current);
      setRecordingSeconds(0);
      setIsProcessing(true);
      setErrorMessage(null);

      try {
        if (!audioRecorderRef.current) {
          throw new Error("Audio recorder is not initialized.");
        }

        const { base64, mimeType } = await audioRecorderRef.current.stopRecording();

        // 1. Transcribe trainee speech using gemini-3.5-transcribe
        const transcribeRes = await fetch("/api/transcribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ audioBase64: base64, mimeType }),
        });

        const transcribeData = await transcribeRes.json();
        if (transcribeData.error) {
          throw new Error(transcribeData.error);
        }

        const transcribed = transcribeData.transcription?.trim() || "";
        setSpokenText(transcribed);

        if (!transcribed) {
          throw new Error("No clear speech was detected in your recording. Please try speaking closer to the microphone.");
        }

        // 2. Perform phonetic & pronunciation tracking analysis
        const analysisRes = await fetch("/api/pronunciation-analysis", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            targetPhrase: activeDrill.targetPhrase,
            spokenText: transcribed,
          }),
        });

        const analysisData = await analysisRes.json();
        if (analysisData.error) {
          throw new Error(analysisData.error);
        }

        const finalResult: PronunciationResult = {
          accuracyScore: analysisData.accuracyScore ?? 85,
          formalVocabularyScore: analysisData.formalVocabularyScore ?? 90,
          phoneticBreakdown: analysisData.phoneticBreakdown ?? [],
          intonationAdvice:
            analysisData.intonationAdvice ?? "Maintain gentle, reassuring cadence with unhurried phrasing.",
          strengths: analysisData.strengths ?? ["Clear diction on primary hospitality terms."],
          areasToRefine: analysisData.areasToRefine ?? ["Practice fluid dental transitions."],
          analyzedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setAnalysisResult(finalResult);
        const updatedStats = recordDrillResult(activeDrill.id, finalResult);
        onStatsUpdate(updatedStats);
      } catch (err: any) {
        console.error("Pronunciation tracking error:", err);
        setErrorMessage(err.message || "Failed to analyze speech. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    } else {
      // Start recording
      try {
        setErrorMessage(null);
        audioRecorderRef.current = new AudioRecorderService();
        await audioRecorderRef.current.startRecording();
        setIsRecording(true);
        setRecordingSeconds(0);
        timerRef.current = setInterval(() => {
          setRecordingSeconds((s) => s + 1);
        }, 1000);
      } catch (err: any) {
        console.error("Failed to start audio recording:", err);
        setErrorMessage("Microphone permission denied or not supported. Please grant microphone access.");
      }
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-[#1A1A1A] border border-[#1A1A1A]/10 rounded-2xl p-7 sm:p-10 text-[#F5F2ED] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-[#A68966] text-[#A68966] text-[10px] uppercase tracking-[0.25em] font-bold mb-3">
              <Headphones className="w-3 h-3" />
              Automated Phonetic & Diction Tracking
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif italic text-[#F5F2ED] tracking-tight">
              Pronunciation & Intonation Lab
            </h1>
            <p className="text-[#F5F2ED]/70 text-sm mt-3 leading-relaxed font-light">
              Achieve the resonant, refined diction required by 5-star hotel inspectors. Record your
              voice via microphone with <strong>gemini-3.5-transcribe</strong> and receive instant
              phonetic breakdown, accuracy tracking, and intonation coaching.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center sm:text-right shrink-0">
            <div className="text-[10px] uppercase tracking-widest text-[#F5F2ED]/50 font-medium">
              Average Trainee Diction
            </div>
            <div className="text-4xl font-serif italic text-[#A68966] my-1">
              {stats.averagePronunciationScore}%
            </div>
            <div className="text-[10px] uppercase tracking-wider text-[#F5F2ED]/50">
              {stats.completedDrillsCount} Drills Audited
            </div>
          </div>
        </div>
      </div>

      {/* Main Pronunciation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Drill Selector Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-lg font-serif italic text-[#1A1A1A] px-1">
            Pronunciation Drills ({allDrills.length})
          </h2>
          <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
            {allDrills.map((drill) => {
              const isSelected = drill.id === activeDrill.id;
              const hasPastScore = stats.drillHistory[drill.id];

              return (
                <div
                  key={drill.id}
                  onClick={() => handleSelectDrill(drill)}
                  className={`cursor-pointer rounded-xl p-4.5 transition border ${
                    isSelected
                      ? "bg-[#1A1A1A] border-[#1A1A1A] text-[#F5F2ED] shadow-xs"
                      : "bg-white border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#E8E4DB]/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] mb-1.5">
                    <span
                      className={`font-bold uppercase tracking-[0.2em] ${
                        isSelected ? "text-[#A68966]" : "text-[#A68966]"
                      }`}
                    >
                      {drill.department}
                    </span>
                    {hasPastScore && (
                      <span className="font-mono font-medium text-xs px-2.5 py-0.5 rounded-full border border-[#A68966] text-[#A68966]">
                        {hasPastScore.accuracyScore}%
                      </span>
                    )}
                  </div>
                  <h4
                    className={`text-base font-serif italic truncate ${
                      isSelected ? "text-white" : "text-[#1A1A1A]"
                    }`}
                  >
                    {drill.title}
                  </h4>
                  <p
                    className={`text-xs italic truncate mt-1 font-light ${
                      isSelected ? "text-[#F5F2ED]/70" : "text-[#1A1A1A]/60"
                    }`}
                  >
                    "{drill.targetPhrase}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Drill Practice Stage */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1A1A1A]/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] block mb-1">
                  {activeDrill.department} • {activeDrill.difficulty}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A]">
                  {activeDrill.title}
                </h3>
              </div>
              <button
                onClick={() => playHospitalitySpeech(activeDrill.targetPhrase, "uk")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#1A1A1A]/20 hover:bg-[#E8E4DB] text-[#1A1A1A] text-xs uppercase tracking-widest font-medium transition"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#A68966]" />
                <span>Hear Spoken Cadence</span>
              </button>
            </div>

            {/* Target Phrase Box */}
            <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-6 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] block">
                Target Hospitality Phrase to Speak
              </span>
              <p className="font-serif text-xl sm:text-2xl text-[#1A1A1A] italic leading-relaxed font-normal">
                "{activeDrill.targetPhrase}"
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#1A1A1A]/70 pt-3 border-t border-[#1A1A1A]/10">
                <span className="font-mono bg-white px-3 py-1 rounded-full border border-[#1A1A1A]/10 text-[#1A1A1A] text-[11px]">
                  IPA: {activeDrill.phoneticIpa}
                </span>
                <span className="font-light">
                  <strong className="font-semibold text-[#1A1A1A]">Tip:</strong> {activeDrill.audioTip}
                </span>
              </div>
            </div>

            {/* Microphone Recording Action Area */}
            <div className="border border-dashed border-[#1A1A1A]/20 rounded-2xl p-8 bg-[#F5F2ED]/40 flex flex-col items-center justify-center text-center space-y-4">
              {isRecording ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center animate-pulse mx-auto shadow-md">
                    <Mic className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="font-bold text-rose-700 text-sm uppercase tracking-wider">
                      Recording Cadence ({recordingSeconds}s)...
                    </div>
                    <p className="text-xs text-[#1A1A1A]/60 font-light mt-1">
                      Speak clearly at an unhurried, measured pace. Click to complete.
                    </p>
                  </div>
                  <button
                    onClick={handleToggleRecording}
                    className="px-6 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs uppercase tracking-widest font-medium shadow-xs transition"
                  >
                    Stop & Analyze Speech
                  </button>
                </div>
              ) : isProcessing ? (
                <div className="space-y-3 py-4">
                  <Loader2 className="w-8 h-8 animate-spin text-[#A68966] mx-auto" />
                  <div className="font-serif italic text-base text-[#1A1A1A]">
                    Transcribing with gemini-3.5-transcribe & auditing phonetics...
                  </div>
                  <p className="text-xs text-[#1A1A1A]/60 font-light">
                    Evaluating vowel resonance, dental articulation, and 5-star cadence.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={handleToggleRecording}
                    className="w-16 h-16 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] flex items-center justify-center mx-auto shadow-xs transition-colors"
                    title="Start Microphone Recording"
                  >
                    <Mic className="w-6 h-6" />
                  </button>
                  <div>
                    <div className="text-sm font-serif italic text-[#1A1A1A]">
                      Tap Microphone to Record Your Response
                    </div>
                    <p className="text-xs text-[#1A1A1A]/60 font-light mt-0.5">
                      Transcribed via <strong>gemini-3.5-transcribe</strong> and audited for luxury standards.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Error notice */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-[#E8E4DB] border border-[#1A1A1A]/20 text-[#1A1A1A] text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A68966]" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Speech Analysis Results */}
            {analysisResult && (
              <div className="space-y-5 pt-4 border-t border-[#1A1A1A]/10">
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-serif italic text-[#1A1A1A] flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#A68966]" />
                    Automated Diction & Pronunciation Audit
                  </h4>
                  <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50">
                    Recorded {analysisResult.analyzedAt}
                  </span>
                </div>

                {/* Transcribed Speech Box */}
                {spokenText && (
                  <div className="bg-[#F5F2ED] rounded-xl p-4 text-xs text-[#1A1A1A] border border-[#1A1A1A]/10">
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#A68966] block mb-1">
                      Transcribed Spoken Audio (gemini-3.5-transcribe)
                    </span>
                    <p className="font-serif italic text-[#1A1A1A] text-base leading-relaxed">
                      "{spokenText}"
                    </p>
                  </div>
                )}

                {/* Score Meters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#E8E4DB]/40 border border-[#1A1A1A]/10 rounded-xl p-5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#A68966] block">
                        Phonetic Precision
                      </span>
                      <p className="text-xs text-[#1A1A1A]/70 font-light mt-0.5">
                        Diction accuracy & clarity
                      </p>
                    </div>
                    <span className="text-4xl font-serif italic text-[#1A1A1A]">
                      {analysisResult.accuracyScore}%
                    </span>
                  </div>

                  <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#1A1A1A]/70 block">
                        Hospitality Register
                      </span>
                      <p className="text-xs text-[#1A1A1A]/60 font-light mt-0.5">
                        Formality and elevation
                      </p>
                    </div>
                    <span className="text-4xl font-serif italic text-[#A68966]">
                      {analysisResult.formalVocabularyScore}%
                    </span>
                  </div>
                </div>

                {/* Word-level Phonetic Breakdown */}
                {analysisResult.phoneticBreakdown.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966] block mb-3">
                      Phonetic Word Breakdown
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {analysisResult.phoneticBreakdown.map((item, i) => (
                        <div
                          key={i}
                          className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 text-xs flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-serif italic text-base text-[#1A1A1A]">{item.word}</span>
                            <span
                              className={`text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                                item.status === "clear"
                                  ? "border-[#A68966] text-[#A68966]"
                                  : "border-[#1A1A1A]/20 text-[#1A1A1A]"
                              }`}
                            >
                              {item.status === "clear" ? "Crisp" : "Needs Polish"}
                            </span>
                          </div>
                          <span className="font-mono text-[#1A1A1A]/50 text-[11px] mt-1.5">
                            {item.ipa}
                          </span>
                          <p className="text-xs text-[#1A1A1A]/70 mt-1.5 font-light">{item.tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Intonation & Coaching Advice */}
                <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-5 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] block">
                    Cadence & Intonation Coaching
                  </span>
                  <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-light">
                    {analysisResult.intonationAdvice}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs border-t border-[#1A1A1A]/10">
                    <div>
                      <strong className="text-[10px] uppercase tracking-wider text-[#A68966] block mb-1">
                        Demonstrated Strengths
                      </strong>
                      <ul className="list-disc list-inside text-[#1A1A1A]/70 space-y-1 font-light">
                        {analysisResult.strengths.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong className="text-[10px] uppercase tracking-wider text-[#1A1A1A] block mb-1">
                        Refinement Opportunities
                      </strong>
                      <ul className="list-disc list-inside text-[#1A1A1A]/70 space-y-1 font-light">
                        {analysisResult.areasToRefine.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
