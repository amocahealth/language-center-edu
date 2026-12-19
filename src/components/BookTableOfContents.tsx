import React from "react";
import {
  BookOpen,
  BookText,
  ChevronRight,
  Bookmark,
  Sparkles,
  Hotel,
  Compass,
  Utensils,
  Plane,
  Landmark,
  ShieldCheck,
  Flower2,
  Briefcase,
  Waves,
  MessageSquareQuote,
  Layers,
  GraduationCap,
  HeartHandshake,
  Users,
  Languages,
  RotateCcw,
  BookmarkCheck,
} from "lucide-react";
import { CURRICULUM_MODULES } from "../data/curriculum";
import {
  FOUNDATION_WORKER_LESSONS,
  TRAVELER_CULTURE_GUIDES,
} from "../data/foundationCultureData";
import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";
import { TourismCategory } from "../types";

interface BookTableOfContentsProps {
  onOpenChapter: (category: TourismCategory) => void;
  onOpenReader: () => void;
  onOpenFoundation?: () => void;
  onOpenDictionary: () => void;
  onOpenPhrasebook: () => void;
  onOpenCoursebook: () => void;
  onOpenFlashcards?: () => void;
  onOpenBookmarks?: () => void;
  savedCount: number;
}

interface ChapterDefinition {
  volumeNumber: string;
  category: TourismCategory;
  englishTitle: string;
  vietnameseTitle: string;
  description: string;
  keyTopics: string[];
  icon: typeof Hotel;
  accentColor: string;
}

