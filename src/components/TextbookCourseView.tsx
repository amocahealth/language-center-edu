import React, { useState, useMemo } from "react";
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Copy,
  Check,
  Award,
  Layers,
  HelpCircle,
  FileCheck,
  Printer,
  ShieldCheck,
  UserCheck,
  Languages,
  ArrowRight,
  Utensils,
  Hotel,
  Wine,
  Compass,
  Star,
  BookText,
  Volume2,
} from "lucide-react";
import { CURRICULUM_MODULES } from "../data/curriculum";
import { CurriculumModule, ThemedConversation, TeachingLanguage } from "../types";
import { playHospitalitySpeech } from "../utils/audioUtils";
import {
  FRENCH_HOSPITALITY_PHRASES,
  FRENCH_CULINARY_TERMS,
  FRENCH_PRONUNCIATION_GUIDE,
  FRENCH_DIPLOMATIC_HONORIFICS,
  FRENCH_HOSPITALITY_DIALOGUES,
} from "../data/frenchHospitalityData";

import { useAuthAndCloud } from "../contexts/AuthAndCloudContext";

interface TextbookCourseViewProps {
  initialModuleId?: string;
  onGoToLexicon?: () => void;
}

export function TextbookCourseView({ initialModuleId }: TextbookCourseViewProps) {
  const {
    completedModuleIds,
    toggleCompletedModule,
    recordQuizScore,
    publishedUpskillingLessons,
  } = useAuthAndCloud();
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    initialModuleId || CURRICULUM_MODULES[0]?.id || "module-1-front-desk"
  );
  const [activeTab, setActiveTab] = useState<
    "overview" | "dialogues" | "vocabulary" | "sop" | "french" | "quiz"
  >("overview");
  const [teachingLang, setTeachingLang] = useState<TeachingLanguage>("all");
  const [copiedTurnId, setCopiedTurnId] = useState<string | null>(null);

  // Quiz state for working people to test their knowledge
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  const allModules: CurriculumModule[] = useMemo(() => {
    const cloudMapped: CurriculumModule[] = publishedUpskillingLessons.map(
      (cl, idx) => ({
        id: cl.id,
        number: CURRICULUM_MODULES.length + idx + 1,
        title: cl.titleEn,
        titleFr: cl.titleFr,
        titleVi: cl.titleVi,
        subtitle: cl.subtitleVi,
        subtitleFr: cl.titleFr,
        subtitleVi: cl.subtitleVi,
        department: "Food & Beverage",
        iconName: "Sparkles",
        description: cl.corePrincipleVi,
        descriptionFr: cl.keyPhraseFr,
        descriptionVi: cl.corePrincipleVi,
        objectives: [cl.doGuidelineVi, cl.subtitleVi],
        objectivesFr: [cl.keyPhraseFr],
        objectivesVi: [cl.doGuidelineVi],
        vocabulary: [
          {
            id: `${cl.id}-v1`,
            luxuryPhrase: cl.keyPhraseEn,
            luxuryPhraseFr: cl.keyPhraseFr,
            luxuryPhraseVi: cl.keyPhraseVi,
            casualToAvoid: cl.dontGuidelineVi,
            phoneticIpa: "/—/",
            department: "Food & Beverage",
            contextUsage: cl.department,
            explanation: cl.corePrincipleVi,
            explanationVi: cl.doGuidelineVi,
          },
        ],
        pronunciationDrills: [],
        scenarios: [],
        conversations: [],
        taxonomy: {
          division: "Food & Beverage Division",
          competencyLevel: "Essential 5-Star",
          skills: [cl.department, "5-Star Protocol"],
          forbesStandards: ["FB-01"],
          tags: [cl.department],
        },
      })
    );
    return [...CURRICULUM_MODULES, ...cloudMapped];
  }, [publishedUpskillingLessons]);

  const activeModule: CurriculumModule = useMemo(() => {
    return (
      allModules.find((m) => m.id === selectedModuleId) || allModules[0]
    );
  }, [allModules, selectedModuleId]);

  const activeConversations: ThemedConversation[] = activeModule?.conversations || [];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTurnId(id);
    setTimeout(() => setCopiedTurnId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // SOP Steps specific to each department (Trilingual 4-Step Gold Standard)
  const getSopSteps = (dept: string) => {
    switch (dept) {
      case "Front Office":
        return [
          {
            step: "01",
            title: "Pre-Arrival & Profile Audit",
            frenchTitle: "Audit Pré-Arrivée & Historique Client",
            vietnameseTitle: "Kiểm tra trước giờ khách đến & Hồ sơ lưu trú",
            action: "Rà soát lịch sử lưu trú, sở thích cá nhân (gối, tầng, thức uống), sắp xếp phòng suite hướng nhìn đẹp nhất và chuẩn bị thư chào mừng ký tay của Tổng Giám đốc.",
          },
          {
            step: "02",
            title: "The Aristocratic Greeting",
            frenchTitle: "L'Accueil Aristocratique Protocolé",
            vietnameseTitle: "Nghi thức chào đón trang trọng bằng danh xưng",
            action: "Chào đón khách trong vòng 30 giây khi bước vào sảnh, cúi đầu nhẹ 15 độ, phát âm chuẩn xác tên họ và danh xưng (Mr./Ms./Lord/Dr./Monsieur le Baron). Tuyệt đối không để khách chờ đợi ở quầy.",
          },
          {
            step: "03",
            title: "Discreet In-Suite Registration",
            frenchTitle: "Enregistrement Discret en Suite",
            vietnameseTitle: "Làm thủ tục nhận phòng riêng tư tại phòng ngủ",
            action: "Đối với khách VIP/Penthouse, hộ tống trực tiếp lên phòng bằng thang máy riêng, mời khăn ấm ướp hương sả chanh và hoàn tất chữ ký điện tử trên iPad tại phòng.",
          },
          {
            step: "04",
            title: "Unstated Need Anticipation & Follow-Through",
            frenchTitle: "Anticipation des Besoins & Suivi Attentionné",
            vietnameseTitle: "Dự đoán nhu cầu chưa nói & Chăm sóc tận tâm",
            action: "Hỏi thăm nhẹ nhàng về kế hoạch buổi tối, thông báo sẵn dịch vụ là ủi trang phục dạ tiệc và lưu ý giờ báo thức mong muốn vào hệ thống nội bộ.",
          },
        ];
      case "Concierge":
        return [
          {
            step: "01",
            title: "Haute Curation & Impossibility Overcoming",
            frenchTitle: "Curation d'Excellence & Dépassement de l'Impossible",
            vietnameseTitle: "Tiếp nhận nguyện vọng & Biến điều không thể thành có thể",
            action: "Không bao giờ nói 'Không' trước các yêu cầu đặt bàn kín chỗ hay vé nhà hát hết hạn; vận dụng mạng lưới Les Clefs d'Or để thu xếp vị trí đẹp nhất cho khách.",
          },
          {
            step: "02",
            title: "Private Cultural & Atelier Access",
            frenchTitle: "Accès Privé aux Musées & Ateliers d'Art",
            vietnameseTitle: "Sắp xếp quyền tham quan độc quyền bảo tàng & phòng tranh kín",
            action: "Thiết kế lịch trình tham quan ngoài giờ đóng cửa, có chuyên gia giám tuyển hoặc người quản lý xưởng nghệ thuật đích thân tiếp đón.",
          },
          {
            step: "03",
            title: "Chauffeured Limousine & Transit Seamlessness",
            frenchTitle: "Coordination de Limousine Privée & Transferts Fluides",
            vietnameseTitle: "Điều phối xe sang Chauffeur & Đưa đón thông suốt",
            action: "Đảm bảo xe đón chờ sẵn tại sảnh trước 15 phút, nước suối ướp lạnh, khăn ướt thơm và tài xế mặc đồng phục trang nghiêm chào đón bằng danh xưng.",
          },
          {
            step: "04",
            title: "Post-Experience debrief & Bespoke Follow-up",
            frenchTitle: "Débriefing Post-Expérience & Suivi Personnalisé",
            vietnameseTitle: "Hỏi thăm cảm nhận sau chuyến đi & Lưu trữ sở thích cá nhân",
            action: "Hỏi thăm tế nhị cảm nghĩ của khách về bữa tối hoặc buổi hòa nhạc ngay khi khách trở về sảnh, cập nhật sở thích mới vào hồ sơ lưu trú.",
          },
        ];
      case "Food & Beverage":
        return [
          {
            step: "01",
            title: "Warm Seating & Coat Assistance",
            frenchTitle: "Accueil Chaleureux & Vestiaire Délicat",
            vietnameseTitle: "Đón tiếp tại cửa & Kéo ghế, cất áo khoác",
            action: "Đón tiếp bằng tên đặt bàn, hỗ trợ treo áo khoác dạ, kéo ghế nhẹ nhàng và đặt khăn ăn bằng vải lanh vào đùi khách từ phía bên phải.",
          },
          {
            step: "02",
            title: "Water Service & Allergen Inquiries",
            frenchTitle: "Service des Eaux & Vigilance Allergènes",
            vietnameseTitle: "Phục vụ nước khoáng & Kiểm tra dị ứng thực phẩm",
            action: "Hỏi sở thích nước khoáng tĩnh (Still / Eau plate) hay có gas (Sparkling / Eau gazeuse); hỏi trang trọng về tiền sử dị ứng thực phẩm của từng vị khách.",
          },
          {
            step: "03",
            title: "Synchronized Service Presentation",
            frenchTitle: "Service Synchronisé & Récit Culinaire",
            vietnameseTitle: "Ra món đồng bộ & Thuyết minh ẩm thực",
            action: "Đặt đĩa món ăn xuống bàn đồng thời cho toàn bộ bàn tiệc; người phục vụ đứng bên phải, giới thiệu ngắn gọn 2 câu về triết lý món ăn của Bếp trưởng và nguyên liệu đặc hữu.",
          },
          {
            step: "04",
            title: "Crumb Sweeping & Discreet Folio Settlement",
            frenchTitle: "Ramassage des Miettes & Folio en Buvard",
            vietnameseTitle: "Gạt vụn bánh & Thanh toán tế nhị trong bìa da",
            action: "Dùng dụng cụ gạt vụn bánh chuyên dụng trước khi dọn món tráng miệng; trao hóa đơn folio trong bìa da trang trọng, úp mặt số tiền xuống để bảo mật tính riêng tư.",
          },
        ];
      case "Butler Service":
        return [
          {
            step: "01",
            title: "Private In-Suite Introduction & Preference Audit",
            frenchTitle: "Présentation Déférente & Recueil des Préférences en Suite",
            vietnameseTitle: "Chào diện kiến trang trọng tại Suite & Ghi nhận thói quen",
            action: "Cúi đầu chào cung kính tại phòng khách Suite, tự giới thiệu là Quản gia riêng, ghi nhận lịch trình biểu diễn dạ hội và yêu cầu thức uống hàng ngày.",
          },
          {
            step: "02",
            title: "Luggage Unpacking & Garment Steaming Precision",
            frenchTitle: "Déballage Millimétré & Défroissage Vapeur Haute Couture",
            vietnameseTitle: "Sắp xếp hành lý chuẩn mực & Ủi hơi nước trang phục dạ hội",
            action: "Mở vali cẩn thận bằng găng tay trắng, treo âu phục và váy dạ hội bằng móc gỗ chuyên dụng, ủi hơi nước thẳng nếp trước giờ tiệc.",
          },
          {
            step: "03",
            title: "Artisanal Tea & In-Room Dining Service",
            frenchTitle: "Service Cérémoniel du Thé & Dîner Privé en Suite",
            vietnameseTitle: "Nghi thức trà chiều & Phục vụ ẩm thực riêng tư tại phòng",
            action: "Bày biện bàn tiệc bằng dao dĩa bạc Christofle và hoa tươi, phục vụ từng món nóng sốt đúng giờ khách mong muốn.",
          },
          {
            step: "04",
            title: "Pre-Departure Packing & Fond Farewell",
            frenchTitle: "Rangement Soigné Avant Départ & Adieux Chaleureux",
            vietnameseTitle: "Gấp xếp hành lý trước giờ trả phòng & Tiễn biệt nồng hậu",
            action: "Bọc giấy lụa cho từng lớp trang phục quý giá khi xếp vào vali, hộ tống khách xuống sảnh và trao tặng món quà lưu niệm ý nghĩa.",
          },
        ];
      case "Guest Relations":
        return [
          {
            step: "01",
            title: "Empathetic Active Listening (L.A.S.T.)",
            frenchTitle: "Écoute Active Empathique (Méthode L.A.S.T.)",
            vietnameseTitle: "Lắng nghe thấu cảm chủ động không ngắt lời",
            action: "Dành toàn bộ sự chú ý, ghi chép chi tiết nguyên nhân khiến khách không hài lòng, gật đầu thấu cảm và tuyệt đối không đổ lỗi bộ phận khác.",
          },
          {
            step: "02",
            title: "Personal Ownership & Sincere Apology",
            frenchTitle: "Prise en Charge Personnelle & Excuse Institutionnelle",
            vietnameseTitle: "Nhận lãnh trách nhiệm cá nhân & Xin lỗi chân thành",
            action: "Phát biểu câu thần chú dịch vụ: 'Tôi xin nhận lãnh trách nhiệm cá nhân để giải quyết sự cố này ngay lập tức cho Ngài.'",
          },
          {
            step: "03",
            title: "Instant Redress & Superior Upgrade",
            frenchTitle: "Résolution Immédiate & Surclassement Généreux",
            vietnameseTitle: "Giải quyết tức thời & Đền bù vượt trên mong đợi",
            action: "Đưa ra giải pháp dứt điểm trong vòng 15 phút, chủ động nâng hạng phòng hoặc chiêu đãi bữa tối cao cấp với sự đồng ý của khách.",
          },
          {
            step: "04",
            title: "Heartfelt Follow-up & Restored Loyalty",
            frenchTitle: "Suivi Attentionné & Rétablissement de la Fidélité",
            vietnameseTitle: "Theo dõi tận tâm & Tái thiết lập lòng tin trọn vẹn",
            action: "Gửi thư tay và đĩa trái cây tươi tới phòng kèm lời hỏi thăm, trực tiếp tiễn khách khi rời khách sạn để đảm bảo khách hài lòng 100%.",
          },
        ];
      case "Housekeeping & Engineering":
        return [
          {
            step: "01",
            title: "Forbes 80-Point Suite Audit & Hygiene Rigor",
            frenchTitle: "Audit de Suite Forbes en 80 Points & Hygiène Irréprochable",
            vietnameseTitle: "Kiểm tra phòng theo 80 tiêu chí Forbes & Vệ sinh tuyệt đối",
            action: "Kiểm tra mọi góc khuất, từ độ sáng đèn trang trí, nhiệt độ điều hòa 22°C đến đường may thẳng tắp trên gối lụa Ai Cập.",
          },
          {
            step: "02",
            title: "Evening Turndown & Aromatherapy Ambience",
            frenchTitle: "Service du Soir (Turndown) & Ambiance Olfactive Apaisante",
            vietnameseTitle: "Nghi thức dọn giường buổi tối & Xông tinh dầu thư thái",
            action: "Gấp chăn góc 45 độ, đặt dép đi trong phòng cạnh giường kèm tấm thảm lót chân, thắp hương tinh dầu oải hương dịu nhẹ.",
          },
          {
            step: "03",
            title: "Ergonomic Pillow Menu Customization",
            frenchTitle: "Personnalisation du Menu d'Oreillers Ergonomiques",
            vietnameseTitle: "Thay gối theo sở thích giấc ngủ của từng vị khách",
            action: "Cung cấp gối lông ngỗng Ba Lan, gối kiều mạch hoặc gối cao su non chống mỏi cổ theo phiếu yêu cầu của khách.",
          },
          {
            step: "04",
            title: "Discreet Cord Management & Lost & Found Sealing",
            frenchTitle: "Organisation Discrète des Câbles & Protocole Objets Oubliés",
            vietnameseTitle: "Gọn gàng dây sạc điện tử & Niêm phong đồ bỏ quên",
            action: "Cuộn gọn dây sạc thiết bị điện tử bằng dây da cài sang trọng; niêm phong đồ vật bỏ quên vào túi chuyên dụng bảo mật.",
          },
        ];
      case "Wellness & Spa":
        return [
          {
            step: "01",
            title: "Consultation & Tailored Scent Selection",
            frenchTitle: "Consultation Holistique & Sélection Olfactive",
            vietnameseTitle: "Thăm khám thể trạng & Lựa chọn hương tinh dầu trị liệu",
            action: "Mời trà thảo mộc chào mừng, thăm khám vùng cơ căng thẳng và để khách trực tiếp chọn tinh dầu trị liệu theo trực giác.",
          },
          {
            step: "02",
            title: "Sanctuary Foot Cleansing & Singing Bowl Ritual",
            frenchTitle: "Bain de Pieds Cérémoniel & Résonance des Bols Chantants",
            vietnameseTitle: "Ngâm chân thảo dược & Khởi động bằng chuông xoay Tây Tạng",
            action: "Rửa chân bằng nước hoa hồng ấm và muối khoáng, gõ chuông xoay để thanh lọc tâm trí và đưa khách vào trạng thái thiền định.",
          },
          {
            step: "03",
            title: "Synchronized Signature Body Therapy",
            frenchTitle: "Thérapie Corporelle Signature Synchronisée",
            vietnameseTitle: "Thực hiện liệu trình xoa bóp chuyên sâu nhịp nhàng",
            action: "Tác động chính xác vào các huyệt đạo mỏi mệt, kiểm tra áp lực ấn lực với khách và duy trì hơi thở thư thái suốt liệu trình.",
          },
          {
            step: "04",
            title: "Post-Treatment Recovery & Herbal Hydration",
            frenchTitle: "Repos Post-Soin & Hydratation aux Éléments Naturels",
            vietnameseTitle: "Nghỉ ngơi phục hồi & Bổ sung nước ấm thảo mộc",
            action: "Mời khách về phòng thư giãn tĩnh lặng, thưởng thức trà gừng mật ong hữu cơ và tư vấn bài tập giãn cơ tại nhà.",
          },
        ];
      case "MICE & Events":
        return [
          {
            step: "01",
            title: "State Protocol & Diplomatic Precedence Seating",
            frenchTitle: "Protocole d'État & Ordre de Préséance Diplomatique",
            vietnameseTitle: "Nghi thức quốc gia & Bố trí chỗ ngồi theo thứ bậc ngoại giao",
            action: "Xác thực danh sách khách mời quốc tế, bố trí quốc kỳ đúng quy chuẩn LHQ và in bảng tên mạ vàng chuẩn xác từng chức vụ.",
          },
          {
            step: "02",
            title: "Audiovisual Rehearsal & Simultaneous Interpreting",
            frenchTitle: "Répétition Audiovisuelle & Cabines de Traduction Simultanée",
            vietnameseTitle: "Tổng duyệt âm thanh ánh sáng & Ca-bin dịch song song",
            action: "Kiểm tra kỹ thuật micro đại biểu, tai nghe dịch thuật đa ngôn ngữ và kịch bản trình chiếu slide trước giờ G 60 phút.",
          },
          {
            step: "03",
            title: "Banqueting Synchronicity at the Master Cue",
            frenchTitle: "Service Synchronisé au Signal du Maître de Cérémonie",
            vietnameseTitle: "Phục vụ đại tiệc đồng loạt theo hiệu lệnh chỉ huy",
            action: "Hàng trăm nhân viên phục vụ đồng loạt tiến vào bàn tiệc, đặt món ăn chuẩn xác theo nhịp nhạc ngoại giao trang trọng.",
          },
          {
            step: "04",
            title: "Dignitary Motorcade Escort & Protocol Debrief",
            frenchTitle: "Escorte du Cortège Officiel & Bilan Protocolaire",
            vietnameseTitle: "Tiễn đoàn xe nguyên thủ & Đánh giá biên bản sự kiện",
            action: "Hộ tống phái đoàn ra đoàn xe chuyên dụng với hàng rào danh dự, tổng kết ghi nhận phản hồi của ban thư ký đoàn.",
          },
        ];
      case "Recreation & Golf":
        return [
          {
            step: "01",
            title: "Tee-Time Verification & Dedicated Caddie Master Pairing",
            frenchTitle: "Attribution du Tee-Time & Jumelage avec le Caddie Master",
            vietnameseTitle: "Xác nhận giờ phát bóng & Giao Caddie chuyên nghiệp",
            action: "Đón tiếp tại Clubhouse, kiểm tra bộ gậy và ghép cặp Caddie Master am hiểu hướng gió và độ dốc của sân PGA.",
          },
          {
            step: "02",
            title: "Course Strategy Briefing & Hydration Staging",
            frenchTitle: "Briefing Stratégique du Parcours & Rafraîchissements",
            vietnameseTitle: "Phổ biến chiến thuật hố golf & Tiếp nước giải khát lạnh",
            action: "Cung cấp bản đồ hố 3D, khăn ướp lạnh, bóng golf Titleist Pro V1 mới và nước khoáng điện giải trên xe buggy.",
          },
          {
            step: "03",
            title: "Private Yacht & Marine Sports Safety Briefing",
            frenchTitle: "Affrètement Nautique & Sécurité en Mer",
            vietnameseTitle: "Điều phối du thuyền riêng & An toàn thể thao mặt nước",
            action: "Thuyền trưởng phổ biến áo phao tự phồng, hải trình ngắm hoàng hôn và chuẩn bị ván chèo SUP cùng thiết bị lặn biển.",
          },
          {
            step: "04",
            title: "19th Hole Clubhouse Hospitality & Equipment Detailing",
            frenchTitle: "Accueil au 19ème Trou & Nettoyage Méticuleux des Clubs",
            vietnameseTitle: "Nghỉ ngơi tại Hố 19 Clubhouse & Vệ sinh bộ gậy sáng bóng",
            action: "Chào đón tại sảnh lounge với ly cocktail giải khát, lau bóng và đánh bóng mặt gậy golf trả lại túi gậy hoàn mỹ.",
          },
        ];
      default:
        return [
          {
            step: "01",
            title: "Immediate Recognition & Eye Contact",
            frenchTitle: "Reconnaissance Immédiate & Contact Visuel",
            vietnameseTitle: "Giao tiếp bằng mắt & Nhận diện khách hàng tức thì",
            action: "Dừng mọi công việc hành chính đang làm dở, ngẩng đầu mỉm cười ấm áp và chào đón khách trong vòng 3 giây đầu tiên.",
          },
          {
            step: "02",
            title: "Active Empathetic Listening",
            frenchTitle: "Écoute Active & Empathie Profonde",
            vietnameseTitle: "Lắng nghe chủ động & Thấu cảm sâu sắc",
            action: "Gật đầu nhẹ để xác nhận thông tin, ghi chép cẩn thận các yêu cầu đặc biệt và không ngắt lời khi khách đang trình bày mong muốn.",
          },
          {
            step: "03",
            title: "Gold-Standard Execution",
            frenchTitle: "Exécution Selon les Normes d'Excellence",
            vietnameseTitle: "Thực thi chuẩn mực dịch vụ 5 sao vượt trội",
            action: "Thay thế mọi từ thông tục bằng ngôn phong thượng hạng; xác nhận thời gian hoàn tất chính xác và cam kết xử lý hoàn mỹ.",
          },
          {
            step: "04",
            title: "Warm Closure & Lasting Impression",
            frenchTitle: "Clôture Élégante & Impression Mémorable",
            vietnameseTitle: "Khép lại chu đáo & Tạo ấn tượng sâu sắc",
            action: "Chúc quý khách tận hưởng trọn vẹn trải nghiệm, đứng tiễn bằng ánh mắt thân thiện cho đến khi khách bước qua tầm nhìn.",
          },
        ];
    }
  };

  // Upskilling Quiz Questions for working adults (10 Comprehensive questions)
  const quizQuestions = [
    {
      id: "q1",
      question: "Khi khách VIP vừa bước vào sảnh lễ tân sau chuyến bay dài, câu chào nào thể hiện chuẩn mực Forbes 5 sao?",
      options: [
        "A. 'Hello, do you have a reservation? Please wait a minute.'",
        "B. 'A very warm welcome to The Grand Palace, Lord Sterling. It is our absolute privilege to have you with us today.'",
        "C. 'Welcome back! Fill out this form and take the elevator on your left.'",
        "D. 'Hi there, let me check the computer to see if your room is ready.'",
      ],
      correct: 1,
      explanation: "Lựa chọn B sử dụng danh xưng quý tộc ('Lord Sterling'), từ ngữ tôn vinh ('our absolute privilege') và loại bỏ hoàn toàn sự cứng nhắc giao dịch.",
    },
    {
      id: "q2",
      question: "Trong quy chuẩn ẩm thực Fine Dining, khi hỏi về dị ứng thực phẩm của thực khách tại bàn, nhân viên nên nói câu nào?",
      options: [
        "A. 'Anybody allergic to anything here?'",
        "B. 'Do you guys eat seafood or nuts?'",
        "C. 'May I inquire whether anyone at the table has any dietary preferences or allergen considerations we should take utmost care of?'",
        "D. 'Tell me now if you have allergies because the chef is very busy.'",
      ],
      correct: 2,
      explanation: "Lựa chọn C là mẫu câu lịch thiệp, chu đáo mang tính bảo hộ cao nhất ('take utmost care of'), phù hợp hoàn hảo với tiêu chuẩn Forbes Travel Guide.",
    },
    {
      id: "q3",
      question: "Khi khách phàn nàn về sự cố điều hòa trong phòng ngủ (Service Recovery), nguyên tắc vàng L.A.S.T yêu cầu điều gì?",
      options: [
        "A. Giải thích rằng đây là lỗi của bộ phận kỹ thuật bảo trì và không thuộc trách nhiệm của bạn.",
        "B. Lắng nghe, nhận lãnh trách nhiệm cá nhân ('personal ownership'), xin lỗi chân thành và đưa ra giải pháp bồi hoàn tức thời.",
        "C. Khuyên khách tự mở cửa sổ để đón gió biển cho mát mẻ.",
        "D. Bảo khách đợi đến sáng hôm sau để ban quản lý xử lý.",
      ],
      correct: 1,
      explanation: "Trong khách sạn 5 sao, nhân viên không bao giờ đổ lỗi cho bộ phận khác mà luôn nhận lãnh trách nhiệm cá nhân ('I am taking personal ownership of this matter') để bảo đảm xử lý triệt để.",
    },
    {
      id: "q4",
      question: "Trong tiếng Pháp chuyên ngành nhà hàng Michelin (Gastronomie), khi dọn món chính lên bàn cho khách, câu chúc nào là thanh lịch nhất?",
      options: [
        "A. 'Mangez bien !' (Ăn nhiều vào nhé)",
        "B. 'Bon appétit !' (Chúc ngon miệng - câu nói thông dụng dân dã)",
        "C. 'Je vous souhaite une excellente dégustation et un merveilleux moment gastronomique.' (Kính chúc quý khách một trải nghiệm thưởng thức tinh hoa ẩm thực)",
        "D. 'C'est fini, vous pouvez manger.' (Xong rồi, quý khách có thể ăn)",
      ],
      correct: 2,
      explanation: "Trong giới ẩm thực cao cấp và các nhà hàng Palace của Pháp, nhân viên bồi bàn thượng hạng tránh dùng câu bình dân 'Bon appétit' mà nói 'Excellente dégustation' để tôn vinh sự tinh tế của ẩm thực.",
    },
    {
      id: "q5",
      question: "Thuật ngữ Pháp 'Mise en place' trong ngành khách sạn - nhà hàng quốc tế có ý nghĩa cốt lõi là gì?",
      options: [
        "A. Rửa bát đĩa và dọn rác sau khi nhà hàng đóng cửa.",
        "B. Triết lý chuẩn bị tươm tất, đặt mọi thứ đúng vị trí và sẵn sàng tuyệt đối trước giờ đón khách.",
        "C. Tên của món tráng miệng bánh nướng socola chảy.",
        "D. Việc tính tiền và xuất hóa đơn VAT cho khách hàng.",
      ],
      correct: 1,
      explanation: "'Mise en place' (mọi thứ vào đúng chỗ) là nguyên tắc sống còn trong quản trị nhà hàng và dịch vụ buồng phòng 5 sao toàn cầu.",
    },
    {
      id: "q6",
      question: "Khi khách VIP người Pháp nói 'Je vous remercie', nhân viên phục vụ nên đáp lại bằng cụm từ lịch thiệp nào thay cho từ thông tục 'De rien'?",
      options: [
        "A. 'Pas de problème !' (Không có vấn đề gì)",
        "B. 'Je vous en prie, c'est un véritable plaisir.' (Kính thưa quý ngài, đó là niềm vinh hạnh to lớn của tôi)",
        "C. 'Oui, d'accord.' (Vâng, đồng ý)",
        "D. 'C'est normal.' (Bình thường thôi)",
      ],
      correct: 1,
      explanation: "Trong tiếng Pháp chuẩn mực 5 sao, 'Je vous en prie' hoặc 'C'est un véritable plaisir' là công thức phản hồi trang trọng bắt buộc, thay vì từ suồng sã 'De rien' hoặc 'Pas de problème'.",
    },
  ];

  const handleSelectQuizOption = (qId: string, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let correct = 0;
    quizQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correct) correct++;
    });
    return Math.round((correct / quizQuestions.length) * 100);
  };

  return (
    <div className="space-y-8 pb-16 print:p-0">
      {/* Book Cover / Textbook Masthead */}
      <div className="bg-[#1F1D1A] text-[#F5F2ED] rounded-3xl border border-[#A68966]/40 p-6 sm:p-10 shadow-xl relative overflow-hidden print:border-none print:bg-white print:text-black print:p-4">
        <div className="absolute top-4 right-6 text-[#A68966]/30 text-xs font-serif italic hidden sm:block">
          Upskilling Professional Coursebook 2026
        </div>

        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#A68966] bg-[#A68966]/10 text-[#CBB292] text-[10px] uppercase tracking-[0.25em] font-bold">
            <GraduationCap className="w-3.5 h-3.5" />
            Executive Upskilling Coursebook • Giáo Trình Nâng Cao Nghiệp Vụ Song Ngữ (Anh - Pháp)
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#F5F2ED] tracking-tight leading-tight print:text-black">
            Chương Trình Đào Tạo Chuẩn 5 Sao Quốc Tế
          </h1>
          <p className="text-xs sm:text-sm text-[#F5F2ED]/80 leading-relaxed font-light print:text-gray-700">
            Giáo trình nâng cao kỹ năng đàm thoại song ngữ (Tiếng Anh & Tiếng Pháp) cùng năng lực phục vụ thượng lưu dành cho nhân viên, 
            giám sát viên và nhà quản lý trong ngành Du lịch, Khách sạn cao cấp, Resort nghỉ dưỡng, Fine Dining và Dịch vụ Concierge.
          </p>

          {/* Badges & Meta info */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-2 text-xs text-[#CBB292] print:text-gray-600">
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#A68966]" />
              <strong>{allModules.length} Chuyên đề thực chiến</strong>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#A68966]" />
              <strong>Forbes & French Palace Standards</strong>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Languages className="w-4 h-4 text-[#A68966]" />
              <strong>Giảng dạy Tiếng Anh & Tiếng Pháp</strong>
            </span>
            <span className="hidden sm:inline">•</span>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#A68966]/20 hover:bg-[#A68966] text-[#F5F2ED] hover:text-black font-semibold transition print:hidden"
              title="In bản giáo trình tóm tắt"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In giáo trình</span>
            </button>
          </div>
        </div>
      </div>

      {/* Language Track Selector & Chapter Carousel */}
      <div className="space-y-4">
        {/* Language Track Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#1A1A1A]/10 shadow-xs">
          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-[#A68966]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F1D1A]">
              Ngôn ngữ giảng dạy (Teaching Languages):
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-[#1A1A1A]/8">
            <button
              onClick={() => setTeachingLang("all")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                teachingLang === "all"
                  ? "bg-[#1F1D1A] text-white shadow-xs"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              Song Ngữ (Anh & Pháp)
            </button>
            <button
              onClick={() => setTeachingLang("en")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                teachingLang === "en"
                  ? "bg-[#1F1D1A] text-white shadow-xs"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              🇬🇧 Chỉ Tiếng Anh
            </button>
            <button
              onClick={() => setTeachingLang("fr")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                teachingLang === "fr"
                  ? "bg-[#1F1D1A] text-white shadow-xs"
                  : "text-[#1F1D1A]/70 hover:text-[#1F1D1A]"
              }`}
            >
              🇫🇷 Chỉ Tiếng Pháp
            </button>
          </div>
        </div>

        {/* Chapter Selection Carousel */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#A68966]">
              Chọn Chương Giáo Trình ({allModules.length} Modules):
            </span>
            <span className="text-[#1A1A1A]/50 font-serif italic">
              Chương {activeModule.number} / {allModules.length} • {activeModule.department}
            </span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
            {allModules.map((mod) => {
              const isSelected = mod.id === selectedModuleId;
              const isDone = completedModuleIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    setSelectedModuleId(mod.id);
                    setActiveTab("overview");
                    setShowQuizResults(false);
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-left border transition-all shrink-0 flex items-center gap-2.5 ${
                    isSelected
                      ? "bg-[#1F1D1A] text-[#F5F2ED] border-[#A68966] shadow-sm font-semibold"
                      : "bg-white text-[#1F1D1A]/70 border-[#1A1A1A]/10 hover:border-[#A68966]/60 hover:text-[#1F1D1A]"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                      isDone
                        ? "bg-emerald-700 text-white"
                        : isSelected
                        ? "bg-[#A68966] text-[#1F1D1A]"
                        : "bg-[#EFEBE4] text-[#1F1D1A]"
                    }`}
                  >
                    {isDone ? "✓" : mod.number}
                  </div>
                  <div className="text-xs truncate max-w-[180px]">
                    {mod.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Chapter Content Card */}
      <div className="bg-[#FCFAF7] border border-[#1A1A1A]/12 rounded-3xl p-6 sm:p-9 shadow-sm space-y-6">
        {/* Module Header Bar */}
        <div className="border-b border-[#1A1A1A]/10 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-mono font-bold text-[#A68966]">
                <span>Chương {activeModule.number}</span>
                <span>•</span>
                <span>Bộ phận: {activeModule.department}</span>
                <span>•</span>
                <span>{activeModule.taxonomy?.division}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1D1A] mt-1">
                {teachingLang === "fr" && activeModule.titleFr ? activeModule.titleFr : activeModule.title}
              </h2>
              {activeModule.titleFr && (teachingLang === "all" || teachingLang === "fr") && (
                <div className="text-sm font-serif italic text-[#204a87] font-semibold mt-0.5">
                  🇫🇷 {activeModule.titleFr}
                </div>
              )}
              {activeModule.titleVi && (
                <div className="text-xs font-serif font-semibold text-[#8C6D46] mt-0.5">
                  🇻🇳 {activeModule.titleVi}
                </div>
              )}
              <p className="text-xs sm:text-sm font-serif italic text-[#A68966] mt-1">
                {activeModule.subtitle}
              </p>
              {activeModule.subtitleFr && (teachingLang === "all" || teachingLang === "fr") && (
                <p className="text-xs font-serif italic text-[#204a87]/80">
                  🇫🇷 {activeModule.subtitleFr}
                </p>
              )}
              {activeModule.subtitleVi && (
                <p className="text-xs font-serif italic text-[#8C6D46]/80">
                  🇻🇳 {activeModule.subtitleVi}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={() => void toggleCompletedModule(activeModule.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  completedModuleIds.includes(activeModule.id)
                    ? "bg-emerald-700 text-white"
                    : "bg-white border border-[#1A1A1A]/15 text-[#1F1D1A] hover:border-[#A68966]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {completedModuleIds.includes(activeModule.id)
                    ? "Đã hoàn thành Module"
                    : "Đánh dấu hoàn thành"}
                </span>
              </button>
              <span className="text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-[#A68966]/15 text-[#9E7D47] border border-[#A68966]/30">
                {activeModule.taxonomy?.competencyLevel || "Essential 5-Star"}
              </span>
            </div>
          </div>

          {/* Tab Navigation Within Chapter */}
          <div className="flex flex-wrap items-center gap-2 pt-5">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === "overview"
                  ? "bg-[#A68966] text-white shadow-xs"
                  : "bg-white text-[#1F1D1A]/70 hover:bg-[#EFEBE4]"
              }`}
            >
              1. Mục Tiêu & Lộ Trình
            </button>
            <button
              onClick={() => setActiveTab("dialogues")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === "dialogues"
                  ? "bg-[#A68966] text-white shadow-xs"
                  : "bg-white text-[#1F1D1A]/70 hover:bg-[#EFEBE4]"
              }`}
            >
              2. Kịch Bản Đàm Thoại ({activeConversations.length})
            </button>
            <button
              onClick={() => setActiveTab("vocabulary")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === "vocabulary"
                  ? "bg-[#A68966] text-white shadow-xs"
                  : "bg-white text-[#1F1D1A]/70 hover:bg-[#EFEBE4]"
              }`}
            >
              3. Cụm Từ Vàng & Tránh Từ Thông Tục
            </button>
            <button
              onClick={() => setActiveTab("sop")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === "sop"
                  ? "bg-[#A68966] text-white shadow-xs"
                  : "bg-white text-[#1F1D1A]/70 hover:bg-[#EFEBE4]"
              }`}
            >
              4. Quy Trình Chuẩn (SOP)
            </button>
            <button
              onClick={() => setActiveTab("french")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition flex items-center gap-1.5 ${
                activeTab === "french"
                  ? "bg-[#204a87] text-white shadow-xs"
                  : "bg-white text-[#204a87] hover:bg-[#EFEBE4]"
              }`}
            >
              <span>🇫🇷</span>
              <span>5. Tiếng Pháp Du Lịch</span>
            </button>
            <button
              onClick={() => setActiveTab("quiz")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === "quiz"
                  ? "bg-[#A68966] text-white shadow-xs"
                  : "bg-white text-[#1F1D1A]/70 hover:bg-[#EFEBE4]"
              }`}
            >
              6. Bài Tập Tự Đánh Giá
            </button>
          </div>
        </div>

        {/* Tab 1: Objectives & Career Upskilling Roadmap */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
                Tổng Quan Chuyên Đề & Năng Lực Trọng Tâm:
              </h3>
              {(teachingLang === "all" || teachingLang === "en") && (
                <p className="text-sm font-serif text-[#1F1D1A]/85 leading-relaxed">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#A68966] mr-1">🇬🇧 EN:</span>
                  {activeModule.description}
                </p>
              )}
              {activeModule.descriptionFr && (teachingLang === "all" || teachingLang === "fr") && (
                <p className="text-sm font-serif text-[#1a2f4c] leading-relaxed pt-1.5 border-t border-[#1A1A1A]/5 font-medium">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#204a87] mr-1">🇫🇷 FR:</span>
                  {activeModule.descriptionFr}
                </p>
              )}
              {activeModule.descriptionVi && (
                <p className="text-xs font-serif text-[#1F1D1A]/70 leading-relaxed pt-1.5 border-t border-[#1A1A1A]/5">
                  <span className="font-mono text-[10px] uppercase font-bold text-[#8C6D46] mr-1">🇻🇳 VI:</span>
                  {activeModule.descriptionVi}
                </p>
              )}
            </div>

            {/* Learning Objectives */}
            <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 space-y-3">
              <div className="text-[11px] uppercase tracking-[0.2em] font-mono font-bold text-[#A68966] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A68966]" />
                <span>Mục Tiêu Nâng Cao Năng Lực (Learning Objectives • Objectifs d'Apprentissage):</span>
              </div>
              <ul className="space-y-3">
                {activeModule.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#1F1D1A]/85 font-serif bg-[#FAF7F2] p-3 rounded-xl border border-[#1A1A1A]/5">
                    <span className="w-5 h-5 rounded-full bg-[#EFEBE4] text-[#A68966] flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div className="space-y-1 w-full">
                      {(teachingLang === "all" || teachingLang === "en") && (
                        <div className="leading-relaxed font-medium">
                          🇬🇧 {obj}
                        </div>
                      )}
                      {activeModule.objectivesFr && activeModule.objectivesFr[i] && (teachingLang === "all" || teachingLang === "fr") && (
                        <div className="text-xs font-serif italic text-[#204a87] font-medium pt-0.5 border-t border-[#1A1A1A]/5">
                          🇫🇷 {activeModule.objectivesFr[i]}
                        </div>
                      )}
                      {activeModule.objectivesVi && activeModule.objectivesVi[i] && (
                        <div className="text-xs font-serif text-[#1F1D1A]/70 pt-0.5 border-t border-[#1A1A1A]/5">
                          🇻🇳 {activeModule.objectivesVi[i]}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Upskilling Career Progression Roadmap for Working Staff */}
            <div className="bg-[#FAF7F2] border border-[#A68966]/30 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#A68966]">
                <Award className="w-4 h-4" />
                <span>Lộ Trình Thăng Tiến Nghề Nghiệp (Career Upskilling Ladder):</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Level 1 */}
                <div className="bg-white p-4 rounded-xl border border-[#1A1A1A]/8 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#A68966] bg-[#A68966]/10 px-2 py-0.5 rounded-md">
                      Cấp Độ 1
                    </span>
                    <span className="text-[11px] font-semibold text-[#1F1D1A]/50">0 - 1 Năm</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-[#1F1D1A]">
                    Frontline Associate (Nhân viên tuyến đầu)
                  </h4>
                  <p className="text-xs font-serif text-[#1F1D1A]/70 leading-relaxed">
                    Làm chủ phát âm IPA, câu chào đón danh xưng, nghi thức trao nhận bằng 2 tay và các mẫu câu cơ bản bằng tiếng Anh & tiếng Pháp.
                  </p>
                </div>

                {/* Level 2 */}
                <div className="bg-white p-4 rounded-xl border border-[#A68966]/40 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-white bg-[#A68966] px-2 py-0.5 rounded-md">
                      Cấp Độ 2
                    </span>
                    <span className="text-[11px] font-semibold text-[#1F1D1A]/50">1 - 3 Năm</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-[#1F1D1A]">
                    Supervisor & Shift Leader (Giám sát & Trưởng ca)
                  </h4>
                  <p className="text-xs font-serif text-[#1F1D1A]/70 leading-relaxed">
                    Kỹ năng xử lý khiếu nại (L.A.S.T), điều phối ca trực trơn tru, tư vấn phối vang Sommelier và giải quyết sự cố phát sinh của khách VIP.
                  </p>
                </div>

                {/* Level 3 */}
                <div className="bg-white p-4 rounded-xl border border-[#1A1A1A]/8 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-white bg-[#1F1D1A] px-2 py-0.5 rounded-md">
                      Cấp Độ 3
                    </span>
                    <span className="text-[11px] font-semibold text-[#1F1D1A]/50">3+ Năm</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-[#1F1D1A]">
                    Department Manager (Trưởng bộ phận & Quản đốc)
                  </h4>
                  <p className="text-xs font-serif text-[#1F1D1A]/70 leading-relaxed">
                    Thiết kế quy chuẩn SOP, đào tạo nhân viên mới, lễ tân ngoại giao với nguyên thủ quốc tế theo tiêu chuẩn Forbes và Palace Paris.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Skills & Forbes Standards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#A68966] font-bold block">
                  Kỹ Năng Nghiệp Vụ Cần Làm Chủ (Core Competencies):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeModule.taxonomy?.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-[#EFEBE4] text-[#1F1D1A] font-medium text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-4 space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#A68966] font-bold block">
                  Mã Tiêu Chuẩn Forbes Áp Dụng:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeModule.taxonomy?.forbesStandards.map((code) => (
                    <span
                      key={code}
                      className="px-3 py-1 rounded-md bg-[#1F1D1A] text-[#F5F2ED] font-mono text-xs font-bold"
                    >
                      Standard {code}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Full Spoken Dialogues (English & French) */}
        {activeTab === "dialogues" && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
                Kịch Bản Hội Thoại Thực Tế Song Ngữ (Real-World Spoken Scripts)
              </h3>
              <p className="text-xs text-[#1A1A1A]/60">
                Đối thoại mẫu giữa khách VIP quốc tế và nhân viên khách sạn 5 sao. Học viên nên đọc to theo ngữ điệu và phát âm chuẩn IPA.
              </p>
            </div>

            {activeConversations.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border text-xs text-[#1A1A1A]/50 font-serif italic">
                Chưa có kịch bản hội thoại bổ sung cho chuyên đề này. Vui lòng tham khảo các cụm từ vàng ở Tab 3 và Chuyên đề Tiếng Pháp ở Tab 5.
              </div>
            ) : (
              activeConversations.map((conv) => (
                <div
                  key={conv.id}
                  className="bg-white border border-[#1A1A1A]/12 rounded-2xl p-5 sm:p-7 shadow-xs space-y-5"
                >
                  <div className="border-b border-[#1A1A1A]/10 pb-3">
                    <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#A68966] font-bold">
                      Kịch Bản Thực Hành • {conv.difficulty}
                    </div>
                    <h4 className="text-xl font-serif font-bold text-[#1F1D1A]">
                      {conv.title}
                    </h4>
                    <div className="text-xs font-serif italic text-[#A68966]">
                      {conv.vietnameseTitle}
                    </div>
                    <p className="text-xs text-[#1A1A1A]/70 mt-2 leading-relaxed">
                      <strong>Bối cảnh:</strong> {conv.vietnameseContext || conv.context}
                    </p>
                  </div>

                  {/* Turns list */}
                  <div className="space-y-4">
                    {conv.turns.map((turn) => {
                      const isStaff = turn.speaker === "staff";
                      return (
                        <div
                          key={turn.id}
                          className={`p-4 rounded-2xl border space-y-2.5 ${
                            isStaff
                              ? "bg-[#FAF7F2] border-[#A68966]/30 ml-2 sm:ml-6"
                              : "bg-[#F3EFE9] border-[#1A1A1A]/10 mr-2 sm:mr-6"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className={`text-[10px] uppercase tracking-wider font-bold font-mono ${
                                isStaff ? "text-[#8e7454]" : "text-[#1F1D1A]"
                              }`}
                            >
                              {turn.speakerName} ({turn.speakerRole})
                            </span>

                          <div className="flex items-center gap-2">
                            {/* Audio buttons for EN & FR */}
                            <button
                              onClick={() => playHospitalitySpeech(turn.textEn, "uk")}
                              className="text-[10px] text-[#A68966] hover:bg-[#A68966]/15 px-2 py-0.5 rounded-full border border-[#A68966]/30 flex items-center gap-1 transition"
                              title="Nghe phát âm tiếng Anh"
                            >
                              <Volume2 className="w-3 h-3 text-[#A68966]" />
                              <span>🇬🇧 EN</span>
                            </button>

                            {turn.textFr && (
                              <button
                                onClick={() => playHospitalitySpeech(turn.textFr!, "fr")}
                                className="text-[10px] text-[#204a87] hover:bg-[#204a87]/15 px-2 py-0.5 rounded-full border border-[#204a87]/30 flex items-center gap-1 transition"
                                title="Nghe phát âm tiếng Pháp"
                              >
                                <Volume2 className="w-3 h-3 text-[#204a87]" />
                                <span>🇫🇷 FR</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleCopy(turn.textEn, turn.id)}
                              className="text-[10px] text-[#A68966] hover:underline flex items-center gap-1 ml-1"
                              title="Sao chép lời thoại"
                            >
                              {copiedTurnId === turn.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3 text-[#A68966]" />}
                              <span>{copiedTurnId === turn.id ? "Đã chép" : "Chép"}</span>
                            </button>
                          </div>
                        </div>

                        {/* English Text */}
                        {(teachingLang === "all" || teachingLang === "en") && (
                          <div className="space-y-0.5">
                            <span className="text-[10px] uppercase font-mono font-bold text-[#A68966] block">
                              🇬🇧 English 5-Star Phrasing:
                            </span>
                            <p className="text-sm font-serif italic font-semibold text-[#1F1D1A] leading-relaxed">
                              "{turn.textEn}"
                            </p>
                          </div>
                        )}

                        {/* French Text if available */}
                        {(teachingLang === "all" || teachingLang === "fr") && turn.textFr && (
                          <div className="space-y-0.5 pt-1 border-t border-[#1A1A1A]/5">
                            <span className="text-[10px] uppercase font-mono font-bold text-[#204a87] block">
                              🇫🇷 Français Hôtelier & Palace:
                            </span>
                            <p className="text-sm font-serif italic font-semibold text-[#1a2f4c] leading-relaxed">
                              "{turn.textFr}"
                            </p>
                            {turn.phoneticIpaFr && (
                              <div className="text-[10px] font-mono text-[#204a87]/80">
                                Phonétique: {turn.phoneticIpaFr}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Vietnamese Translation */}
                        <div className="space-y-0.5 pt-1 border-t border-[#1A1A1A]/5">
                          <span className="text-[10px] uppercase font-mono font-bold text-[#8C6D46] block">
                            🇻🇳 Bản Dịch Tiếng Việt:
                          </span>
                          <p className="text-xs font-serif text-[#1F1D1A]/80 leading-relaxed">
                            {turn.textVi}
                          </p>
                        </div>

                        {turn.phoneticIpa && (teachingLang === "all" || teachingLang === "en") && (
                          <div className="text-[11px] font-mono text-[#A68966] pt-1">
                            IPA: {turn.phoneticIpa}
                          </div>
                        )}

                          {turn.etiquetteTip && (
                            <div className="text-[11px] text-[#8e7454] bg-[#A68966]/10 p-2 rounded-lg italic border border-[#A68966]/15">
                              ✦ Mẹo nghiệp vụ: {turn.etiquetteTip}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Key Takeaways */}
                  {conv.keyTakeaways && conv.keyTakeaways.length > 0 && (
                    <div className="pt-3 border-t border-[#1A1A1A]/10 space-y-1.5">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#A68966] block">
                        Quy Tắc Vàng Rút Ra (Key Takeaways):
                      </span>
                      <ul className="space-y-1">
                        {conv.keyTakeaways.map((takeaway, kIdx) => (
                          <li key={kIdx} className="text-xs font-serif text-[#1F1D1A]/80 flex items-start gap-2">
                            <span className="text-[#A68966]">▪</span>
                            <span>{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Vocabulary & Contrast Drills */}
        {activeTab === "vocabulary" && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
                Cụm Từ Vàng 5 Sao Đối Chiếu Ngôn Ngữ Thông Tục Cần Tránh
              </h3>
              <p className="text-xs text-[#1A1A1A]/60">
                Phương pháp nâng cấp phong thái nói chuyện chuyên nghiệp: Loại bỏ thói quen nói tiếng Anh giao tiếp thông thường bằng ngôn phong hiếu khách thanh lịch.
              </p>
            </div>

            <div className="space-y-4">
              {activeModule.vocabulary.map((vocab) => (
                <div
                  key={vocab.id}
                  className="bg-white border border-[#1A1A1A]/12 rounded-2xl p-5 shadow-xs space-y-3"
                >
                  {/* Luxury Phrase (English, French & Vietnamese) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-[#8e7454]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Cụm Từ Vàng 5 Sao (Luxury Gold Standard):</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => playHospitalitySpeech(vocab.luxuryPhrase, "uk")}
                          className="text-[10px] text-[#A68966] hover:bg-[#A68966]/15 px-2 py-0.5 rounded-full border border-[#A68966]/30 flex items-center gap-1 transition"
                          title="Nghe phát âm tiếng Anh"
                        >
                          <Volume2 className="w-3 h-3 text-[#A68966]" />
                          <span>🇬🇧 EN</span>
                        </button>
                        {vocab.luxuryPhraseFr && (
                          <button
                            onClick={() => playHospitalitySpeech(vocab.luxuryPhraseFr!, "fr")}
                            className="text-[10px] text-[#204a87] hover:bg-[#204a87]/15 px-2 py-0.5 rounded-full border border-[#204a87]/30 flex items-center gap-1 transition"
                            title="Nghe phát âm tiếng Pháp"
                          >
                            <Volume2 className="w-3 h-3 text-[#204a87]" />
                            <span>🇫🇷 FR</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {(teachingLang === "all" || teachingLang === "en") && (
                      <div className="space-y-0.5">
                        <p className="text-base sm:text-lg font-serif italic font-bold text-[#1F1D1A]">
                          🇬🇧 "{vocab.luxuryPhrase}"
                        </p>
                        <div className="text-xs font-mono text-[#A68966]">
                          IPA: {vocab.phoneticIpa}
                        </div>
                      </div>
                    )}

                    {vocab.luxuryPhraseFr && (teachingLang === "all" || teachingLang === "fr") && (
                      <div className="space-y-0.5 pt-1 border-t border-[#1A1A1A]/5">
                        <p className="text-base sm:text-lg font-serif italic font-bold text-[#1a2f4c]">
                          🇫🇷 "{vocab.luxuryPhraseFr}"
                        </p>
                        {vocab.phoneticIpaFr && (
                          <div className="text-xs font-mono text-[#204a87]/80">
                            Phonétique: {vocab.phoneticIpaFr}
                          </div>
                        )}
                      </div>
                    )}

                    {vocab.luxuryPhraseVi && (
                      <div className="pt-1 border-t border-[#1A1A1A]/5">
                        <p className="text-xs sm:text-sm font-serif text-[#8C6D46] font-medium">
                          🇻🇳 Nghĩa tiếng Việt: "{vocab.luxuryPhraseVi}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Contrast Casual (English & French) */}
                  <div className="bg-[#FAF2F2] border border-rose-200 p-3 rounded-xl space-y-1">
                    <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-rose-800">
                      <AlertCircle className="w-3 h-3 text-rose-600" />
                      <span>Ngôn Ngữ Thông Tục Nên Tránh (Casual to Avoid):</span>
                    </div>
                    {(teachingLang === "all" || teachingLang === "en") && (
                      <p className="text-xs font-mono text-rose-950/80 line-through">
                        🇬🇧 "{vocab.casualToAvoid}"
                      </p>
                    )}
                    {vocab.casualToAvoidFr && (teachingLang === "all" || teachingLang === "fr") && (
                      <p className="text-xs font-mono text-rose-950/80 line-through">
                        🇫🇷 "{vocab.casualToAvoidFr}"
                      </p>
                    )}
                  </div>

                  {/* Explanation & Context */}
                  <div className="pt-2 border-t border-[#1A1A1A]/5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1F1D1A]/80">
                    <div>
                      <strong className="text-[10px] uppercase tracking-wider text-[#A68966] block">
                        Bối cảnh sử dụng:
                      </strong>
                      <span className="font-serif">{vocab.contextUsage}</span>
                    </div>
                    <div>
                      <strong className="text-[10px] uppercase tracking-wider text-[#A68966] block">
                        Phân tích tâm lý & Giá trị phục vụ:
                      </strong>
                      <span className="font-serif italic">
                        {vocab.explanationVi || vocab.explanation}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Standard Operating Procedures (SOP) */}
        {activeTab === "sop" && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
                Quy Trình Nghiệp Vụ Chuẩn 4 Bước (Standard Operating Procedures)
              </h3>
              <p className="text-xs text-[#1A1A1A]/60">
                SOP thực tế giúp người đi làm áp dụng ngay vào ca trực hàng ngày tại khách sạn, nhà hàng, resort hoặc công ty du lịch.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {getSopSteps(activeModule.department).map((sop, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-mono font-bold text-[#A68966]">
                      {sop.step}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#1A1A1A]/40">
                      Forbes & Palace Standard
                    </span>
                  </div>

                  <h4 className="text-base font-serif font-bold text-[#1F1D1A]">
                    {sop.title}
                  </h4>
                  {sop.frenchTitle && (
                    <div className="text-xs font-serif italic text-[#204a87] font-medium">
                      🇫🇷 {sop.frenchTitle}
                    </div>
                  )}
                  <div className="text-xs font-serif italic text-[#8e7454] font-medium">
                    🇻🇳 {sop.vietnameseTitle}
                  </div>

                  <p className="text-xs font-serif text-[#1F1D1A]/80 leading-relaxed pt-2 border-t border-[#1A1A1A]/5">
                    {sop.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: French Hospitality Masterclass (Chuyên Đề Tiếng Pháp Du Lịch & Nhà Hàng 5 Sao) */}
        {activeTab === "french" && (
          <div className="space-y-8">
            {/* Masterclass Header */}
            <div className="bg-[#182333] text-[#F5F2ED] rounded-2xl p-6 sm:p-8 space-y-3 border border-[#204a87]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#204a87]/40 text-[#8db3e2] text-[10px] uppercase tracking-[0.25em] font-bold">
                <span>🇫🇷</span>
                <span>Chuyên Đề Tiếng Pháp Du Lịch & Khách Sạn Cung Đình (Français Hôtelier)</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#F5F2ED]">
                Nghệ Thuật Đón Tiếp & Ẩm Thực Pháp Đẳng Cấp Thế Giới
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F2ED]/80 leading-relaxed">
                Tiếng Pháp là ngôn ngữ mẹ đẻ của ngành dịch vụ khách sạn hiện đại, nghệ thuật ẩm thực Michelin và biểu tượng Concierge Les Clefs d'Or. 
                Nắm vững các mẫu câu tiếng Pháp chuẩn mực giúp người đi làm tự tin thăng tiến lên các vị trí quản lý cao cấp tại các khách sạn 5 sao quốc tế.
              </p>
            </div>

            {/* Section 1: Pronunciation Rules */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-serif font-bold text-[#1F1D1A] flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#A68966]" />
                  <span>1. Bảng Quy Tắc Phát Âm Chuẩn Pháp Cho Nhân Viên Du Lịch</span>
                </h4>
                <span className="text-[11px] text-[#A68966] font-mono">4 Quy Tắc Vàng</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FRENCH_PRONUNCIATION_GUIDE.map((rule, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-3"
                  >
                    <div>
                      <div className="text-[10px] uppercase font-mono font-bold text-[#204a87]">
                        {rule.pattern}
                      </div>
                      <h5 className="text-sm font-serif font-bold text-[#1F1D1A]">
                        {rule.ruleName}
                      </h5>
                      <div className="text-xs font-serif italic text-[#8e7454]">
                        {rule.ruleNameVi}
                      </div>
                    </div>

                    <p className="text-xs text-[#1F1D1A]/80 leading-relaxed">
                      {rule.explanation}
                    </p>

                    <div className="pt-2 border-t border-[#1A1A1A]/5 space-y-2">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#A68966] block">
                        Từ vựng khách sạn ứng dụng:
                      </span>
                      {rule.examples.map((ex, exIdx) => (
                        <div key={exIdx} className="bg-[#FAF7F2] p-2.5 rounded-xl text-xs space-y-0.5">
                          <div className="flex items-baseline justify-between">
                            <span className="font-serif font-bold text-[#1F1D1A]">{ex.french}</span>
                            <span className="font-mono text-[11px] text-[#A68966]">{ex.ipa}</span>
                          </div>
                          <div className="text-[#1F1D1A]/70 italic text-[11px]">→ {ex.vietnamese}</div>
                          <div className="text-[10px] text-[#8e7454] pt-0.5">{ex.context}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Culinary & Sommelier Terminology */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-serif font-bold text-[#1F1D1A] flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#A68966]" />
                  <span>2. Thuật Ngữ Ẩm Thực, Nhà Hàng & Rượu Vang Pháp Bắt Buộc</span>
                </h4>
                <span className="text-[11px] text-[#A68966] font-mono">Chuẩn Michelin & Sommelier</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FRENCH_CULINARY_TERMS.slice(0, 6).map((term, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs space-y-2.5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-[#204a87] bg-[#204a87]/10 px-2 py-0.5 rounded-md">
                          {term.category}
                        </span>
                        <h5 className="text-base font-serif font-bold text-[#1F1D1A] mt-1">
                          {term.frenchTerm}
                        </h5>
                        <div className="text-xs font-mono text-[#A68966]">{term.ipa}</div>
                      </div>
                      <span className="text-xs text-[#1F1D1A]/50 font-serif italic text-right">
                        {term.englishTerm}
                      </span>
                    </div>

                    <div className="text-xs font-serif font-semibold text-[#8e7454]">
                      {term.vietnameseTerm}
                    </div>

                    <p className="text-xs text-[#1F1D1A]/80 leading-relaxed font-serif">
                      {term.explanationVi}
                    </p>

                    <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#A68966]/15 text-[11px] font-serif italic text-[#1F1D1A]">
                      <strong>Câu nói mẫu:</strong> "{term.usageFr}"
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Diplomatic Address Protocols */}
            <div className="space-y-4">
              <h4 className="text-base font-serif font-bold text-[#1F1D1A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A68966]" />
                <span>3. Danh Xưng Ngoại Giao & Khách VIP Pháp (Formules de Politesse)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {FRENCH_DIPLOMATIC_HONORIFICS.map((hon, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 space-y-1.5"
                  >
                    <div className="font-serif font-bold text-[#1F1D1A] text-sm">
                      {hon.titleFr}
                    </div>
                    <div className="text-[11px] font-mono text-[#A68966]">{hon.ipa}</div>
                    <div className="text-xs font-semibold text-[#8e7454]">{hon.vietnamese}</div>
                    <p className="text-[11px] text-[#1F1D1A]/70 pt-1 leading-relaxed">
                      {hon.usageNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Palace Hotel Real-World French Dialogues */}
            <div className="space-y-4">
              <h4 className="text-base font-serif font-bold text-[#1F1D1A] flex items-center gap-2">
                <BookText className="w-4 h-4 text-[#A68966]" />
                <span>4. Kịch Bản Đối Thoại Khách Sạn Chuẩn Cung Đình Pháp (Palace)</span>
              </h4>

              <div className="space-y-4">
                {FRENCH_HOSPITALITY_DIALOGUES.map((dial) => (
                  <div
                    key={dial.id}
                    className="bg-white border border-[#1A1A1A]/12 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="border-b border-[#1A1A1A]/10 pb-3">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#204a87] font-bold">
                        {dial.department}
                      </div>
                      <h5 className="text-lg font-serif font-bold text-[#1F1D1A]">
                        {dial.titleFr} ({dial.titleEn})
                      </h5>
                      <div className="text-xs font-serif italic text-[#8e7454]">
                        {dial.titleVi}
                      </div>
                      <p className="text-xs text-[#1F1D1A]/70 mt-1">
                        <strong>Bối cảnh:</strong> {dial.situationContext}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {dial.turns.map((turn, tIdx) => (
                        <div key={tIdx} className="bg-[#FAF7F2] p-3.5 rounded-xl border border-[#A68966]/20 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[10px] font-bold uppercase text-[#8e7454]">
                              {turn.speakerFr} ({turn.speakerRole})
                            </span>
                            <button
                              onClick={() => handleCopy(turn.textFr, `${dial.id}-${tIdx}`)}
                              className="text-[10px] text-[#A68966] hover:underline flex items-center gap-1"
                            >
                              {copiedTurnId === `${dial.id}-${tIdx}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedTurnId === `${dial.id}-${tIdx}` ? "Đã chép" : "Chép"}</span>
                            </button>
                          </div>

                          <p className="text-sm font-serif italic font-bold text-[#1a2f4c]">
                            🇫🇷 "{turn.textFr}"
                          </p>
                          <div className="text-[11px] font-mono text-[#A68966]">
                            IPA: {turn.ipaFr}
                          </div>
                          <p className="text-xs font-serif text-[#1F1D1A]/80">
                            🇬🇧 "{turn.textEn}"
                          </p>
                          <p className="text-xs font-serif text-[#1F1D1A]/70">
                            🇻🇳 → {turn.textVi}
                          </p>
                          <div className="text-[10px] text-[#8e7454] bg-[#A68966]/10 p-2 rounded-lg italic">
                            ✦ Mẹo: {turn.tipVi}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Upskilling Self-Assessment Quiz */}
        {activeTab === "quiz" && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-serif font-bold text-[#1F1D1A]">
                Bài Tập Tự Đánh Giá Kiến Thức Chuyên Đề & Ngôn Ngữ
              </h3>
              <p className="text-xs text-[#1A1A1A]/60">
                Lựa chọn phương án chuẩn mực nhất theo tiêu chuẩn Forbes Travel Guide và cung cách phục vụ khách sạn quốc tế để tự kiểm tra mức độ sẵn sàng nghề nghiệp.
              </p>
            </div>

            <div className="space-y-5">
              {quizQuestions.map((q, qIndex) => {
                const selectedOpt = quizAnswers[q.id];
                const isAnswered = selectedOpt !== undefined;
                const isCorrect = isAnswered && selectedOpt === q.correct;

                return (
                  <div
                    key={q.id}
                    className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#1F1D1A] text-[#F5F2ED] flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                        {qIndex + 1}
                      </span>
                      <p className="text-sm font-serif font-semibold text-[#1F1D1A]">
                        {q.question}
                      </p>
                    </div>

                    <div className="space-y-2 pl-9">
                      {q.options.map((opt, optIndex) => {
                        const isChosen = selectedOpt === optIndex;
                        let optStyle = "bg-[#FAF7F2] border-[#1A1A1A]/10 hover:border-[#A68966]";

                        if (showQuizResults) {
                          if (optIndex === q.correct) {
                            optStyle = "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
                          } else if (isChosen && optIndex !== q.correct) {
                            optStyle = "bg-rose-50 border-rose-400 text-rose-950";
                          }
                        } else if (isChosen) {
                          optStyle = "bg-[#A68966]/20 border-[#A68966] text-[#1F1D1A] font-semibold";
                        }

                        return (
                          <div
                            key={optIndex}
                            onClick={() => handleSelectQuizOption(q.id, optIndex)}
                            className={`p-3 rounded-xl border text-xs cursor-pointer transition ${optStyle}`}
                          >
                            {opt}
                          </div>
                        );
                      })}
                    </div>

                    {showQuizResults && (
                      <div className="pl-9 pt-2 border-t border-[#1A1A1A]/5 text-xs">
                        <div
                          className={`font-semibold ${
                            isCorrect ? "text-emerald-700" : "text-rose-700"
                          }`}
                        >
                          {isCorrect ? "✓ Chính xác!" : "✗ Chưa chính xác. Đáp án đúng là phương án trên nền xanh."}
                        </div>
                        <p className="text-[#1F1D1A]/70 font-serif italic mt-1">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Submit Quiz and View Score */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => {
                  setShowQuizResults(true);
                  const score = calculateScore();
                  void recordQuizScore("coursebook", score);
                }}
                disabled={Object.keys(quizAnswers).length === 0}
                className="px-6 py-2.5 rounded-full bg-[#1F1D1A] hover:bg-[#A68966] text-white text-xs font-semibold uppercase tracking-wider transition shadow-sm disabled:opacity-40"
              >
                Kiểm Tra Đáp Án & Lưu Điểm Đám Mây
              </button>

              {showQuizResults && (
                <div className="flex items-center gap-2 bg-[#FAF7F2] border border-[#A68966]/30 px-4 py-2 rounded-xl text-xs">
                  <span className="font-semibold text-[#1F1D1A]">Kết quả tự chấm:</span>
                  <span className="font-mono font-bold text-[#A68966] text-sm">
                    {calculateScore()}% Chuẩn 5 Sao
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
