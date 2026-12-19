import { useState } from "react";
import {
  BedDouble,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  KeyRound,
  MessageSquare,
  Mic,
  ShieldAlert,
  Sparkles,
  UtensilsCrossed,
  Volume2,
  XCircle,
  Languages,
  Layers,
  Wine,
  Plane,
  Landmark,
  GraduationCap,
  Clock,
} from "lucide-react";
import { CURRICULUM_MODULES, CURRICULUM_TAXONOMY, getTaxonomySummary } from "../data/curriculumData";
import { CurriculumModule, Department, RoleplayScenario } from "../types";
import { playHospitalitySpeech } from "../utils/audioUtils";
import { ThemedConversationsSection } from "./ThemedConversationsSection";
import { TaxonomyModal } from "./TaxonomyModal";
import { SyllabusModal } from "./SyllabusModal";

interface CurriculumViewProps {
  onStartScenario: (scenario: RoleplayScenario) => void;
  onStartDrill: (drillId: string) => void;
  onGoToDictionary?: () => void;
}

const DEPARTMENT_ICONS: Record<string, any> = {
  KeyRound,
  Compass,
  UtensilsCrossed,
  Sparkles,
  ShieldAlert,
  BedDouble,
  Wine,
  Plane,
  Landmark,
};

export function CurriculumView({ onStartScenario, onStartDrill, onGoToDictionary }: CurriculumViewProps) {
  const [selectedDept, setSelectedDept] = useState<string>("ALL");
  const [selectedDivision, setSelectedDivision] = useState<string>("ALL");
  const [activeModuleId, setActiveModuleId] = useState<string>(CURRICULUM_MODULES[0].id);
  const [isTaxonomyModalOpen, setIsTaxonomyModalOpen] = useState<boolean>(false);
  const [isSyllabusModalOpen, setIsSyllabusModalOpen] = useState<boolean>(false);

  const summary = getTaxonomySummary();
  const allScenarios = CURRICULUM_MODULES.flatMap((m) => m.scenarios);

  const filteredModules = CURRICULUM_MODULES.filter((m) => {
    const matchesDept = selectedDept === "ALL" || m.department === selectedDept;
    const matchesDiv = selectedDivision === "ALL" || m.taxonomy?.division === selectedDivision;
    return matchesDept && matchesDiv;
  });

  const activeModule =
    CURRICULUM_MODULES.find((m) => m.id === activeModuleId) || CURRICULUM_MODULES[0];

  const IconComponent = DEPARTMENT_ICONS[activeModule.iconName] || BookOpen;

  return (
    <div className="space-y-8 pb-16">
      {/* Editorial Academy Hero Banner */}
      <div className="bg-[#1A1A1A] text-[#F5F2ED] border border-[#1A1A1A]/10 rounded-2xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#A68966]/40 text-[#A68966] text-[10px] uppercase tracking-[0.3em] font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#A68966]" />
            Forbes Travel Guide Standardized Protocol
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif italic leading-[1.1] text-[#F5F2ED] tracking-tight mb-4">
            The Elite Hospitality Curriculum
          </h1>
          <p className="text-[#F5F2ED]/75 text-sm sm:text-base leading-relaxed font-light">
            Chương trình đào tạo tiếng Anh dịch vụ khách sạn siêu sang 12 chuyên đề chuẩn hóa 36 giờ tiếp xúc giảng dạy (36 Contact Hours Teaching).
            Hoàn thiện khẩu hình phát âm chuẩn quốc tế, xóa bỏ thói quen dùng từ ngữ giao dịch phổ thông và làm chủ nghệ thuật phục vụ đỉnh cao.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              id="btn-open-syllabus-modal"
              onClick={() => setIsSyllabusModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#A68966] hover:bg-[#8C6D46] text-[#1A1A1A] font-bold text-xs uppercase tracking-[0.15em] transition shadow-xs"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Khung Đào Tạo 36 Giờ Tiếp Xúc (Syllabus)</span>
            </button>

            <button
              id="btn-open-taxonomy-modal"
              onClick={() => setIsTaxonomyModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F5F2ED] font-medium text-xs uppercase tracking-[0.15em] transition border border-white/20"
            >
              <Layers className="w-3.5 h-3.5 text-[#A68966]" />
              <span>Khung Phân Loại Taxonomy (5 Khối • 3 Cấp Độ)</span>
            </button>
            <span className="text-[11px] text-white/50 font-mono">
              12 JSON Modules • 36 Contact Hours
            </span>
          </div>
        </div>

        {/* Division & Department Filters */}
        <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-[#A68966] font-bold">
              Phân Loại Theo Khối Nghiệp Vụ (Divisions)
            </span>
            {selectedDivision !== "ALL" && (
              <button
                onClick={() => setSelectedDivision("ALL")}
                className="text-[10px] text-white/60 hover:text-white underline"
              >
                Đặt lại khối
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedDivision("ALL")}
              className={`px-3.5 py-1.5 rounded-lg text-[10px] uppercase tracking-[0.15em] font-medium transition ${
                selectedDivision === "ALL"
                  ? "bg-white text-[#1A1A1A] font-bold shadow-xs"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              Tất Cả Khối
            </button>
            {CURRICULUM_TAXONOMY.divisions.map((div) => (
              <button
                key={div.id}
                onClick={() => setSelectedDivision(div.name)}
                className={`px-3.5 py-1.5 rounded-lg text-[10px] uppercase tracking-[0.15em] font-medium transition ${
                  selectedDivision === div.name
                    ? "bg-[#A68966] text-[#1A1A1A] font-bold shadow-xs"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                {div.name}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedDept("ALL")}
              className={`px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-medium transition ${
                selectedDept === "ALL"
                  ? "bg-[#A68966] text-[#1A1A1A] font-bold"
                  : "border border-white/20 text-[#F5F2ED]/70 hover:border-white hover:text-white"
              }`}
            >
              Tất Cả Bộ Phận
            </button>
            {[
              "Front Office",
              "Concierge",
              "Food & Beverage",
              "Butler Service",
              "Guest Relations",
              "Housekeeping & Engineering",
              "Wellness & Spa",
              "MICE & Events",
              "Recreation & Golf",
            ].map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3 py-1.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-medium transition ${
                  selectedDept === dept
                    ? "bg-[#A68966] text-[#1A1A1A] font-bold"
                    : "border border-white/20 text-[#F5F2ED]/70 hover:border-white hover:text-white"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Module Selection Sidebar (Editorial Curriculum Path) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#1A1A1A]/60">
              Curriculum Modules ({filteredModules.length})
            </h2>
            <span className="text-[10px] uppercase tracking-widest text-[#A68966] font-semibold">
              Select Path
            </span>
          </div>

          <div className="space-y-3">
            {filteredModules.map((mod) => {
              const ModIcon = DEPARTMENT_ICONS[mod.iconName] || BookOpen;
              const isSelected = mod.id === activeModule.id;
              const formattedNumber = String(mod.number).padStart(2, "0");

              return (
                <div
                  key={mod.id}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`cursor-pointer rounded-xl p-4 sm:p-5 transition border ${
                    isSelected
                      ? "bg-white border-[#1A1A1A] shadow-xs relative pl-5 border-l-4 border-l-[#1A1A1A]"
                      : "bg-[#E8E4DB]/40 border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#E8E4DB]/70 hover:border-[#1A1A1A]/20"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex flex-col items-center">
                      <span
                        className={`text-[10px] font-mono font-bold mb-1 ${
                          isSelected ? "text-[#A68966]" : "text-[#1A1A1A]/40"
                        }`}
                      >
                        {formattedNumber}
                      </span>
                      <div
                        className={`p-2 rounded-lg ${
                          isSelected
                            ? "bg-[#1A1A1A] text-[#F5F2ED]"
                            : "bg-[#1A1A1A]/5 text-[#1A1A1A]/60"
                        }`}
                      >
                        <ModIcon className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966]">
                          {mod.department}
                        </span>
                        {mod.taxonomy?.competencyLevel && (
                          <span className="text-[9px] uppercase tracking-wider text-[#1A1A1A]/60 bg-[#1A1A1A]/5 px-2 py-0.5 rounded-full font-medium">
                            {mod.taxonomy.competencyLevel}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif italic text-base font-semibold text-[#1A1A1A] truncate mt-1">
                        {mod.title}
                      </h3>
                      {mod.titleFr && (
                        <div className="text-[11px] font-serif italic text-[#204a87] font-medium truncate">
                          🇫🇷 {mod.titleFr}
                        </div>
                      )}
                      {mod.titleVi && (
                        <div className="text-[11px] font-serif text-[#8C6D46] truncate">
                          🇻🇳 {mod.titleVi}
                        </div>
                      )}
                      <p className="text-xs text-[#1A1A1A]/60 line-clamp-2 mt-1 font-light leading-relaxed">
                        {mod.subtitle}
                      </p>
                      {mod.taxonomy?.division && (
                        <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#1A1A1A]/5">
                          <span className="text-[9px] text-[#A68966] font-mono">
                            {mod.taxonomy.division}
                          </span>
                          <span className="text-[9px] font-mono text-[#1A1A1A]/60 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5 text-[#A68966]" />
                            {mod.contactHours || 3}h Giảng Dạy
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Editorial Goal Card */}
          <div className="p-6 bg-[#E8E4DB] rounded-xl border border-[#1A1A1A]/10 space-y-2">
            <span className="text-[10px] uppercase tracking-widest block text-[#1A1A1A]/50 font-bold">
              Standard Compliance Benchmark
            </span>
            <div className="flex justify-between items-end">
              <span className="text-3xl font-serif italic text-[#1A1A1A]">94.8%</span>
              <span className="text-[10px] uppercase tracking-wider text-[#A68966] font-bold pb-1">
                Forbes 5-Star Target
              </span>
            </div>
            <div className="w-full h-[2px] bg-[#1A1A1A]/10 mt-2 relative">
              <div className="absolute h-full bg-[#1A1A1A] w-[94.8%]" />
            </div>
          </div>

          {/* Tourism & Hospitality Dictionary Spotlight */}
          {onGoToDictionary && (
            <div className="p-5 bg-white rounded-xl border border-[#1A1A1A]/10 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-[#A68966]">
                <Languages className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest font-bold">
                  Bilingual Lexicon
                </span>
              </div>
              <div>
                <h4 className="font-serif italic text-base text-[#1A1A1A]">
                  Từ Điển Thuật Ngữ Du Lịch Anh - Việt
                </h4>
                <p className="text-xs text-[#1A1A1A]/60 mt-1 font-light leading-relaxed">
                  Hơn 6 nhóm chuyên ngành: Khách sạn, Tour & Sightseeing, Ẩm thực, Vận chuyển, Di sản & VIP. Kèm phát âm IPA và mẹo phục vụ 5 sao.
                </p>
              </div>
              <button
                onClick={onGoToDictionary}
                className="w-full py-2 px-3 rounded-lg bg-[#F5F2ED] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#F5F2ED] border border-[#1A1A1A]/10 text-xs font-medium uppercase tracking-wider transition flex items-center justify-center gap-2"
              >
                <span>Mở Từ Điển</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Selected Module Detail Panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 sm:p-10 shadow-xs">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1A1A1A]/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[#1A1A1A] p-0.5 shrink-0">
                  <div className="w-full h-full rounded-full bg-[#1A1A1A] flex items-center justify-center text-[#F5F2ED]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#A68966]">
                      Module {String(activeModule.number).padStart(2, "0")} • {activeModule.department}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold bg-[#1A1A1A] text-[#F5F2ED] px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-[#A68966]/40">
                      <Clock className="w-2.5 h-2.5 text-[#A68966]" />
                      {activeModule.contactHours || 3} Giờ Tiếp Xúc (180 Phút)
                    </span>
                    {activeModule.taxonomy?.division && (
                      <span className="text-[9px] uppercase tracking-wider font-semibold bg-[#1A1A1A]/5 px-2 py-0.5 rounded-full text-[#1A1A1A]/70">
                        {activeModule.taxonomy.division}
                      </span>
                    )}
                    {activeModule.taxonomy?.competencyLevel && (
                      <span className="text-[9px] uppercase tracking-wider font-semibold bg-[#A68966]/15 text-[#8C6D46] px-2 py-0.5 rounded-full border border-[#A68966]/30">
                        {activeModule.taxonomy.competencyLevel}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif italic font-semibold text-[#1A1A1A] tracking-tight">
                    {activeModule.title}
                  </h2>
                  {activeModule.titleFr && (
                    <div className="text-sm font-serif italic text-[#204a87] font-semibold mt-0.5">
                      🇫🇷 {activeModule.titleFr}
                    </div>
                  )}
                  {activeModule.titleVi && (
                    <div className="text-xs font-serif text-[#8C6D46] font-semibold mt-0.5">
                      🇻🇳 {activeModule.titleVi}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                {activeModule.scenarios[0] && (
                  <button
                    onClick={() => onStartScenario(activeModule.scenarios[0])}
                    className="flex items-center gap-2 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-[#A68966] px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] transition-colors shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Launch Role-Play</span>
                  </button>
                )}
              </div>
            </div>

            {/* Description & Objectives */}
            <div className="py-6 space-y-4">
              <div className="space-y-1.5">
                <p className="text-[#1A1A1A]/85 text-sm sm:text-base leading-relaxed font-light">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#A68966] mr-1">🇬🇧 EN:</span>
                  {activeModule.description}
                </p>
                {activeModule.descriptionFr && (
                  <p className="text-[#1a2f4c] text-sm leading-relaxed font-medium italic pt-1 border-t border-[#1A1A1A]/5">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#204a87] mr-1">🇫🇷 FR:</span>
                    {activeModule.descriptionFr}
                  </p>
                )}
                {activeModule.descriptionVi && (
                  <p className="text-[#1A1A1A]/70 text-xs leading-relaxed pt-1 border-t border-[#1A1A1A]/5">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#8C6D46] mr-1">🇻🇳 VI:</span>
                    {activeModule.descriptionVi}
                  </p>
                )}
              </div>

              {/* Taxonomy Skills Matrix & Forbes Standards */}
              {activeModule.taxonomy && (
                <div className="bg-[#FAF8F5] border border-[#A68966]/30 rounded-xl p-4 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#A68966]/20 pb-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#A68966] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      Taxonomy Competency & Skill Tags
                    </span>
                    {activeModule.taxonomy.forbesStandards && (
                      <span className="text-[10px] font-mono text-[#1A1A1A]/60">
                        Forbes Standards: {activeModule.taxonomy.forbesStandards.join(" • ")}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModule.taxonomy.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] text-[11px] px-2.5 py-1 rounded-md font-medium shadow-2xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A]/50 mb-3">
                  Core Service Objectives
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeModule.objectives.map((obj, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 bg-[#E8E4DB]/40 border border-[#1A1A1A]/10 rounded-xl p-3.5 text-xs text-[#1A1A1A]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A68966] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Luxury Phrasing vs. Casual Slang to Avoid */}
            <div className="pt-6 border-t border-[#1A1A1A]/10">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A68966] block mb-1">
                    Editorial Standards
                  </span>
                  <h3 className="text-xl font-serif italic text-[#1A1A1A]">
                    The 5-Star Vocabulary Standard
                  </h3>
                </div>
                <span className="text-xs text-[#1A1A1A]/50 font-serif italic hidden sm:inline">
                  Diction & Cadence Calibration
                </span>
              </div>

              <div className="space-y-4">
                {activeModule.vocabulary.map((vocab) => (
                  <div
                    key={vocab.id}
                    className="rounded-xl border border-[#1A1A1A]/10 bg-[#F5F2ED]/50 p-5 hover:border-[#1A1A1A]/30 transition space-y-3.5"
                  >
                    {/* Elevated Phrasing vs Avoid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {/* Luxury Gold Standard */}
                      <div className="bg-white border border-[#A68966]/40 rounded-xl p-4 shadow-2xs space-y-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966] flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A68966]" />
                            5-Star Elevated Phrasing
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => playHospitalitySpeech(vocab.luxuryPhrase, "uk")}
                              className="p-1.5 rounded-full hover:bg-[#E8E4DB] text-[#1A1A1A] transition text-xs flex items-center gap-1"
                              title="Hear Luxury British Model Cadence"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span className="text-[9px] font-bold font-mono">🇬🇧 EN</span>
                            </button>
                            {vocab.luxuryPhraseFr && (
                              <button
                                onClick={() => playHospitalitySpeech(vocab.luxuryPhraseFr!, "fr")}
                                className="p-1.5 rounded-full hover:bg-[#204a87]/20 text-[#204a87] transition text-xs flex items-center gap-1"
                                title="Hear French Palace Model Cadence"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span className="text-[9px] font-bold font-mono">🇫🇷 FR</span>
                              </button>
                            )}
                          </div>
                        </div>

                        <div>
                          <p className="font-serif italic text-base font-semibold text-[#1A1A1A] leading-relaxed">
                            🇬🇧 "{vocab.luxuryPhrase}"
                          </p>
                          <p className="text-[11px] text-[#A68966] font-mono mt-0.5">
                            IPA: {vocab.phoneticIpa}
                          </p>
                        </div>

                        {vocab.luxuryPhraseFr && (
                          <div className="pt-1.5 border-t border-[#1A1A1A]/5">
                            <p className="font-serif italic text-sm font-semibold text-[#1a2f4c] leading-relaxed">
                              🇫🇷 "{vocab.luxuryPhraseFr}"
                            </p>
                            {vocab.phoneticIpaFr && (
                              <p className="text-[10px] text-[#204a87]/80 font-mono mt-0.5">
                                Phonétique: {vocab.phoneticIpaFr}
                              </p>
                            )}
                          </div>
                        )}

                        {vocab.luxuryPhraseVi && (
                          <div className="pt-1 border-t border-[#1A1A1A]/5">
                            <p className="text-xs font-serif text-[#8C6D46]">
                              🇻🇳 {vocab.luxuryPhraseVi}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Casual to Avoid */}
                      <div className="bg-[#E8E4DB]/40 border border-[#1A1A1A]/10 rounded-xl p-4 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/50 mb-1">
                          <XCircle className="w-3.5 h-3.5 text-[#1A1A1A]/40" />
                          Casual Vernacular to Eradicate
                        </div>
                        <p className="text-xs text-[#1A1A1A]/80 line-through decoration-[#1A1A1A]/40 font-mono">
                          🇬🇧 "{vocab.casualToAvoid}"
                        </p>
                        {vocab.casualToAvoidFr && (
                          <p className="text-xs text-rose-900/80 line-through font-mono">
                            🇫🇷 "{vocab.casualToAvoidFr}"
                          </p>
                        )}
                        <p className="text-[11px] text-[#1A1A1A]/70 mt-1 leading-relaxed italic">
                          {vocab.explanationVi || vocab.explanation}
                        </p>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#1A1A1A]/60 italic bg-white/70 p-3 rounded-lg border border-[#1A1A1A]/10">
                      <strong className="text-[#1A1A1A]/80">Context:</strong> {vocab.contextUsage}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Themed Exemplar Conversations */}
            <ThemedConversationsSection
              conversations={activeModule.conversations}
              allScenarios={allScenarios}
              onStartScenario={onStartScenario}
            />

            {/* Pronunciation Drills in this module */}
            <div className="mt-8 pt-6 border-t border-[#1A1A1A]/10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-serif italic text-[#1A1A1A]">
                    Phonetic & Pronunciation Drills
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/50 font-light mt-0.5">
                    Audio recording with gemini-3.5-transcribe and phonetic accuracy auditing.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeModule.pronunciationDrills.map((drill) => (
                  <div
                    key={drill.id}
                    className="border border-[#1A1A1A]/10 bg-[#E8E4DB]/20 rounded-xl p-4 flex flex-col justify-between hover:border-[#1A1A1A]/30 hover:bg-white transition"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-[#1A1A1A]">{drill.title}</span>
                        <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-[#1A1A1A]/20 text-[#1A1A1A]/70 font-semibold">
                          {drill.difficulty}
                        </span>
                      </div>
                      <p className="font-serif italic text-xs text-[#1A1A1A] my-2 leading-relaxed">
                        "{drill.targetPhrase}"
                      </p>
                      <p className="text-[11px] text-[#1A1A1A]/55 line-clamp-1">{drill.audioTip}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                      <button
                        onClick={() => playHospitalitySpeech(drill.targetPhrase, "uk")}
                        className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </button>
                      <button
                        onClick={() => onStartDrill(drill.id)}
                        className="flex items-center gap-1 text-xs font-semibold text-[#1A1A1A] hover:text-[#A68966] transition-colors"
                      >
                        <Mic className="w-3.5 h-3.5 text-[#A68966]" />
                        <span>Practice Drill</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Roleplay Scenarios for this module */}
            {activeModule.scenarios.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#1A1A1A]/10">
                <h3 className="text-xl font-serif italic text-[#1A1A1A] mb-3">
                  Simulation Scenarios
                </h3>
                <div className="space-y-3">
                  {activeModule.scenarios.map((sc) => (
                    <div
                      key={sc.id}
                      className="border border-[#1A1A1A]/10 rounded-xl p-5 bg-[#E8E4DB]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-serif italic font-bold text-[#1A1A1A]">
                            {sc.title}
                          </span>
                          <span className="text-[9px] uppercase tracking-widest font-semibold px-2 py-0.5 border border-[#1A1A1A]/20 rounded-full text-[#1A1A1A]/60">
                            {sc.difficulty}
                          </span>
                        </div>
                        <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
                          Guest: <strong className="font-medium text-[#1A1A1A]">{sc.guestName}</strong> ({sc.guestTitle}) —{" "}
                          {sc.situationContext}
                        </p>
                      </div>
                      <button
                        onClick={() => onStartScenario(sc)}
                        className="bg-[#1A1A1A] text-[#F5F2ED] hover:bg-[#A68966] px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-colors shadow-xs"
                      >
                        Enter Roleplay
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Taxonomy Framework Modal */}
      <TaxonomyModal
        isOpen={isTaxonomyModalOpen}
        onClose={() => setIsTaxonomyModalOpen(false)}
        onSelectDivision={(div) => setSelectedDivision(div)}
      />

      {/* 36 Contact Hours Teaching Syllabus Modal */}
      <SyllabusModal
        isOpen={isSyllabusModalOpen}
        onClose={() => setIsSyllabusModalOpen(false)}
        onSelectModule={(modId) => setActiveModuleId(modId)}
      />
    </div>
  );
}
