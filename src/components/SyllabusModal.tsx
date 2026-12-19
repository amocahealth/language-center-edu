import {
  Calendar,
  Clock,
  GraduationCap,
  Layers,
  Sparkles,
  X,
  BookOpen,
  Award,
  CheckCircle2,
  Volume2,
  MessageSquare,
} from "lucide-react";
import { CURRICULUM_MODULES } from "../data/curriculumData";

interface SyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectModule?: (moduleId: string) => void;
}

export function SyllabusModal({ isOpen, onClose, onSelectModule }: SyllabusModalProps) {
  if (!isOpen) return null;

  const totalHours = CURRICULUM_MODULES.reduce((sum, m) => sum + (m.contactHours || 3), 0);

  const phases = [
    {
      phaseNumber: "Phase 1",
      title: "Rooms Division & Suite Presidential Valet",
      frenchTitle: "Hébergement, Suites Royales & Majordome Privé",
      vietnameseTitle: "Khối Lưu Trú & Nghi Thức Phòng Tổng Thống",
      hours: 9,
      modules: CURRICULUM_MODULES.filter((m) =>
        ["module-1-front-desk", "module-4-butler", "module-6-housekeeping"].includes(m.id)
      ),
    },
    {
      phaseNumber: "Phase 2",
      title: "VIP Concierge, Crisis Recovery & Private Aviation",
      frenchTitle: "Conciergerie VIP, Gestion des Crises & Aviation Privée",
      vietnameseTitle: "Tiền Sảnh VIP, Xử Lý Sự Cố & Hàng Không Tư Nhân",
      hours: 9,
      modules: CURRICULUM_MODULES.filter((m) =>
        ["module-2-concierge", "module-5-service-recovery", "module-11-private-aviation"].includes(m.id)
      ),
    },
    {
      phaseNumber: "Phase 3",
      title: "Haute Gastronomie, Sommelier & Speakeasy Mixology",
      frenchTitle: "Haute Gastronomie, Grands Crus & Mixologie Créative",
      vietnameseTitle: "Ẩm Thực Cao Cấp, Rượu Vang & Pha Chế Nghệ Thuật",
      hours: 6,
      modules: CURRICULUM_MODULES.filter((m) =>
        ["module-3-food-and-beverage", "module-10-mixology-cigar"].includes(m.id)
      ),
    },
    {
      phaseNumber: "Phase 4",
      title: "Holistic Wellness Spa & Championship Golf Links",
      frenchTitle: "Spa Holistique, Bien-être & Golf de Championnat",
      vietnameseTitle: "Trị Liệu Spa Chuyên Sâu & Điều Phối Sân Golf PGA",
      hours: 6,
      modules: CURRICULUM_MODULES.filter((m) =>
        ["module-7-spa", "module-9-recreation"].includes(m.id)
      ),
    },
    {
      phaseNumber: "Phase 5",
      title: "Diplomatic MICE Banqueting & Estate Art Provenance",
      frenchTitle: "Banquets Diplomatiques & Patrimoine Historique",
      vietnameseTitle: "Hội Nghị Ngoại Giao & Thuyết Minh Di Sản Lịch Sử",
      hours: 6,
      modules: CURRICULUM_MODULES.filter((m) =>
        ["module-8-mice", "module-12-heritage-diplomacy"].includes(m.id)
      ),
    },
  ];

  return (
    <div
      id="modal-syllabus-teaching-hours"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="bg-[#FAF8F5] text-[#1A1A1A] w-full max-w-4xl max-h-[90vh] rounded-2xl border border-[#A68966]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-[#1A1A1A] text-[#F5F2ED] border-b border-[#A68966]/30 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] bg-[#A68966]/15 px-2.5 py-0.5 rounded border border-[#A68966]/30 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#A68966]" />
                36 Contact Hours Academic Syllabus
              </span>
              <span className="text-[10px] font-mono text-white/50">12 Modules • 3.0h / Module</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif italic font-semibold text-[#F5F2ED]">
              Khung Đào Tạo 36 Giờ Tiếp Xúc Giảng Dạy (Teaching Syllabus)
            </h3>
            <p className="text-xs text-[#F5F2ED]/70 font-light">
              Lộ trình chuẩn hóa 36 giờ giảng dạy trực tiếp (Contact Teaching Hours) theo tiêu chuẩn Forbes Travel Guide 5-Star.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-[#F5F2ED]/70 hover:text-white transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 36-Hour Metric Overview Bar */}
        <div className="px-6 py-4 bg-[#E8E4DB]/60 border-b border-[#1A1A1A]/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 shadow-2xs">
            <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
              Tổng Giờ Giảng Dạy
            </span>
            <span className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              {totalHours} Giờ Học
            </span>
            <span className="text-[10px] text-[#A68966] block mt-0.5">36 Contact Teaching Hours</span>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 shadow-2xs">
            <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
              Số Lượng Mô-đun
            </span>
            <span className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              {CURRICULUM_MODULES.length} Chuyên Đề
            </span>
            <span className="text-[10px] text-[#A68966] block mt-0.5">3.0 Giờ Tiếp Xúc / Chuyên đề</span>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 shadow-2xs">
            <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
              Phân Phối Thời Lượng
            </span>
            <span className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              18h - 12h - 6h
            </span>
            <span className="text-[10px] text-[#A68966] block mt-0.5">Lý thuyết • Âm luật • Thực hành AI</span>
          </div>

          <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 shadow-2xs">
            <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
              Chuẩn Đầu Ra
            </span>
            <span className="text-xl font-serif italic font-bold text-[#1A1A1A]">
              Forbes 5-Star
            </span>
            <span className="text-[10px] text-[#A68966] block mt-0.5">Chứng nhận trình độ cao cấp</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Hour Breakdown Structure */}
          <div className="bg-white border border-[#1A1A1A]/10 rounded-xl p-5 shadow-2xs space-y-3">
            <h4 className="font-serif italic text-base font-bold text-[#1A1A1A] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#A68966]" />
              Cơ Cấu Mỗi Mô-đun (3 Giờ Tiếp Xúc = 180 Phút Giảng Dạy)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#1A1A1A]/10 space-y-1">
                <div className="flex items-center gap-2 text-[#A68966]">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-bold tracking-wider">Phần 1: 90 Phút (1.5h)</span>
                </div>
                <h5 className="text-xs font-bold text-[#1A1A1A]">Ngữ Nghĩa & Từ Vựng Thượng Lưu</h5>
                <p className="text-[11px] text-[#1A1A1A]/70 leading-relaxed font-light">
                  Phân tích cấu trúc câu lịch thiệp, loại bỏ tiếng lóng giao dịch, đối chiếu tình huống thực tế và bản dịch Anh - Việt.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#1A1A1A]/10 space-y-1">
                <div className="flex items-center gap-2 text-[#A68966]">
                  <Volume2 className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-bold tracking-wider">Phần 2: 60 Phút (1.0h)</span>
                </div>
                <h5 className="text-xs font-bold text-[#1A1A1A]">Âm Luật IPA & Luyện Nhịp Điệu (Cadence)</h5>
                <p className="text-[11px] text-[#1A1A1A]/70 leading-relaxed font-light">
                  Luyện khẩu hình, trọng âm, nối âm thanh lịch và nhịp độ khoan thai theo tiêu chuẩn lễ tân ngoại giao quốc tế.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#1A1A1A]/10 space-y-1">
                <div className="flex items-center gap-2 text-[#A68966]">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-bold tracking-wider">Phần 3: 30 Phút (0.5h)</span>
                </div>
                <h5 className="text-xs font-bold text-[#1A1A1A]">Thực Hành Nhập Vai AI Khách Hàng VIP</h5>
                <p className="text-[11px] text-[#1A1A1A]/70 leading-relaxed font-light">
                  Mô phỏng tình huống áp lực cao, giải quyết khiếu nại (L.A.S.T.) và nhận phản hồi chấm điểm phong thái tức thì.
                </p>
              </div>
            </div>
          </div>

          {/* 5 Academic Phases */}
          <div className="space-y-4">
            <h4 className="font-serif italic text-base font-bold text-[#1A1A1A] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#A68966]" />
              Chi Tiết 5 Giai Đoạn Đào Tạo (12 Mô-đun Toàn Diện)
            </h4>

            <div className="space-y-3">
              {phases.map((phase, idx) => (
                <div
                  key={phase.phaseNumber}
                  className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#1A1A1A]/5 pb-2.5">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#A68966]">
                        {phase.phaseNumber} • {phase.hours} Giờ Tiếp Xúc (Contact Hours)
                      </span>
                      <h5 className="text-base font-serif italic font-bold text-[#1A1A1A]">
                        {phase.title}
                      </h5>
                      {phase.frenchTitle && (
                        <p className="text-xs text-[#204a87] font-serif italic font-medium">
                          🇫🇷 {phase.frenchTitle}
                        </p>
                      )}
                      <p className="text-xs text-[#1A1A1A]/60 italic font-light">
                        🇻🇳 {phase.vietnameseTitle}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#1A1A1A] bg-[#1A1A1A]/5 px-2.5 py-1 rounded-full self-start sm:self-center">
                      {phase.modules.length} Mô-đun ({phase.hours}h)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {phase.modules.map((mod) => (
                      <div
                        key={mod.id}
                        onClick={() => {
                          if (onSelectModule) {
                            onSelectModule(mod.id);
                            onClose();
                          }
                        }}
                        className="p-3 rounded-lg border border-[#1A1A1A]/10 bg-[#FAF8F5] hover:bg-white hover:border-[#1A1A1A] hover:shadow-xs transition cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#A68966] font-bold mb-1">
                            <span>Mô-đun {String(mod.number).padStart(2, "0")}</span>
                            <span>{mod.contactHours || 3}h</span>
                          </div>
                          <h6 className="text-xs font-bold text-[#1A1A1A] line-clamp-1">
                            {mod.title}
                          </h6>
                          {mod.titleFr && (
                            <div className="text-[10px] text-[#204a87] font-serif italic truncate">
                              🇫🇷 {mod.titleFr}
                            </div>
                          )}
                          {mod.titleVi && (
                            <div className="text-[10px] text-[#8C6D46] truncate">
                              🇻🇳 {mod.titleVi}
                            </div>
                          )}
                          <p className="text-[11px] text-[#1A1A1A]/65 line-clamp-2 mt-1 font-light">
                            {mod.subtitle}
                          </p>
                        </div>
                        <div className="mt-2.5 pt-1.5 border-t border-[#1A1A1A]/5 flex items-center justify-between text-[9px] text-[#1A1A1A]/60">
                          <span className="truncate">{mod.department}</span>
                          <span className="font-semibold text-[#A68966]">Xem bài học →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-[#1A1A1A]/60 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>36 Contact Hours Teaching Standard • Forbes Travel Guide 5-Star Benchmark</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-1.5 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] text-xs uppercase tracking-wider font-medium transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
