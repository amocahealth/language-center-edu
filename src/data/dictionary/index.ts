import { TourismDictionaryEntry } from "../../types";
import { FRENCH_ENTRY_MAPPINGS } from "../frenchHospitalityData";

// Hotel & Front Office Taxonomy
import checkinRooms from "./hotel-front-office/checkin-rooms.json";
import housekeepingServices from "./hotel-front-office/housekeeping-services.json";
import billingSettlement from "./hotel-front-office/billing-settlement.json";

// Tours & Sightseeing Taxonomy
import excursionsItinerary from "./tours-sightseeing/excursions-itinerary.json";
import ecotourismAdventure from "./tours-sightseeing/ecotourism-adventure.json";
import localAttractions from "./tours-sightseeing/local-attractions.json";
import dalatActivities from "./tours-sightseeing/dalat-activities.json";

// Dining & Gastronomy Taxonomy
import fineDiningService from "./dining-gastronomy/fine-dining-service.json";
import dietaryAllergens from "./dining-gastronomy/dietary-allergens.json";
import barBeverage from "./dining-gastronomy/bar-beverage.json";
import specialtyCafePatisserie from "./dining-gastronomy/specialty-cafe-patisserie.json";
import hauteGastronomyMichelin from "./dining-gastronomy/haute-gastronomy-michelin.json";

// Transit & Transportation Taxonomy
import airportChauffeur from "./transit-transportation/airport-chauffeur.json";
import maritimeCruises from "./transit-transportation/maritime-cruises.json";
import railLocalTransit from "./transit-transportation/rail-local-transit.json";

// Cultural Heritage Taxonomy
import historicMonuments from "./cultural-heritage/historic-monuments.json";
import traditionsCrafts from "./cultural-heritage/traditions-crafts.json";
import etiquetteCustoms from "./cultural-heritage/etiquette-customs.json";

// VIP Guest Relations Taxonomy
import serviceRecovery from "./vip-guest-relations/service-recovery.json";
import conciergePrivileges from "./vip-guest-relations/concierge-privileges.json";
import specialOccasions from "./vip-guest-relations/special-occasions.json";

// Wellness & Luxury Spa Taxonomy
import spaRituals from "./wellness-spa/spa-rituals.json";
import holisticWellness from "./wellness-spa/holistic-wellness.json";
import beautySkincare from "./wellness-spa/beauty-skincare.json";

// MICE & Events Taxonomy
import conferencesBanquets from "./mice-events/conferences-banquets.json";
import luxuryWeddings from "./mice-events/luxury-weddings.json";
import corporateIncentives from "./mice-events/corporate-incentives.json";

// Recreation & Marine Sports Taxonomy
import championshipGolf from "./recreation-sports/championship-golf.json";
import marineWatersports from "./recreation-sports/marine-watersports.json";
import resortLeisure from "./recreation-sports/resort-leisure.json";