const CHAPTERS: ChapterDefinition[] = [
  {
    volumeNumber: "Volume I",
    category: "Hotel & Front Office",
    englishTitle: "Hotel & Front Office Operations",
    vietnameseTitle: "Nghiệp Vụ Tiền Sảnh & Buồng Phòng Cao Cấp",
    description: "Chuẩn mực check-in VIP, nâng cấp buồng phòng cao cấp, dịch vụ chỉnh trang giường ngủ Turn-down, hóa đơn thanh toán và quy trình bảo mật chìa khóa.",
    keyTopics: ["Check-in VIP & Upgrade", "Turn-down Service", "Express Folio Settlement", "Lost & Found Protocol"],
    icon: Hotel,
    accentColor: "border-amber-400/40 text-amber-800 bg-amber-50/70",
  },
  {
    volumeNumber: "Volume II",
    category: "Tours & Sightseeing",
    englishTitle: "Tours, Excursions & Sightseeing",
    vietnameseTitle: "Tuyến Điểm & Du Ngoạn Thắng Cảnh Bản Địa",
    description: "Lịch trình tour thiết kế riêng (Bespoke), tuyến tham quan di sản, khám phá ngõ phố bằng xích lô cổ và du lịch sinh thái bảo tồn thiên nhiên.",
    keyTopics: ["Bespoke Itinerary", "UNESCO Heritage Sites", "Scenic Cable Car", "Mangrove Kayaking"],
    icon: Compass,
    accentColor: "border-emerald-400/40 text-emerald-800 bg-emerald-50/70",
  },
  {
    volumeNumber: "Volume III",
    category: "Dining & Gastronomy",
    englishTitle: "Fine Dining, Specialty Café & Gastronomy",
    vietnameseTitle: "Ẩm Thực Michelin, Specialty Café & Pâtisserie 5 Sao",
    description: "Nghi thức phục vụ bàn tiệc Michelin, Sommelier phối vang Grand Cru, kỹ nghệ Barista Specialty Coffee (V60, Cà phê trứng, Sữa hạt), bánh ngọt Viennoiserie & Pâtisserie Pháp và kiểm soát dị ứng thực phẩm.",
    keyTopics: ["Michelin Tasting Menu", "Specialty Café & Barista", "French Pâtisserie & High Tea", "Sommelier & Allergens"],
    icon: Utensils,
    accentColor: "border-rose-400/40 text-rose-800 bg-rose-50/70",
  },
  {
    volumeNumber: "Volume IV",
    category: "Transit & Transportation",
    englishTitle: "Transit & VIP Transportation",
    vietnameseTitle: "Vận Chuyển & Đưa Đón Hạng Thương Gia",
    description: "Đội xe Chauffeur đưa đón sân bay cao cấp, thủ tục hải quan ưu tiên (Fast-track), du thuyền biển ngắm cảnh hoàng hôn và tàu hỏa di sản Indochine.",
    keyTopics: ["Chauffeur VIP Airport Transfer", "Fast-track Clearance", "Private Yacht Charter", "Indochine Heritage Train"],
    icon: Plane,
    accentColor: "border-sky-400/40 text-sky-800 bg-sky-50/70",
  },
  {
    volumeNumber: "Volume V",
    category: "Cultural Heritage",
    englishTitle: "Cultural Heritage & Native Etiquette",
    vietnameseTitle: "Di Sản Văn Hóa & Phong Tục Bản Địa Truyền Thống",
    description: "Quy chuẩn lễ nghi nơi chùa chiền đền miếu, phong tục trà đạo cung đình, văn hóa chúc rượu ngoại giao, trang phục Áo Dài và làng nghề thủ công mỹ nghệ.",
    keyTopics: ["Pagoda Decorum", "Imperial Lotus Tea Ceremony", "Two-Handed Presentation", "Lacquerware Craftsmanship"],
    icon: Landmark,
    accentColor: "border-purple-400/40 text-purple-800 bg-purple-50/70",
  },
  {
    volumeNumber: "Volume VI",
    category: "VIP Guest Relations",
    englishTitle: "VIP Guest Relations & Service Recovery",
    vietnameseTitle: "Quan Hệ Khách VIP & Xử Lý Sự Cố Đẳng Cấp",
    description: "Nghệ thuật xoa dịu khiếu nại (L.A.S.T method), chuẩn mực Les Clefs d'Or Concierge, dịch vụ quản gia cá nhân hóa và tổ chức ngày kỷ niệm lãng mạn.",
    keyTopics: ["Service Recovery (L.A.S.T)", "Les Clefs d'Or Concierge", "Butler Discreet Attention", "Milestone Celebrations"],
    icon: ShieldCheck,
    accentColor: "border-stone-400/40 text-stone-800 bg-stone-50/70",
  },
  {
    volumeNumber: "Volume VII",
    category: "Wellness & Luxury Spa",
    englishTitle: "Wellness & Luxury Spa Therapy",
    vietnameseTitle: "Chăm Sóc Sức Khỏe & Spa Trị Liệu Thượng Hạng",
    description: "Nghi thức massage đá nóng bazan, ngâm khoáng nóng Onsen, thiền định chuông xoay Tây Tạng và các liệu trình trẻ hóa da bằng thảo mộc tự nhiên.",
    keyTopics: ["Aromatherapy & Basalt Stone", "Mineral Onsen Soak", "Tibetan Singing Bowl", "Holistic Rejuvenation"],
    icon: Flower2,
    accentColor: "border-teal-400/40 text-teal-800 bg-teal-50/70",
  },
  {
    volumeNumber: "Volume VIII",
    category: "MICE & Events",
    englishTitle: "MICE, Conferences & Banquets",
    vietnameseTitle: "Hội Nghị, Yến Tiệc & Sự Kiện Ngoại Giao",
    description: "Thuật ngữ phòng khánh tiết Grand Ballroom, hệ thống dịch cabin đa ngữ, tiệc cưới bãi biển điểm đến lãng mạn và chương trình thưởng du lịch doanh nghiệp.",
    keyTopics: ["Grand Ballroom Setup", "Simultaneous Interpretation", "Destination Weddings", "Corporate Incentive Buyouts"],
    icon: Briefcase,
    accentColor: "border-indigo-400/40 text-indigo-800 bg-indigo-50/70",
  },
  {
    volumeNumber: "Volume IX",
    category: "Recreation & Marine Sports",
    englishTitle: "Recreation, Golf & Marine Sports",
    vietnameseTitle: "Thể Thao Biển, Golf PGA & Nghỉ Dưỡng",
    description: "Sân golf 18 lỗ Links chuẩn thi đấu quốc tế, caddie riêng, lướt mô tô nước Jet Ski, ván bay điện tử eFoil và rạp chiếu phim ngoài trời dưới ánh sao.",
    keyTopics: ["18-Hole Links Golf", "Dedicated Caddie Yardage", "eFoil Hydrofoil", "Starlight Beach Cinema"],
    icon: Waves,
    accentColor: "border-cyan-400/40 text-cyan-800 bg-cyan-50/70",
  },
];

