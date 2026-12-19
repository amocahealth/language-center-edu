import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileCode2,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { CURRICULUM_TAXONOMY, getTaxonomySummary } from "../data/curriculumData";

interface TaxonomyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDivision?: (divisionName: string) => void;
}

export function TaxonomyModal({ isOpen, onClose, onSelectDivision }: TaxonomyModalProps) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<"divisions" | "competencies" | "skills" | "standards">(
    "divisions"
  );
  const summary = getTaxonomySummary();

  return (
    <div
      id="modal-taxonomy-framework"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="bg-[#FAF8F5] text-[#1A1A1A] w-full max-w-3xl max-h-[88vh] rounded-2xl border border-[#A68966]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#1A1A1A] text-[#F5F2ED] border-b border-[#A68966]/30 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] bg-[#A68966]/15 px-2.5 py-0.5 rounded border border-[#A68966]/30 flex items-center gap-1">
                <Layers className="w-3 h-3 text-[#A68966]" />
                Curriculum JSON Taxonomy & Classification
              </span>
              <span className="text-[10px] font-mono text-white/50">v1.0.0</span>
            </div>
            <h3 className="text-xl font-serif italic font-semibold text-[#F5F2ED]">
              Khung Phân Loại Giáo Trình 5 Sao (Taxonomy Framework)
            </h3>
            <p className="text-xs text-[#F5F2ED]/65 font-light">
              Hệ thống hóa 12 mô-đun JSON chuẩn 36 giờ tiếp xúc giảng dạy (Contact Hours) theo 5 Khối nghiệp vụ, 3 Cấp độ năng lực và Tiêu chuẩn Forbes Travel Guide.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-[#F5F2ED]/70 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 bg-[#E8E4DB]/50 border-b border-[#1A1A1A]/10 flex items-center gap-2 overflow-x-auto py-2.5">
          <button
            onClick={() => setActiveTab("divisions")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              activeTab === "divisions"
                ? "bg-[#1A1A1A] text-[#F5F2ED] font-semibold shadow-xs"
                : "text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white/60"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#A68966]" />
            <span>5 Khối Nghiệp Vụ ({CURRICULUM_TAXONOMY.divisions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("competencies")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              activeTab === "competencies"
                ? "bg-[#1A1A1A] text-[#F5F2ED] font-semibold shadow-xs"
                : "text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white/60"
            }`}
          >
            <Award className="w-3.5 h-3.5 text-[#A68966]" />
            <span>3 Cấp Độ Năng Lực</span>
          </button>

          <button
            onClick={() => setActiveTab("skills")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              activeTab === "skills"
                ? "bg-[#1A1A1A] text-[#F5F2ED] font-semibold shadow-xs"
                : "text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white/60"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A68966]" />
            <span>Bộ Năng Lực Cốt Lõi</span>
          </button>

          <button
            onClick={() => setActiveTab("standards")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              activeTab === "standards"
                ? "bg-[#1A1A1A] text-[#F5F2ED] font-semibold shadow-xs"
                : "text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white/60"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#A68966]" />
            <span>Tiêu Chuẩn Forbes</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeTab === "divisions" && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between text-xs text-[#1A1A1A]/60 px-1">
                <span>Danh mục phân chia phòng ban khách sạn quốc tế:</span>
                <span className="font-mono text-[10px] text-[#A68966]">src/data/curriculum/taxonomy.json</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {CURRICULUM_TAXONOMY.divisions.map((div) => {
                  const count = summary.divisionCounts[div.name] || 0;
                  return (
                    <div
                      key={div.id}
                      className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 sm:p-5 hover:border-[#A68966]/50 transition shadow-2xs space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-base font-serif italic font-bold text-[#1A1A1A]">
                              {div.name}
                            </h4>
                            <span className="text-[10px] bg-[#A68966]/15 text-[#8C6D46] px-2 py-0.5 rounded font-bold">
                              {count} Mô-đun
                            </span>
                          </div>
                          <p className="text-xs text-[#1A1A1A]/60 italic mt-0.5">{div.vietnameseName}</p>
                        </div>

                        {onSelectDivision && (
                          <button
                            onClick={() => {
                              onSelectDivision(div.name);
                              onClose();
                            }}
                            className="flex items-center gap-1 text-[11px] text-[#A68966] font-semibold hover:underline self-start sm:self-auto"
                          >
                            <span>Lọc giáo trình theo khối này</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <p className="text-xs text-[#1A1A1A]/80 font-light leading-relaxed">
                        {div.description}
                      </p>

                      <div className="pt-2 border-t border-[#1A1A1A]/5 flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 font-bold mr-1">
                          Các bộ phận trực thuộc:
                        </span>
                        {div.departments.map((dept) => (
                          <span
                            key={dept}
                            className="bg-[#F5F2ED] text-[#1A1A1A] border border-[#1A1A1A]/10 text-[10px] px-2.5 py-0.5 rounded-full"
                          >
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "competencies" && (
            <div className="space-y-4">
              <p className="text-xs text-[#1A1A1A]/70 font-light">
                Các mô-đun được phân hạng độ khó và chuẩn mực kỳ vọng theo 3 bậc thăng tiến:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {CURRICULUM_TAXONOMY.competencyLevels.map((lvl) => (
                  <div
                    key={lvl.id}
                    className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4.5 space-y-2 flex flex-col justify-between shadow-2xs"
                  >
                    <div>
                      <div className="inline-block px-2 py-0.5 rounded bg-[#A68966]/10 text-[#8C6D46] text-[10px] font-bold uppercase tracking-wider mb-2">
                        {lvl.name}
                      </div>
                      <h4 className="text-sm font-serif italic font-bold text-[#1A1A1A]">
                        {lvl.vietnameseName}
                      </h4>
                      <p className="text-xs text-[#1A1A1A]/75 font-light leading-relaxed mt-2">
                        {lvl.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#1A1A1A]/5 text-[11px] text-[#A68966] font-semibold">
                      {summary.competencyCounts[lvl.name] || 0} bài học áp dụng
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-3.5">
              <p className="text-xs text-[#1A1A1A]/70 font-light">
                Hệ kỹ năng chuẩn hóa gắn liền với từng tệp JSON mô-đun:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CURRICULUM_TAXONOMY.coreSkillTaxonomies.map((skill) => (
                  <div
                    key={skill.id}
                    className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 space-y-1.5 shadow-2xs"
                  >
                    <span className="text-[9px] uppercase tracking-widest text-[#A68966] font-bold block">
                      {skill.category}
                    </span>
                    <h4 className="text-sm font-serif italic font-bold text-[#1A1A1A]">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-[#1A1A1A]/60 italic">{skill.vietnameseName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "standards" && (
            <div className="space-y-3">
              <p className="text-xs text-[#1A1A1A]/70 font-light">
                Các chỉ tiêu đánh giá dựa trên tiêu chí thẩm định khách sạn 5 sao quốc tế:
              </p>

              <div className="space-y-2.5">
                {CURRICULUM_TAXONOMY.forbesStandards.map((std) => (
                  <div
                    key={std.code}
                    className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 flex items-start gap-3.5 shadow-2xs"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#1A1A1A] text-[#A68966] font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-[#A68966]">
                      {std.code}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1A1A1A] mb-0.5">{std.title}</h4>
                      <p className="text-xs text-[#1A1A1A]/75 font-light leading-relaxed">
                        {std.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-[#1A1A1A]/60 font-mono">
            <FileCode2 className="w-3.5 h-3.5 text-[#A68966]" />
            <span>{summary.totalModules} JSON Modules • {summary.totalContactHours || 36} Giờ Giảng Dạy Tiếp Xúc (Contact Hours) • 1 Taxonomy Matrix</span>
          </div>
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