// Typed taxonomy aggregates
export const TAXONOMY_COLLECTIONS = {
  "hotel-front-office": {
    name: "Hotel & Front Office",
    vietnameseName: "Nghiệp Vụ Tiền Sảnh & Buồng Phòng",
    modules: {
      "checkin-rooms": checkinRooms as TourismDictionaryEntry[],
      "housekeeping-services": housekeepingServices as TourismDictionaryEntry[],
      "billing-settlement": billingSettlement as TourismDictionaryEntry[],
    },
  },
  "tours-sightseeing": {
    name: "Tours & Sightseeing",
    vietnameseName: "Tuyến Điểm & Du Ngoạn Thắng Cảnh",
    modules: {
      "excursions-itinerary": excursionsItinerary as TourismDictionaryEntry[],
      "ecotourism-adventure": ecotourismAdventure as TourismDictionaryEntry[],
      "local-attractions": localAttractions as TourismDictionaryEntry[],
      "dalat-activities": dalatActivities as TourismDictionaryEntry[],
    },
  },
  "dining-gastronomy": {
    name: "Dining & Gastronomy",
    vietnameseName: "Ẩm Thực Michelin, Fine Dining & Specialty Café",
    modules: {
      "fine-dining-service": fineDiningService as TourismDictionaryEntry[],
      "haute-gastronomy-michelin": hauteGastronomyMichelin as TourismDictionaryEntry[],
      "specialty-cafe-patisserie": specialtyCafePatisserie as TourismDictionaryEntry[],
      "dietary-allergens": dietaryAllergens as TourismDictionaryEntry[],
      "bar-beverage": barBeverage as TourismDictionaryEntry[],
    },
  },
  "transit-transportation": {
    name: "Transit & Transportation",
    vietnameseName: "Vận Chuyển & Đưa Đón Hạng Sang",
    modules: {
      "airport-chauffeur": airportChauffeur as TourismDictionaryEntry[],
      "maritime-cruises": maritimeCruises as TourismDictionaryEntry[],
      "rail-local-transit": railLocalTransit as TourismDictionaryEntry[],
    },
  },
  "cultural-heritage": {
    name: "Cultural Heritage",
    vietnameseName: "Di Sản Văn Hóa & Lễ Nghi Truyền Thống",
    modules: {
      "historic-monuments": historicMonuments as TourismDictionaryEntry[],
      "traditions-crafts": traditionsCrafts as TourismDictionaryEntry[],
      "etiquette-customs": etiquetteCustoms as TourismDictionaryEntry[],
    },
  },
  "vip-guest-relations": {
    name: "VIP Guest Relations",
    vietnameseName: "Quan Hệ Khách VIP & Xử Lý Sự Cố Đẳng Cấp",
    modules: {
      "service-recovery": serviceRecovery as TourismDictionaryEntry[],
      "concierge-privileges": conciergePrivileges as TourismDictionaryEntry[],
      "special-occasions": specialOccasions as TourismDictionaryEntry[],
    },
  },
  "wellness-spa": {
    name: "Wellness & Luxury Spa",
    vietnameseName: "Chăm Sóc Sức Khỏe & Trị Liệu Spa Thượng Hạng",
    modules: {
      "spa-rituals": spaRituals as TourismDictionaryEntry[],
      "holistic-wellness": holisticWellness as TourismDictionaryEntry[],
      "beauty-skincare": beautySkincare as TourismDictionaryEntry[],
    },
  },
  "mice-events": {
    name: "MICE & Events",
    vietnameseName: "Hội Nghị, Yến Tiệc & Sự Kiện Cao Cấp",
    modules: {
      "conferences-banquets": conferencesBanquets as TourismDictionaryEntry[],
      "luxury-weddings": luxuryWeddings as TourismDictionaryEntry[],
      "corporate-incentives": corporateIncentives as TourismDictionaryEntry[],
    },
  },
  "recreation-sports": {
    name: "Recreation & Marine Sports",
    vietnameseName: "Thể Thao Biển, Golf & Hoạt Động Nghỉ Dưỡng",
    modules: {
      "championship-golf": championshipGolf as TourismDictionaryEntry[],
      "marine-watersports": marineWatersports as TourismDictionaryEntry[],
      "resort-leisure": resortLeisure as TourismDictionaryEntry[],
    },
  },
};

// Unified flat list of all entries enriched with French translations
const RAW_TOURISM_DICTIONARY: TourismDictionaryEntry[] = [
  ...(checkinRooms as TourismDictionaryEntry[]),
  ...(housekeepingServices as TourismDictionaryEntry[]),
  ...(billingSettlement as TourismDictionaryEntry[]),
  ...(excursionsItinerary as TourismDictionaryEntry[]),
  ...(ecotourismAdventure as TourismDictionaryEntry[]),
  ...(localAttractions as TourismDictionaryEntry[]),
  ...(dalatActivities as TourismDictionaryEntry[]),
  ...(fineDiningService as TourismDictionaryEntry[]),
  ...(hauteGastronomyMichelin as TourismDictionaryEntry[]),
  ...(specialtyCafePatisserie as TourismDictionaryEntry[]),
  ...(dietaryAllergens as TourismDictionaryEntry[]),
  ...(barBeverage as TourismDictionaryEntry[]),
  ...(airportChauffeur as TourismDictionaryEntry[]),
  ...(maritimeCruises as TourismDictionaryEntry[]),
  ...(railLocalTransit as TourismDictionaryEntry[]),
  ...(historicMonuments as TourismDictionaryEntry[]),
  ...(traditionsCrafts as TourismDictionaryEntry[]),
  ...(etiquetteCustoms as TourismDictionaryEntry[]),
  ...(serviceRecovery as TourismDictionaryEntry[]),
  ...(conciergePrivileges as TourismDictionaryEntry[]),
  ...(specialOccasions as TourismDictionaryEntry[]),
  ...(spaRituals as TourismDictionaryEntry[]),
  ...(holisticWellness as TourismDictionaryEntry[]),
  ...(beautySkincare as TourismDictionaryEntry[]),
  ...(conferencesBanquets as TourismDictionaryEntry[]),
  ...(luxuryWeddings as TourismDictionaryEntry[]),
  ...(corporateIncentives as TourismDictionaryEntry[]),
  ...(championshipGolf as TourismDictionaryEntry[]),
  ...(marineWatersports as TourismDictionaryEntry[]),
  ...(resortLeisure as TourismDictionaryEntry[]),
];