export function BookTableOfContents({
  onOpenChapter,
  onOpenReader,
  onOpenFoundation,
  onOpenDictionary,
  onOpenPhrasebook,
  onOpenCoursebook,
  onOpenFlashcards,
  onOpenBookmarks,
  savedCount,
}: BookTableOfContentsProps) {
  const {
    allDictionaryEntries,
    publishedWorkerLessons,
    publishedTravelerLessons,
    publishedUpskillingLessons,
  } = useAuthAndCloud();
  const totalEntries = allDictionaryEntries.length;
  const totalFoundationCount =
    FOUNDATION_WORKER_LESSONS.length +
    TRAVELER_CULTURE_GUIDES.length +
    publishedWorkerLessons.length +
    publishedTravelerLessons.length;
  const totalModulesCount =
    CURRICULUM_MODULES.length + publishedUpskillingLessons.length;

  const quickNavHub = [
    {
      title: "Mục Lục & 9 Chương",
      subtitle: "Tổng quan các chuyên đề",
      badge: "9 Chuyên đề",
      icon: BookOpen,
      action: () => {
        const el = document.getElementById("chapters-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      title: "Nhập Môn & Văn Hóa",
      subtitle: "Người mới & Du khách",
      badge: `${totalFoundationCount} Bài học`,
      icon: HeartHandshake,
      action: onOpenFoundation,
    },
    {
      title: "Giáo Trình Nâng Cao",
      subtitle: `${totalModulesCount} Modules Anh - Pháp`,
      badge: `${totalModulesCount} Modules`,
      icon: GraduationCap,
      action: onOpenCoursebook,
    },
    {
      title: "Đọc Sách Song Ngữ",
      subtitle: "Trải nghiệm 2 trang kinh điển",
      badge: "EN • FR • VI",
      icon: BookText,
      action: onOpenReader,
    },
    {
      title: "Từ Điển A–Z",
      subtitle: "Tra cứu danh mục thuật ngữ",
      badge: `${totalEntries} Từ`,
      icon: Languages,
      action: onOpenDictionary,
    },
    {
      title: "Sổ Tay Mẫu Câu",
      subtitle: "Giao tiếp chuẩn 5 sao",
      badge: "Forbes & Palace",
      icon: MessageSquareQuote,
      action: onOpenPhrasebook,
    },
    {
      title: "Thẻ Lật Ghi Nhớ",
      subtitle: "Ôn tập phản xạ từ vựng",
      badge: "Flashcards",
      icon: RotateCcw,
      action: onOpenFlashcards || onOpenReader,
    },
    {
      title: "Mục Đã Đánh Dấu",
      subtitle: "Sổ tay cá nhân & In ấn",
      badge: savedCount > 0 ? `${savedCount} đã lưu` : "Sổ tay",
      icon: BookmarkCheck,
      action: onOpenBookmarks || onOpenDictionary,
    },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Book Cover / Frontispiece Card */}
      <div className="relative overflow-hidden bg-[#1F1D1A] text-[#F5F2ED] rounded-3xl border border-[#A68966]/40 p-6 sm:p-10 shadow-xl">
        {/* Subtle decorative gold borders */}
        <div className="absolute inset-3 border border-[#A68966]/20 rounded-2xl pointer-events-none" />
        <div className="absolute top-6 left-6 text-[#A68966]/40 text-xs font-serif italic hidden sm:block">§ Liber Lexicon 2026 §</div>
        <div className="absolute top-6 right-6 text-[#A68966]/40 text-xs font-serif italic hidden sm:block">Edition Princeps</div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#A68966]/60 bg-[#A68966]/10 text-[#CBB292] text-[10px] uppercase tracking-[0.25em] font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-[#CBB292]" />
            Official Trilingual Reference & Upskilling Manual (EN • FR • VI)
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif tracking-tight text-[#F5F2ED] leading-tight">
            The Grand Lexicon & Upskilling Coursebook
          </h1>
          <p className="text-sm sm:text-base font-serif italic text-[#CBB292]">
            Đại Từ Điển & Giáo Trình Nâng Cao Nghiệp Vụ Du Lịch - Khách Sạn (Anh - Pháp - Việt)
          </p>

          <p className="text-[#F5F2ED]/75 text-xs sm:text-sm leading-relaxed font-light max-w-2xl mx-auto">
            Bộ tài liệu đào tạo và tra cứu toàn diện gồm <strong>{totalEntries} thuật ngữ chuyên sâu</strong> và{" "}
            <strong>{totalModulesCount} chuyên đề thực hành nghiệp vụ</strong> theo chuẩn Forbes Travel Guide, Michelin Gastronomy, Specialty Café và cung đình Pháp (Palace).
          </p>

          {/* Direct Uniform CTA Buttons (Less is More) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            {onOpenFoundation && (
              <button
                onClick={onOpenFoundation}
                className="px-5 py-2.5 rounded-xl bg-[#A68966] hover:bg-[#8e7454] text-[#181614] font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm transition"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>1. Nhập Môn & Văn Hóa</span>
              </button>
            )}
            <button
              onClick={onOpenCoursebook}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5F2ED] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 border border-white/15 transition"
            >
              <GraduationCap className="w-4 h-4" />
              <span>2. Giáo Trình Nâng Cao</span>
            </button>
            <button
              onClick={onOpenReader}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5F2ED] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 border border-white/15 transition"
            >
              <BookText className="w-4 h-4" />
              <span>3. Đọc Sách Song Ngữ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Uniform 8-Section Quick Navigation Hub */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#A68966]">
              Bản Đồ Phân Hệ
            </span>
            <span className="text-[#1A1A1A]/30 text-xs">•</span>
            <span className="text-xs text-[#1A1A1A]/60 font-serif italic">
              Điều hướng đồng bộ 8 khu vực học tập & tra cứu
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickNavHub.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={item.action}
                className="group p-3.5 bg-white hover:bg-[#FAF8F5] border border-[#1A1A1A]/10 hover:border-[#A68966]/60 rounded-2xl text-left transition-all duration-150 flex flex-col justify-between shadow-xs hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-2 w-full">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF8F5] group-hover:bg-[#A68966] group-hover:text-white border border-[#1A1A1A]/5 flex items-center justify-center text-[#A68966] transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-[#A68966] bg-[#FAF8F5] px-2 py-0.5 rounded-md border border-[#1A1A1A]/5 group-hover:border-[#A68966]/30">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-serif font-bold text-[#1A1A1A] group-hover:text-[#8e7454] transition-colors truncate">
                    {item.title}
                  </div>
                  <div className="text-[10px] text-[#1A1A1A]/55 truncate mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* FEATURED: Basic Lesson for Workers & Cultural Etiquette for Travelers */}
      {onOpenFoundation && (
        <div className="bg-gradient-to-r from-[#201D19] via-[#2A2621] to-[#201D19] text-[#F5F2ED] rounded-3xl p-6 sm:p-8 border border-[#A68966]/40 shadow-lg relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A68966]/20 border border-[#A68966]/30 text-[#D4AF37] text-[10px] uppercase tracking-[0.25em] font-bold">
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Chương Trình Khởi Đầu Tuyến Đầu & Du Khách Văn Minh</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                Bài Học Nhập Môn Nghiệp Vụ Cơ Bản & Cẩm Nang Tôn Trọng Văn Hóa
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F2ED]/80 font-serif leading-relaxed">
                Thiết kế đặc biệt cho <strong>người mới đi làm chưa có kinh nghiệm</strong> (dáng đứng, trao nhận 2 tay, quy tắc 3 bước xử lý câu hỏi chưa biết, xoa dịu phàn nàn L.A.S.T, vệ sinh diện mạo, chuẩn trực điện thoại) và <strong>du khách văn minh</strong> (lễ nghi đền chùa, kiêng kỵ dùng đũa, tôn trọng người lớn tuổi & đầu/chân, du lịch sinh thái bảo vệ rạn san hô, đạo đức mua sắm thủ công).
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBB292]">
                <span>{FOUNDATION_WORKER_LESSONS.length + publishedWorkerLessons.length} bài nhập môn người mới</span>
                <span aria-hidden="true">·</span>
                <span>{TRAVELER_CULTURE_GUIDES.length + publishedTravelerLessons.length} chuyên đề văn hóa & ẩm thực du khách</span>
                <span aria-hidden="true">·</span>
                <span>Trắc nghiệm đánh giá & đồng bộ đám mây</span>
              </div>
            </div>

            <button
              onClick={onOpenFoundation}
              className="px-6 py-3.5 rounded-2xl bg-[#A68966] hover:bg-[#8e7454] text-[#1F1D1A] font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-md transition shrink-0 self-start lg:self-center"
            >
              <span>Vào Học Ngay</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Table of Contents Section */}
      <div id="chapters-section" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A]/15 pb-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#A68966] font-bold">
              Mục Lục Sách • Table of Contents
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1D1A]">
              9 Chuyên Đề Nghiệp Vụ Du Lịch & Khách Sạn
            </h2>
          </div>
          <div className="text-xs text-[#1A1A1A]/60 font-serif italic">
            Nhấn vào bất kỳ chương nào để mở trang sách tương ứng
          </div>
        </div>

        {/* Chapters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHAPTERS.map((ch, idx) => {
            const Icon = ch.icon;
            const entriesInChapter = allDictionaryEntries.filter((e) => e.category === ch.category);
            const essentialInChapter = entriesInChapter.filter((e) => e.isEssentialFor5Star).length;

            return (
              <div
                key={ch.category}
                onClick={() => onOpenChapter(ch.category)}
                className="group relative bg-[#FCFAF7] hover:bg-white border border-[#1A1A1A]/12 hover:border-[#A68966] rounded-2xl p-6 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#A68966] font-bold">
                      {ch.volumeNumber} • Chương {idx + 1}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#EFEBE4] group-hover:bg-[#A68966] group-hover:text-white flex items-center justify-center text-[#1F1D1A] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#1F1D1A] group-hover:text-[#8e7454] transition-colors leading-snug">
                    {ch.englishTitle}
                  </h3>
                  <div className="text-xs font-serif italic text-[#A68966] font-medium mt-0.5 mb-2.5">
                    {ch.vietnameseTitle}
                  </div>

                  <p className="text-xs text-[#1A1A1A]/70 line-clamp-3 leading-relaxed mb-4">
                    {ch.description}
                  </p>

                  {/* Key topics chips */}
                  <div className="space-y-1 mb-4 pt-3 border-t border-[#1A1A1A]/5">
                    <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/40 font-semibold block">
                      Thuật ngữ trọng tâm:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ch.keyTopics.map((topic) => (
                        <span
                          key={topic}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-[#EFEBE4]/70 text-[#1F1D1A]/80 font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer of card */}
                <div className="flex items-center justify-between pt-3 border-t border-[#1A1A1A]/10 text-xs mt-auto">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#1F1D1A]">{entriesInChapter.length} từ</span>
                    <span className="text-[#1A1A1A]/30">•</span>
                    <span className="text-[11px] text-[#A68966] font-medium">{essentialInChapter} chuẩn 5★</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#A68966] group-hover:translate-x-0.5 transition-transform">
                    <span>Đọc chương</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial Note / Pure Book Philosophy */}
      <div className="bg-[#EFEBE4] border border-[#1A1A1A]/10 rounded-2xl p-6 sm:p-8 text-[#1F1D1A]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#A68966]">
                Triết Lý Biên Soạn • Editorial Discipline
              </span>
            </div>
            <h4 className="text-lg font-serif font-bold text-[#1F1D1A]">
              Biên Soạn Tam Ngữ Chuẩn Mực · Đồng Bộ Tiến Độ Học Tập Đám Mây
            </h4>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
              Toàn bộ từ điển chuyên ngành, phiên âm IPA Anh – Pháp, mẫu câu Fine Dining – Specialty Café và sổ tay từ vựng đánh dấu của bạn được lưu trữ an toàn theo tài khoản Google cá nhân trên mọi thiết bị.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={onOpenReader}
              className="px-5 py-2.5 rounded-xl bg-[#1F1D1A] text-[#F5F2ED] text-xs uppercase tracking-wider font-semibold hover:bg-[#A68966] transition flex items-center gap-2"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Bắt Đầu Đọc</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