export const TOURISM_DICTIONARY: TourismDictionaryEntry[] = RAW_TOURISM_DICTIONARY.map((entry) => {
  const fr = FRENCH_ENTRY_MAPPINGS[entry.id];
  if (fr) {
    return {
      ...entry,
      frenchTerm: fr.frenchTerm,
      frenchIpa: fr.frenchIpa,
      sampleSentenceFr: fr.sampleSentenceFr,
    };
  }
  return entry;
});

export const TOURISM_CATEGORIES = [
  "Hotel & Front Office",
  "Tours & Sightseeing",
  "Dining & Gastronomy",
  "Transit & Transportation",
  "Cultural Heritage",
  "VIP Guest Relations",
  "Wellness & Luxury Spa",
  "MICE & Events",
  "Recreation & Marine Sports",
] as const;

export const CATEGORY_METADATA: Record<
  string,
  {
    vietnameseName: string;
    viTitle: string;
    description: string;
    countDesc: string;
    iconName: string;
    colorClasses: {
      badge: string;
      bgLight: string;
      border: string;
      accent: string;
    };
  }
> = {
  "Hotel & Front Office": {
    vietnameseName: "Nghiệp vụ Tiền sảnh & Khách sạn",
    viTitle: "Tiền Sảnh & Khách Sạn",
    countDesc: "Nghiệp vụ Check-in, Buồng phòng & Thanh toán cao cấp",
    description: "Thuật ngữ chuyên sâu dành cho Lễ tân, Quản lý sảnh, Buồng phòng và Đặt phòng cao cấp.",
    iconName: "Hotel",
    colorClasses: {
      badge: "bg-amber-100 text-amber-900 border-amber-300",
      bgLight: "bg-amber-50/50",
      border: "border-amber-200",
      accent: "text-amber-800",
    },
  },
  "Tours & Sightseeing": {
    vietnameseName: "Tham quan & Tuyến điểm Du lịch",
    viTitle: "Tour & Tuyến Điểm",
    countDesc: "Lịch trình tour, du lịch sinh thái & di sản thiên nhiên",
    description: "Từ vựng hướng dẫn viên, tour thiết kế riêng, di sản thiên nhiên và du lịch sinh thái.",
    iconName: "Compass",
    colorClasses: {
      badge: "bg-emerald-100 text-emerald-900 border-emerald-300",
      bgLight: "bg-emerald-50/50",
      border: "border-emerald-200",
      accent: "text-emerald-800",
    },
  },
  "Dining & Gastronomy": {
    vietnameseName: "Ẩm thực Michelin, Nhà hàng & Specialty Café",
    viTitle: "Ẩm Thực, Fine Dining & Café",
    countDesc: "Haute Gastronomie, Specialty Café, Barista, Pâtisserie & Sommelier",
    description: "Thuật ngữ Fine Dining chuẩn Michelin, nghệ thuật pha chế Specialty Café & Barista, bánh ngọt Pháp Pâtisserie, Trà chiều và Sommelier.",
    iconName: "Utensils",
    colorClasses: {
      badge: "bg-rose-100 text-rose-900 border-rose-300",
      bgLight: "bg-rose-50/50",
      border: "border-rose-200",
      accent: "text-rose-800",
    },
  },
  "Transit & Transportation": {
    vietnameseName: "Vận chuyển & Đưa đón Sân bay",
    viTitle: "Vận Chuyển & Đưa Đón",
    countDesc: "Chauffeur, thủy phi cơ, tàu biển VIP & thủ tục sân bay",
    description: "Xe riêng hạng sang, thông quan ưu tiên, du thuyền, thủy phi cơ và tàu hỏa di sản.",
    iconName: "Plane",
    colorClasses: {
      badge: "bg-sky-100 text-sky-900 border-sky-300",
      bgLight: "bg-sky-50/50",
      border: "border-sky-200",
      accent: "text-sky-800",
    },
  },
  "Cultural Heritage": {
    vietnameseName: "Di sản Văn hóa & Phong tục Bản địa",
    viTitle: "Di Sản & Văn Hóa",
    countDesc: "Hoàng thành, chùa chiền, làng nghề thủ công & lễ hội Tết",
    description: "Kiến trúc cung đình, làng nghề thủ công, lễ nghi chùa chiền và phong tục Tết truyền thống.",
    iconName: "Landmark",
    colorClasses: {
      badge: "bg-purple-100 text-purple-900 border-purple-300",
      bgLight: "bg-purple-50/50",
      border: "border-purple-200",
      accent: "text-purple-800",
    },
  },
  "VIP Guest Relations": {
    vietnameseName: "Quan hệ Khách VIP & Xử lý Khiếu nại",
    viTitle: "Khách VIP & Xử Lý Sự Cố",
    countDesc: "Chuẩn mực Forbes 5 sao, Les Clefs d'Or & quản gia riêng",
    description: "Chuẩn mực Forbes 5 sao, Les Clefs d'Or, nghệ thuật de-escalation và chăm sóc cá nhân hóa.",
    iconName: "Sparkles",
    colorClasses: {
      badge: "bg-stone-100 text-stone-900 border-stone-300",
      bgLight: "bg-stone-50/50",
      border: "border-stone-200",
      accent: "text-stone-800",
    },
  },
  "Wellness & Luxury Spa": {
    vietnameseName: "Chăm sóc Sức khỏe & Spa Trị liệu",
    viTitle: "Spa & Sức Khỏe Toàn Diện",
    countDesc: "Massage hương thơm, đá nóng bazan, onsen khoáng & chuông xoay",
    description: "Nghi thức spa cao cấp, trị liệu bấm huyệt, thiền định chánh niệm, suối khoáng nóng và chăm sóc sắc đẹp.",
    iconName: "Flower2",
    colorClasses: {
      badge: "bg-teal-100 text-teal-900 border-teal-300",
      bgLight: "bg-teal-50/50",
      border: "border-teal-200",
      accent: "text-teal-800",
    },
  },
  "MICE & Events": {
    vietnameseName: "Hội nghị, Yến tiệc & Sự kiện MICE",
    viTitle: "Hội Nghị & Yến Tiệc",
    countDesc: "Sảnh tiệc Grand Ballroom, dịch cabin, gala dinner & tiệc cưới bãi biển",
    description: "Thuật ngữ MICE, dàn dựng sân khấu, lễ tân ngoại giao, dạ tiệc sang trọng và tổ chức hôn lễ điểm đến.",
    iconName: "Briefcase",
    colorClasses: {
      badge: "bg-indigo-100 text-indigo-900 border-indigo-300",
      bgLight: "bg-indigo-50/50",
      border: "border-indigo-200",
      accent: "text-indigo-800",
    },
  },
  "Recreation & Marine Sports": {
    vietnameseName: "Thể thao Biển, Golf & Giải trí Nghỉ dưỡng",
    viTitle: "Golf & Thể Thao Biển",
    countDesc: "Sân golf PGA, caddie riêng, mô tô nước Jet Ski, dù lượn & cabana",
    description: "Sân golf championship, dịch vụ caddie, lặn ngắm san hô Seabob, dù lượn parasailing và tiện ích resort.",
    iconName: "Waves",
    colorClasses: {
      badge: "bg-cyan-100 text-cyan-900 border-cyan-300",
      bgLight: "bg-cyan-50/50",
      border: "border-cyan-200",
      accent: "text-cyan-800",
    },
  },
};
