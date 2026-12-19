/**
/**
 * French Luxury Hospitality & Gastronomy Lexicon
 * Le Français de l'Hôtellerie de Luxe, des Palaces et de la Haute Gastronomie
 */

export interface FrenchHospitalityPhrase {
  id: string;
  department: "Front Office" | "Concierge" | "Fine Dining" | "Sommelier & Wine" | "Butler Service" | "Service Recovery" | "Wellness & Spa";
  departmentFr: string;
  phraseFr: string;
  ipaFr: string;
  phraseEn: string;
  phraseVi: string;
  context: string;
  palaceTip: string;
}

export interface FrenchCulinaryTerm {
  frenchTerm: string;
  ipa: string;
  englishTerm: string;
  vietnameseTerm: string;
  category: "Service Protocol" | "Kitchen & Technique" | "Wine & Beverage" | "Menu Course";
  explanationVi: string;
  usageFr: string;
}

// 1. Comprehensive Luxury French Service Phrases for 5-Star Hotel & Palace Staff
export const FRENCH_HOSPITALITY_PHRASES: FrenchHospitalityPhrase[] = [
  // Front Office & Reception
  {
    id: "fr-fo-1",
    department: "Front Office",
    departmentFr: "Réception & Hall d'Accueil",
    phraseFr: "Bienvenue au Grand Hôtel, Monsieur de Montesquieu. C'est un véritable honneur de vous accueillir parmi nous.",
    ipaFr: "/bjɛ̃.və.ny o ɡʁɑ̃.t‿o.tɛl, mə.sjø də mɔ̃.tɛs.kjø. sɛ.t‿œ̃ ve.ʁi.tabl‿ɔ.nœʁ də vu.z‿a.kœ.jiʁ paʁ.mi nu/",
    phraseEn: "Welcome to The Grand Hotel, Mr. de Montesquieu. It is truly an honor to welcome you among us.",
    phraseVi: "Nồng nhiệt chào mừng quý ngài de Montesquieu đến với khách sạn. Thật là một vinh dự to lớn của chúng tôi được đón tiếp quý ngài.",
    context: "Lời chào mở đầu trang trọng khi khách VIP người Pháp hoặc khách quốc tế vừa bước vào sảnh lễ tân.",
    palaceTip: "Trong văn hóa cung đình Pháp (Palace), luôn dùng 'C'est un véritable honneur' thay vì câu chào thông tục 'Bonjour'.",
  },
  {
    id: "fr-fo-2",
    department: "Front Office",
    departmentFr: "Réception & Hall d'Accueil",
    phraseFr: "Puis-je vous inviter à prendre place au salon privé pendant que je m'occupe immédiatement des formalités d'enregistrement ?",
    ipaFr: "/pɥi.ʒ vu.z‿ɛ̃.vi.te a pʁɑ̃dʁ plas o sa.lɔ̃ pʁi.ve pɑ̃.dɑ̃ kə ʒə m‿ɔ.kyp i.me.djat.mɑ̃ de fɔʁ.ma.li.te d‿ɑ̃.ʁə.ʒis.tʁə.mɑ̃/",
    phraseEn: "May I invite you to take a seat in the private lounge while I attend to your registration formalities immediately?",
    phraseVi: "Xin trân trọng kính mời quý ngài dùng nước và nghỉ ngơi tại phòng khách riêng trong khi tôi chu toàn thủ tục nhận phòng ngay lập tức.",
    context: "Mời khách VIP sang khu vực lounge riêng để nhân viên lễ tân hoàn tất hồ sơ lưu trú.",
    palaceTip: "Tuyệt đối không dùng từ 'Attendez' (Hãy chờ). Luôn dùng 'Puis-je vous inviter à...' để tôn vinh sự thoải mái của khách.",
  },
  {
    id: "fr-fo-3",
    department: "Front Office",
    departmentFr: "Réception & Hall d'Accueil",
    phraseFr: "Nous avons le grand plaisir de vous offrir un surclassement gracieux dans notre Suite Présidentielle avec vue panoramique.",
    ipaFr: "/nu.z‿a.vɔ̃ lə ɡʁɑ̃ ple.ziʁ də vu.z‿ɔ.fʁiʁ œ̃ syʁ.kla.səmɑ̃ ɡʁa.sjø dɑ̃ nɔtʁ sɥit pʁe.zi.dɑ̃.sjɛl a.vɛk vy pa.nɔ.ʁa.mik/",
    phraseEn: "We have the great pleasure of offering you a complimentary upgrade to our Presidential Suite with panoramic views.",
    phraseVi: "Chúng tôi vô cùng hân hạnh được trân trọng nâng cấp phòng miễn phí cho quý ngài lên Suite Tổng Thống với tầm nhìn toàn cảnh tuyệt mỹ.",
    context: "Thông báo nâng cấp phòng đặc quyền cho khách lưu trú quan trọng.",
    palaceTip: "Từ 'gracieux' trong tiếng Pháp thể hiện sự hào phóng lịch thiệp của cung cách đón tiếp 5 sao.",
  },

  // Fine Dining & Sommelier
  {
    id: "fr-fd-1",
    department: "Fine Dining",
    departmentFr: "Restaurant Gastronomique & Maître d'Hôtel",
    phraseFr: "Puis-je me permettre de vous présenter notre menu dégustation d'exception, conçu par notre Chef Étoilé ?",
    ipaFr: "/pɥi.ʒ mə pɛʁ.mɛtʁ də vu pʁe.zɑ̃.te nɔtʁ mə.ny de.ɡys.ta.sjɔ̃ d‿ɛk.sɛp.sjɔ̃, kɔ̃.sy paʁ nɔtʁ ʃɛf e.twa.le/",
    phraseEn: "May I present our exceptional tasting menu, crafted by our Michelin-starred Chef?",
    phraseVi: "Xin phép cho tôi được trân trọng giới thiệu thực đơn nếm thử tuyệt tác do chính Bếp trưởng sao Michelin sáng tạo?",
    context: "Trình thực đơn tasting menu tại bàn tiệc ẩm thực Pháp cao cấp.",
    palaceTip: "Dùng 'Puis-je me permettre' (Xin mạn phép) là công thức ngoại giao mẫu mực trong các nhà hàng Michelin.",
  },
  {
    id: "fr-fd-2",
    department: "Fine Dining",
    departmentFr: "Restaurant Gastronomique & Maître d'Hôtel",
    phraseFr: "Avez-vous des restrictions alimentaires, des allergies ou des préférences particulières dont nous devrions prendre grand soin ?",
    ipaFr: "/a.ve vu de ʁɛs.tʁik.sjɔ̃ a.li.mɑ̃.tɛʁ, de.z‿a.lɛʁ.ʒi u de pʁe.fe.ʁɑ̃s paʁ.ti.ky.ljɛʁ dɔ̃ nu də.vʁjɔ̃ pʁɑ̃dʁ ɡʁɑ̃ swɛ̃/",
    phraseEn: "Do you have any dietary restrictions, allergies, or special preferences of which we should take great care?",
    phraseVi: "Quý khách có bất kỳ lưu ý dị ứng thực phẩm, kiêng cữ hay sở thích đặc biệt nào để chúng tôi chăm chút chu toàn không ạ?",
    context: "Xác nhận tiền sử dị ứng thực phẩm trước khi nhận order bàn tiệc.",
    palaceTip: "Cụm từ 'prendre grand soin' thể hiện sự tận tụy bảo vệ sức khỏe và trải nghiệm của thực khách.",
  },
  {
    id: "fr-fd-3",
    department: "Sommelier & Wine",
    departmentFr: "Sommellerie & Grands Crus",
    phraseFr: "Pour sublimer ce filet de bœuf Rossini, je vous suggère un Pauillac Grand Cru Classé 2015, d'une grande finesse tannique.",
    ipaFr: "/puʁ sy.bli.me sə fi.lɛ də bœf ʁɔ.si.ni, ʒə vu syɡ.ʒɛʁ œ̃ po.jak ɡʁɑ̃ kʁy kla.se dœ̃ mil kɛ̃z, d‿yn ɡʁɑ̃d fi.nɛs ta.nik/",
    phraseEn: "To elevate this beef Rossini filet, I would suggest a 2015 Pauillac Grand Cru Classé of remarkable tannic finesse.",
    phraseVi: "Để nâng tầm món thăn bò phi-lê Rossini, tôi trân trọng gợi ý một chai vang Pauillac Grand Cru Classé 2015 với cấu trúc chát tannin tinh tế tuyệt hảo.",
    context: "Tư vấn phối ngẫu rượu vang cao cấp (wine pairing) của Sommelier.",
    palaceTip: "Giải thích ngắn gọn 1 câu về sự hòa quyện giữa độ đằm của vang Bordeaux và vị béo ngậy của gan ngỗng áp chảo.",
  },
  {
    id: "fr-fd-4",
    department: "Fine Dining",
    departmentFr: "Restaurant Gastronomique",
    phraseFr: "Je vous souhaite une excellente dégustation et un merveilleux moment gastronomique.",
    ipaFr: "/ʒə vu swɛt yn ɛk.sɛ.lɑ̃t de.ɡys.ta.sjɔ̃ e œ̃ mɛʁ.vɛ.jø mɔ.mɑ̃ ɡas.tʁɔ.nɔ.mik/",
    phraseEn: "I wish you an exquisite tasting experience and a wonderful gastronomic moment.",
    phraseVi: "Kính chúc quý khách một trải nghiệm thưởng thức ẩm thực tuyệt mỹ và những phút giây thăng hoa vị giác.",
    context: "Lời chúc khi hoàn tất việc dọn món chính lên bàn tiệc.",
    palaceTip: "Trong giới phục vụ cao cấp Pháp, người ta tránh nói cụm thông tục 'Bon appétit' mà nói 'Excellente dégustation'.",
  },

  // Concierge & Bespoke Curation
  {
    id: "fr-con-1",
    department: "Concierge",
    departmentFr: "Conciergerie Les Clefs d'Or",
    phraseFr: "Permettez-moi d'organiser pour vous une soirée sur mesure, avec transfert en limousine privée et table réservée au bord de l'eau.",
    ipaFr: "/pɛʁ.mɛ.te mwa d‿ɔʁ.ɡa.ni.ze puʁ vu yn swa.ʁe syʁ mə.zyʁ, a.vɛk tʁɑ̃s.fɛʁ ɑ̃ li.mu.zin pʁi.ve e tabl ʁe.zɛʁ.ve o bɔʁ də l‿o/",
    phraseEn: "Allow me to organize a bespoke evening for you, complete with private limousine transfer and a reserved waterfront table.",
    phraseVi: "Xin phép quý ngài để tôi chu toàn một buổi tối thiết kế riêng, kèm xe limousine đón rước và bàn tiệc đặt sẵn bên bờ sông thơ mộng.",
    context: "Tư vấn lịch trình đặc quyền của Nhân viên Concierge mang huy hiệu chìa khóa vàng Les Clefs d'Or.",
    palaceTip: "Thuật ngữ 'sur mesure' (bespoke / đo ni đóng giày) là linh hồn của dịch vụ Concierge Pháp.",
  },

  // Butler & Penthouse Service
  {
    id: "fr-but-1",
    department: "Butler Service",
    departmentFr: "Service de Majordome Privé",
    phraseFr: "Je reste à votre entière et discrète disposition pour satisfaire la moindre de vos volontés.",
    ipaFr: "/ʒə ʁɛst a vɔtʁ ɑ̃.tjɛʁ e dis.kʁɛt dis.po.zi.sjɔ̃ puʁ sa.tis.fɛʁ la mwɛ̃.dʁə də vo vɔ.lɔ̃.te/",
    phraseEn: "I remain at your full and discreet disposal to attend to your slightest wish.",
    phraseVi: "Tôi luôn túc trực phụng sự với sự tận tụy và kín đáo tuyệt đối để đáp ứng trọn vẹn mọi mong muốn của quý ngài.",
    context: "Lời chào kết thúc khi Quản gia bàn giao chìa khóa và giới thiệu tiện ích biệt thự Penthouse.",
    palaceTip: "'À votre entière disposition' là phương châm phụng sự kinh điển của quản gia các khách sạn hoàng gia Ritz Paris hay Le Bristol.",
  },

  // Service Recovery & Apology Protocol
  {
    id: "fr-rec-1",
    department: "Service Recovery",
    departmentFr: "Relations Clientèle & Gestion des Incidents",
    phraseFr: "Je vous prie d'accepter nos excuses les plus sincères pour ce désagrément. Je prends personnellement la responsabilité de résoudre cette situation sur-le-champ.",
    ipaFr: "/ʒə vu pʁi d‿ak.sɛp.te no.z‿ɛk.skyz le ply sɛ̃.sɛʁ puʁ sə de.za.ɡʁe.mɑ̃. ʒə pʁɑ̃ pɛʁ.sɔ.nɛl.mɑ̃ la ʁɛs.pɔ̃.sa.bi.li.te də ʁe.zudʁ sɛt si.tɥa.sjɔ̃ syʁ lə ʃɑ̃/",
    phraseEn: "Please accept our sincerest apologies for this inconvenience. I take personal responsibility for resolving this matter immediately.",
    phraseVi: "Kính mong quý ngài lượng thứ và nhận lời xin lỗi chân thành sâu sắc nhất từ chúng tôi. Đích thân tôi xin chịu trách nhiệm xử lý dứt điểm vấn đề ngay tức khắc.",
    context: "Xoa dịu sự khó chịu khi khách gặp sự cố với phòng ở hoặc dịch vụ (nguyên tắc L.A.S.T).",
    palaceTip: "Từ 'sur-le-champ' khẳng định hành động tức thời, xóa tan cảm giác bị bỏ rơi hay chờ đợi của khách.",
  },
  // Wellness & Spa
  {
    id: "fr-ws-1",
    department: "Wellness & Spa",
    departmentFr: "Spa & Bien-être Holistique",
    phraseFr: "Bienvenue dans notre havre de sérénité. Permettez-moi de vous guider vers votre suite de soins privée où une infusion détoxifiante vous attend.",
    ipaFr: "/bjɛ̃.və.ny dɑ̃ nɔtʁ avʁ də se.ʁe.ni.te. pɛʁ.mɛ.te mwa də vu ɡi.de vɛʁ vɔtʁ sɥit də swɛ̃ pʁi.ve u yn ɛ̃.fy.zjɔ̃ de.tɔk.si.fjɑ̃t vu.z‿a.tɑ̃/",
    phraseEn: "Welcome to our sanctuary of serenity. Allow me to guide you to your private treatment suite where a detoxifying infusion awaits.",
    phraseVi: "Chào mừng quý khách đến với không gian tĩnh lặng của chúng tôi. Xin phép được hướng dẫn quý khách tới phòng trị liệu riêng biệt, nơi tách trà thảo mộc thải độc đã được chuẩn bị sẵn sàng.",
    context: "Đón tiếp khách VIP tại sảnh lễ tân khu nghỉ dưỡng hoặc spa 5 sao.",
    palaceTip: "Dùng từ 'havre de sérénité' (chốn bình yên) thay vì 'centre de spa' để tạo cảm giác thoát ly khỏi ồn ào đô thị.",
  },
  {
    id: "fr-ws-2",
    department: "Wellness & Spa",
    departmentFr: "Spa & Bien-être Holistique",
    phraseFr: "Afin de personnaliser votre rituel de massage, auriez-vous une préférence pour la pression ou des zones de tension particulières à soulager ?",
    ipaFr: "/a.fɛ̃ də pɛʁ.sɔ.na.li.ze vɔtʁ ʁi.tɥɛl də ma.saʒ, o.ʁje vu yn pʁe.fe.ʁɑ̃s puʁ la pʁɛ.sjɔ̃ u de zɔn də tɑ̃.sjɔ̃ paʁ.ti.ky.ljɛʁ a su.la.ʒe/",
    phraseEn: "In order to personalize your massage ritual, do you have a preference regarding pressure or specific areas of tension to be alleviated?",
    phraseVi: "Để cá nhân hóa liệu trình mát-xa, quý khách muốn lực ấn vừa phải hay sâu, và có vùng cơ nào bị căng mỏi cần được chăm sóc đặc biệt không ạ?",
    context: "Tư vấn tiền trị liệu spa để bảo đảm sự an toàn và thư giãn tối ưu cho khách.",
    palaceTip: "Từ 'rituel' (nghi thức) nâng tầm dịch vụ mát-xa thông thường thành một nghi thức chăm sóc đẳng cấp.",
  },

  // Housekeeping & Turndown
  {
    id: "fr-hk-1",
    department: "Front Office",
    departmentFr: "Gouvernance & Service d'Étage",
    phraseFr: "Notre gouvernante a pris soin de parfumer vos draps d'eau de rose de Grasse et de préparer votre oreiller ergonomique en duvet d'oie.",
    ipaFr: "/nɔtʁ ɡu.vɛʁ.nɑ̃t a pʁi swɛ̃ də paʁ.fy.me vo dʁa d‿o də ʁoz də ɡʁas e də pʁe.pa.ʁe vɔtʁ ɔ.ʁe.je ɛʁ.ɡɔ.nɔ.mik ɑ̃ dy.vɛ d‿wa/",
    phraseEn: "Our executive housekeeper took care to scent your linens with Grasse rosewater and prepare your goose down ergonomic pillow.",
    phraseVi: "Quản gia buồng phòng đã ướp hương nước hoa hồng xứ Grasse lên drap giường và chuẩn bị sẵn gối lông ngỗng công thái học theo đúng sở thích của quý ngài.",
    context: "Giới thiệu dịch vụ dọn phòng buổi tối (Turn-down Service) cho khách VIP.",
    palaceTip: "Nhắc đến nguồn gốc danh tiếng (rose de Grasse) tạo dấu ấn sang trọng đậm chất Pháp.",
  },
];

// 2. Fundamental French Culinary & Wine Terminology (International Standards)
export const FRENCH_CULINARY_TERMS: FrenchCulinaryTerm[] = [
  {
    frenchTerm: "Mise en place",
    ipa: "/mi.z‿ɑ̃ plas/",
    englishTerm: "Everything in its place / Preparation",
    vietnameseTerm: "Sự chuẩn bị tươm tất & sẵn sàng tuyệt đối trước giờ phục vụ",
    category: "Service Protocol",
    explanationVi: "Triết lý tổ chức nền tảng của ngành ẩm thực Pháp: chuẩn bị đầy đủ dao thìa dĩa, ly pha lê, gia vị và trang phục trước khi cánh cửa nhà hàng mở đón khách.",
    usageFr: "La mise en place de la salle doit être irréprochable avant l'arrivée des convives.",
  },
  {
    frenchTerm: "Sommelier",
    ipa: "/sɔ.mə.lje/",
    englishTerm: "Wine Sommelier / Cellar Master",
    vietnameseTerm: "Chuyên gia nếm thử, bảo quản & tư vấn rượu vang cao cấp",
    category: "Wine & Beverage",
    explanationVi: "Bậc thầy am hiểu các niên vụ rượu (millésimes), thổ nhưỡng vườn nho (terroir) và cách phối ngẫu vị vang với từng món ăn để tạo sự thăng hoa vị giác.",
    usageFr: "Notre Chef Sommelier vous guidera dans le choix des vins pour sublimer chaque plat.",
  },
  {
    frenchTerm: "Maître d'Hôtel",
    ipa: "/mɛtʁ d‿o.tɛl/",
    englishTerm: "Head of Restaurant / Dining Room Director",
    vietnameseTerm: "Quản đốc nhà hàng / Trưởng phòng tiệc",
    category: "Service Protocol",
    explanationVi: "Người chỉ huy cao nhất trong phòng tiệc, chịu trách nhiệm đón tiếp các thượng khách VIP, sắp xếp bàn và điều phối nhịp độ phục vụ của toàn bộ đội ngũ bồi bàn.",
    usageFr: "Le Maître d'Hôtel veille personnellement à l'harmonie du service en salle.",
  },
  {
    frenchTerm: "Chef de Rang",
    ipa: "/ʃɛf də ʁɑ̃/",
    englishTerm: "Station Head Waiter / Senior Server",
    vietnameseTerm: "Trưởng khu vực bàn tiệc cao cấp",
    category: "Service Protocol",
    explanationVi: "Nhân viên phục vụ kỳ cựu phụ trách một nhóm bàn tiệc (rang), thực hiện các kỹ thuật phục vụ phức tạp như phi-lê cá tại bàn, cắt thịt nướng hoặc làm món tráng miệng flambé.",
    usageFr: "Le chef de rang procède au découpage du canard rôti directement au guéridon devant les invités.",
  },
  {
    frenchTerm: "Amuse-bouche",
    ipa: "/a.myz buʃ/",
    englishTerm: "Bite-sized palate cleanser / Chef's greeting",
    vietnameseTerm: "Món khai vị khai mở vị giác tặng kèm từ Bếp trưởng",
    category: "Menu Course",
    explanationVi: "Món ăn nhỏ vừa vặn một miếng do chính bếp trưởng chiêu đãi miễn phí trước món khai vị đầu tiên, thể hiện phong cách và triết lý nấu nướng của nhà hàng.",
    usageFr: "Voici un amuse-bouche de mousse de homard offert gracieusement par notre Chef.",
  },
  {
    frenchTerm: "Hors-d'œuvre",
    ipa: "/ɔʁ d‿œvʁ/",
    englishTerm: "Appetizers / Starter",
    vietnameseTerm: "Món khai vị đầu bữa tiệc",
    category: "Menu Course",
    explanationVi: "Các món khai vị lạnh hoặc nóng kích thích cảm giác ngon miệng trước khi bước vào các món súp hoặc món chính của bữa tiệc.",
    usageFr: "Pour débuter votre repas, nous vous proposons une sélection raffinée de hors-d'œuvre marins.",
  },
  {
    frenchTerm: "Chariot de Fromages",
    ipa: "/ʃa.ʁjo də fʁɔ.maʒ/",
    englishTerm: "Artisan Cheese Trolley",
    vietnameseTerm: "Xe đẩy phô mai thủ công ủ chín truyền thống Pháp",
    category: "Service Protocol",
    explanationVi: "Chiếc xe đẩy bằng gỗ sang trọng trưng bày hàng chục loại phô mai trứ danh (Brie, Comté, Roquefort, Camembert) phục vụ kèm bánh mì nướng và mứt sung sau món chính.",
    usageFr: "Le Maître Fromager vous présente notre chariot de fromages affinés de différentes régions françaises.",
  },
  {
    frenchTerm: "Flambage au Guéridon",
    ipa: "/flɑ̃.baʒ o ɡe.ʁi.dɔ̃/",
    englishTerm: "Tableside Flambé on Service Trolley",
    vietnameseTerm: "Nghệ thuật đốt lửa rượu biểu diễn tại bàn trên bàn đẩy",
    category: "Kitchen & Technique",
    explanationVi: "Màn trình diễn nấu nướng điêu luyện trước mặt thực khách: dùng rượu Cognac hoặc Grand Marnier châm lửa bùng cháy nhẹ nhàng trên chảo để làm món bánh Crêpe Suzette.",
    usageFr: "Le Chef de Rang réalise le flambage des Crêpes Suzette au Grand Marnier sous vos yeux.",
  },
  {
    frenchTerm: "Grand Cru & Terroir",
    ipa: "/ɡʁɑ̃ kʁy e tɛ.ʁwaʁ/",
    englishTerm: "Great Growth & Soil Climate Heritage",
    vietnameseTerm: "Rượu vang thượng hạng & Triết lý tinh hoa thổ nhưỡng",
    category: "Wine & Beverage",
    explanationVi: "Khái niệm cốt lõi của rượu vang Pháp: 'Terroir' chỉ sự kết hợp độc nhất giữa đất đai, khí hậu và bàn tay con người, còn 'Grand Cru' là cấp bậc danh giá nhất của các vườn nho.",
    usageFr: "Ce vin d'exception exprime toute la minéralité et l'élégance de son terroir Grand Cru.",
  },
  {
    frenchTerm: "Mignardises",
    ipa: "/mi.ɲaʁ.diz/",
    englishTerm: "Miniature Petits Fours with Coffee",
    vietnameseTerm: "Những chiếc bánh ngọt nhỏ xinh phục vụ kèm cà phê kết tiệc",
    category: "Menu Course",
    explanationVi: "Bánh macaron, sô-cô-la truffle hoặc bánh financiers thu nhỏ tinh tế gửi đến bàn tiệc cùng tách cà phê espresso để khép lại bữa tiệc hoàn mỹ.",
    usageFr: "Permettez-moi de vous servir ces mignardises artisanales pour accompagner votre café.",
  },
];

// 3. Mapping French translations onto Key Lexicon IDs
export const FRENCH_ENTRY_MAPPINGS: Record<
  string,
  {
    frenchTerm: string;
    frenchIpa: string;
    sampleSentenceFr: string;
  }
> = {
  // Front Office
  "dict-fo-chk-1": {
    frenchTerm: "Enregistrement VIP & Surclassement de Suite",
    frenchIpa: "/ɑ̃.ʁə.ʒis.tʁə.mɑ̃ vi.aɪ.pi e syʁ.kla.səmɑ̃ də sɥit/",
    sampleSentenceFr: "C'est un véritable honneur de vous accueillir personnellement pour votre enregistrement privé en suite.",
  },
  "dict-fo-chk-2": {
    frenchTerm: "Service de Couverture du Soir (Turn-Down)",
    frenchIpa: "/sɛʁ.vis də ku.vɛʁ.tyʁ dy swaʁ/",
    sampleSentenceFr: "Notre gouvernante a préparé votre service de couverture avec des sels de bain à la lavande.",
  },
  "dict-fo-chk-3": {
    frenchTerm: "Règlement Express de la Note (Folio)",
    frenchIpa: "/ʁɛ.ɡlə.mɑ̃ ɛks.pʁɛs də la nɔt/",
    sampleSentenceFr: "Puis-je vous présenter votre relevé de compte préliminaire pour une vérification en toute discrétion ?",
  },

  // Dining & Gastronomy
  "dict-dg-din-1": {
    frenchTerm: "Menu Dégustation Gastronomique 5 Étoiles",
    frenchIpa: "/mə.ny de.ɡys.ta.sjɔ̃ ɡas.tʁɔ.nɔ.mik sɛ̃k.z‿e.twal/",
    sampleSentenceFr: "Notre Chef Étoilé a composé un menu dégustation d'exception inspiré par les herbes du terroir local.",
  },
  "dict-dg-din-2": {
    frenchTerm: "Accord Mets et Vins du Sommelier",
    frenchIpa: "/a.kɔʁ mɛ.z‿e vɛ̃ dy sɔ.mə.lje/",
    sampleSentenceFr: "Notre Sommelier vous propose un accord mets et vins prestigieux pour accompagner chaque plat.",
  },
  "dict-dg-all-1": {
    frenchTerm: "Protocole de Sécurité des Allergènes Alimentaires",
    frenchIpa: "/pʁɔ.tɔ.kɔl də se.ky.ʁi.te de.z‿a.lɛʁ.ʒɛn a.li.mɑ̃.tɛʁ/",
    sampleSentenceFr: "Nous appliquons une vigilance absolue concernant toute allergie alimentaire ou intolérance au gluten.",
  },

  // VIP Guest Relations
  "dict-vr-rec-1": {
    frenchTerm: "Gestion Prévenante des Réclamations (Protocole L.A.S.T.)",
    frenchIpa: "/ʒɛs.tjɔ̃ pʁe.və.nɑ̃t de ʁe.kla.ma.sjɔ̃/",
    sampleSentenceFr: "Je prends personnellement en charge votre demande afin de vous garantir une résolution immédiate et irréprochable.",
  },
  "dict-vr-con-1": {
    frenchTerm: "Conciergerie Internationale Les Clefs d'Or",
    frenchIpa: "/kɔ̃.sjɛʁ.ʒə.ʁi ɛ̃.tɛʁ.na.sjɔ.nal le kle d‿ɔʁ/",
    sampleSentenceFr: "Nos concierges Clefs d'Or sont à votre entière disposition pour orchestrer des accès exclusifs aux musées.",
  },
  "dict-vr-spe-1": {
    frenchTerm: "Dîner Romantique Privé pour Anniversaire de Mariage",
    frenchIpa: "/di.ne ʁɔ.mɑ̃.tik pʁi.ve puʁ a.ni.vɛʁ.sɛʁ də ma.ʁjaʒ/",
    sampleSentenceFr: "Nous avons dressé une table aux chandelles sur votre terrasse privée pour célébrer votre anniversaire de mariage.",
  },

  // Tours & Sightseeing
  "dict-ts-exc-1": {
    frenchTerm: "Itinéraire Sur Mesure & Guide Historien Privé",
    frenchIpa: "/i.ti.ne.ʁɛʁ syʁ mə.zyʁ e ɡid is.tɔ.ʁjɛ̃ pʁi.ve/",
    sampleSentenceFr: "Notre Concierge a conçu pour vous un itinéraire sur mesure à travers les ruelles historiques de la ville.",
  },
  "dict-ts-loc-1": {
    frenchTerm: "Site Classé au Patrimoine Mondial de l'UNESCO",
    frenchIpa: "/sit kla.se o pa.tʁi.mwan mɔ̃.djal də l‿y.nɛs.ko/",
    sampleSentenceFr: "La baie d'Along constitue un chef-d'œuvre géologique inscrit au patrimoine mondial de l'humanité.",
  },

  // Transit & Chauffeur
  "dict-tt-chf-1": {
    frenchTerm: "Transfert Privé en Limousine avec Chauffeur",
    frenchIpa: "/tʁɑ̃s.fɛʁ pʁi.ve ɑ̃ li.mu.zin a.vɛk ʃo.fœʁ/",
    sampleSentenceFr: "Votre chauffeur privé en berline haut de gamme vous attendra dès la sortie du salon d'honneur de l'aéroport.",
  },

  // Wellness & Spa
  "dict-ws-spa-1": {
    frenchTerm: "Rituel de Soin Holistique aux Pierres Chaudes de Basalte",
    frenchIpa: "/ʁi.tɥɛl də swɛ̃ ɔ.lis.tik o pjɛʁ ʃod də ba.zalt/",
    sampleSentenceFr: "Ce soin signature aux huiles précieuses et pierres de basalte libère toutes les tensions musculaires.",
  },

  // MICE & Events
  "dict-me-con-1": {
    frenchTerm: "Grand Salon Diplomatique & Traduction Simultanée",
    frenchIpa: "/ɡʁɑ̃ sa.lɔ̃ di.plɔ.ma.tik e tʁa.dyk.sjɔ̃ si.myl.ta.ne/",
    sampleSentenceFr: "Notre salon de réception diplomatique dispose de cabines de traduction simultanée insonorisées.",
  },

  // Recreation & Golf
  "dict-rec-golf-1": {
    frenchTerm: "Parcours de Golf 18 Trous de Championnat en Bord de Mer",
    frenchIpa: "/paʁ.kuʁ də ɡɔlf diz.nœf tʁu də ʃɑ̃.pjɔ.na ɑ̃ bɔʁ də mɛʁ/",
    sampleSentenceFr: "Ce parcours links 18 trous dessiné par Greg Norman offre des défis stimulants face aux vents marins.",
  },
  "dict-fo-chk-4": {
    frenchTerm: "Enregistrement Prioritaire & Attribution d'Étage Privatif",
    frenchIpa: "/ɑ̃.ʁə.ʒis.tʁə.mɑ̃ pʁjɔ.ʁi.tɛʁ e a.tʁi.by.sjɔ̃ d‿e.taʒ pʁi.va.tif/",
    sampleSentenceFr: "Nous avons le plaisir de vous assigner un étage privé avec accès exclusif au Club Lounge.",
  },
  "dict-dg-bev-1": {
    frenchTerm: "Sélection de Grands Vins & Dégustation en Cave Privée",
    frenchIpa: "/se.lɛk.sjɔ̃ də ɡʁɑ̃ vɛ̃ e de.ɡys.ta.sjɔ̃ ɑ̃ kav pʁi.ve/",
    sampleSentenceFr: "Notre Sommelier vous convie à une dégustation confidentielle dans notre cave voûtée du XIXe siècle.",
  },
  "dict-dg-fst-1": {
    frenchTerm: "Service de Table à la Française & Couverts en Argent",
    frenchIpa: "/sɛʁ.vis də tabl a la fʁɑ̃.sɛz e ku.vɛʁ ɑ̃.n‿aʁ.ʒɑ̃/",
    sampleSentenceFr: "Chaque couvert en argent massif Christofle est dressé selon les canons stricts du service à la française.",
  },
  "dict-ts-act-1": {
    frenchTerm: "Croisière Privée au Coucher du Soleil sur Voilier Classique",
    frenchIpa: "/kʁwa.zjɛʁ pʁi.ve o ku.ʃe dy sɔ.lɛj syʁ vwa.lje kla.sik/",
    sampleSentenceFr: "Embarquez à bord de notre goélette pour une coupe de champagne face au soleil couchant.",
  },
  "dict-ch-eti-1": {
    frenchTerm: "Protocole Diplomatique & Étiquette Aristocratique",
    frenchIpa: "/pʁɔ.tɔ.kɔl di.plɔ.ma.tik e e.ti.kɛt a.ʁis.tɔ.kʁa.tik/",
    sampleSentenceFr: "L'art de recevoir à la française repose sur la discrétion, l'élégance du verbe et l'anticipation des désirs.",
  },
};

// 4. French Pronunciation Masterclass for Hospitality Working Professionals
export interface FrenchPronunciationRule {
  ruleName: string;
  ruleNameVi: string;
  pattern: string;
  explanation: string;
  examples: Array<{
    french: string;
    ipa: string;
    vietnamese: string;
    context: string;
  }>;
}

export const FRENCH_PRONUNCIATION_GUIDE: FrenchPronunciationRule[] = [
  {
    ruleName: "Nasal Vowels (Les Voyelles Nasales)",
    ruleNameVi: "Nguyên âm mũi đặc trưng tiếng Pháp (an/en, on, in/ain)",
    pattern: "an / en [ɑ̃], on [ɔ̃], in / ain [ɛ̃]",
    explanation: "Âm mũi tạo nên sự mềm mại, sang trọng trong phát âm tiếng Pháp. Không khép môi hoàn toàn và để luồng hơi thoát một phần qua mũi.",
    examples: [
      {
        french: "Bienvenue",
        ipa: "/bjɛ̃.və.ny/",
        vietnamese: "Nhiệt liệt chào mừng",
        context: "Câu mở đầu bắt buộc khi khách bước vào tiền sảnh hoặc nhà hàng.",
      },
      {
        french: "Champagne",
        ipa: "/ʃɑ̃.paɲ/",
        vietnamese: "Rượu sâm-panh Pháp",
        context: "Phục vụ thức uống khai vị chào mừng tại sảnh đón khách.",
      },
      {
        french: "Réservation",
        ipa: "/ʁe.zɛʁ.va.sjɔ̃/",
        vietnamese: "Đặt phòng / Đặt bàn trước",
        context: "Kiểm tra thông tin lưu trú của khách VIP trên hệ thống PMS.",
      },
    ],
  },
  {
    ruleName: "The French 'R' Sound (Le 'R' Uvular)",
    ruleNameVi: "Âm R họng quý phái kiểu Pháp (Uvular Fricative [ʁ])",
    pattern: "r [ʁ] (phát âm từ cuống họng, rung nhẹ lưỡi gà)",
    explanation: "Khác với âm 'R' uốn lưỡi trong tiếng Anh hay tiếng Việt, âm 'R' tiếng Pháp phát ra từ vòm họng mềm, tạo âm sắc trầm ấm, quý phái.",
    examples: [
      {
        french: "Monsieur",
        ipa: "/mə.sjø/",
        vietnamese: "Quý ông (danh xưng trang trọng)",
        context: "Luôn dùng kèm họ của khách: 'Monsieur le Baron', 'Monsieur Dupont'.",
      },
      {
        french: "Grand Cru",
        ipa: "/ɡʁɑ̃ kʁy/",
        vietnamese: "Phẩm cấp vang thượng hạng",
        context: "Tư vấn danh mục rượu vang danh giá vùng Bordeaux và Bourgogne.",
      },
      {
        french: "Plaisir",
        ipa: "/ple.ziʁ/",
        vietnamese: "Niềm vui / Sự vinh hạnh",
        context: "Trong câu: 'Avec grand plaisir' (Rất hân hạnh được phục vụ).",
      },
    ],
  },
  {
    ruleName: "Vocalic Liaisons (La Liaison Hôtelière)",
    ruleNameVi: "Quy tắc nối âm liền mạch tạo nhịp điệu quý tộc",
    pattern: "Phụ âm cuối từ trước nối sang nguyên âm đầu từ sau",
    explanation: "Trong giao tiếp khách sạn 5 sao, nối âm (liaison) bắt buộc phải chuẩn xác để thể hiện phong thái trí thức và đẳng cấp ngoại giao cao nhất.",
    examples: [
      {
        french: "C'est_un honneur",
        ipa: "/sɛ.t‿œ̃.n‿ɔ.nœʁ/",
        vietnamese: "Thật là một niềm vinh dự",
        context: "Nối 't' sang 'un' và 'n' sang 'honneur' tạo thành chuỗi âm thanh du dương.",
      },
      {
        french: "Vous_accueillir",
        ipa: "/vu.z‿a.kœ.jiʁ/",
        vietnamese: "Đón tiếp quý khách",
        context: "Nối âm 's' thành âm [z] mềm mại: 'Quel plaisir de vous accueillir'.",
      },
      {
        french: "Nos_excuses",
        ipa: "/no.z‿ɛk.skyz/",
        vietnamese: "Lời xin lỗi chân thành của chúng tôi",
        context: "Sử dụng trong quy trình phục hồi dịch vụ (Service Recovery).",
      },
    ],
  },
  {
    ruleName: "Silent Finals & Aristocratic Cadence",
    ruleNameVi: "Quy tắc âm câm cuối từ & Tiết tấu nhã nhặn",
    pattern: "-d, -s, -t, -x, -z ở cuối từ thường câm",
    explanation: "Các phụ âm cuối thường không bật mạnh như tiếng Anh. Ngữ điệu tiếng Pháp trong ngành khách sạn luôn nhẹ nhàng, đều đặn và hơi ngân nhẹ ở âm tiết cuối.",
    examples: [
      {
        french: "Chariot de fromages",
        ipa: "/ʃa.ʁjo də fʁɔ.maʒ/",
        vietnamese: "Xe phô mai bàn tiệc ('t' câm, 's' câm)",
        context: "Dẫn thực khách chọn các loại phô mai hảo hạng.",
      },
      {
        french: "Plat du jour",
        ipa: "/pla dy ʒuʁ/",
        vietnamese: "Món ngon đặc sắc trong ngày ('t' câm)",
        context: "Thuyết minh món ăn đặc biệt của Bếp trưởng hôm nay.",
      },
    ],
  },
];

// 5. Diplomatic French Honorifics & Address Protocols
export const FRENCH_DIPLOMATIC_HONORIFICS = [
  {
    titleFr: "Monsieur",
    ipa: "/mə.sjø/",
    vietnamese: "Quý ông / Ngài",
    usageNote: "Dùng cho nam giới trưởng thành. Khi biết họ, luôn nói: 'Monsieur + Họ' (Ví dụ: Monsieur Laurent).",
  },
  {
    titleFr: "Madame",
    ipa: "/ma.dam/",
    vietnamese: "Quý bà / Thưa bà",
    usageNote: "Dùng cho tất cả phụ nữ trưởng thành. Không dùng 'Mademoiselle' trong ngữ cảnh thương mại 5 sao hiện đại.",
  },
  {
    titleFr: "Monsieur le Comte / Madame la Comtesse",
    ipa: "/mə.sjø lə kɔ̃t / ma.dam la kɔ̃.tɛs/",
    vietnamese: "Ngài Bá tước / Lệnh bà Bá tước phu nhân",
    usageNote: "Áp dụng cho giới quý tộc châu Âu lưu trú tại khách sạn theo danh mục khách VIP cung đình (Palace).",
  },
  {
    titleFr: "Monsieur l'Ambassadeur / Madame l'Ambassadrice",
    ipa: "/mə.sjø l‿ɑ̃.ba.sa.dœʁ / ma.dam l‿ɑ̃.ba.sa.dʁis/",
    vietnamese: "Kính thưa Ngài Đại sứ / Phu nhân Đại sứ",
    usageNote: "Sử dụng tại các yến tiệc ngoại giao và hội nghị thượng đỉnh MICE quốc tế.",
  },
  {
    titleFr: "Maître",
    ipa: "/mɛtʁ/",
    vietnamese: "Kính thưa Luật sư / Công chứng viên cao cấp",
    usageNote: "Danh xưng truyền thống dành cho luật sư, công chứng viên và các chuyên gia tư pháp hàng đầu nước Pháp.",
  },
];

// 6. Complete French-English-Vietnamese Upskilling Dialogues for Working Staff
export interface FrenchUpskillingDialogue {
  id: string;
  department: string;
  titleFr: string;
  titleEn: string;
  titleVi: string;
  situationContext: string;
  turns: Array<{
    speakerRole: string;
    speakerFr: string;
    textFr: string;
    textEn: string;
    textVi: string;
    ipaFr: string;
    tipVi: string;
  }>;
}

export const FRENCH_HOSPITALITY_DIALOGUES: FrenchUpskillingDialogue[] = [
  {
    id: "fr-dial-1",
    department: "Front Office & VIP Reception",
    titleFr: "L'Accueil Personnalisé en Suite Privative",
    titleEn: "Personalized Welcoming in Private Suite",
    titleVi: "Quy trình đón tiếp khách VIP Pháp tại phòng ngủ riêng",
    situationContext: "Một cặp vợ chồng doanh nhân cao cấp người Pháp đến khách sạn sau chuyến bay từ Paris. Nhân viên lễ tân đón tiếp trực tiếp tại sảnh thang máy và hộ tống lên phòng.",
    turns: [
      {
        speakerRole: "Staff (Réceptionniste)",
        speakerFr: "Réceptionniste",
        textFr: "Soyez les très bienvenus au Grand Hôtel, Monsieur et Madame de Rochefort. Votre voyage depuis Paris s'est-il déroulé dans les meilleures conditions ?",
        textEn: "A very warm welcome to The Grand Hotel, Mr. and Mrs. de Rochefort. Did your flight from Paris go smoothly?",
        textVi: "Nồng nhiệt chào mừng ông bà de Rochefort đến với khách sạn. Chuyến bay từ Paris của ông bà có thuận buồm xuôi gió không ạ?",
        ipaFr: "/swa.je le tʁɛ bjɛ̃.və.ny o ɡʁɑ̃.t‿o.tɛl, mə.sjø e ma.dam də ʁɔʃ.fɔʁ. vɔtʁ vwa.jaʒ də.pɥi pa.ʁi s‿ɛ.t‿il de.ʁu.le dɑ̃ le mɛ.jœʁ kɔ̃.di.sjɔ̃/",
        tipVi: "Hỏi thăm hành trình bằng câu hỏi mở thanh lịch 'dans les meilleures conditions' thay vì chỉ hỏi 'Good trip?'.",
      },
      {
        speakerRole: "Guest (Client VIP)",
        speakerFr: "Monsieur de Rochefort",
        textFr: "Un vol parfait, je vous remercie. Nous sommes ravis d'être de retour chez vous.",
        textEn: "A perfect flight, thank you. We are delighted to be back with you.",
        textVi: "Chuyến bay rất êm đẹp, cảm ơn cậu. Chúng tôi rất vui mừng được trở lại khách sạn.",
        ipaFr: "/œ̃ vɔl paʁ.fɛ, ʒə vu ʁə.mɛʁ.si. nu sɔm ʁa.vi d‿ɛtʁ də ʁə.tuʁ ʃe vu/",
        tipVi: "Khách dùng từ 'chez vous' (nhà của các bạn) thể hiện sự gắn bó thân thiết như trở về nhà.",
      },
      {
        speakerRole: "Staff (Réceptionniste)",
        speakerFr: "Réceptionniste",
        textFr: "C'est un privilège renouvelé pour toute notre équipe. Si vous le permettez, nous avons procédé à votre enregistrement anticipé. Vos bagages sont déjà disposés dans la Suite Impériale.",
        textEn: "It is a renewed privilege for our entire team. If you allow, we have processed your pre-registration. Your luggage is already placed in the Imperial Suite.",
        textVi: "Thật là một đặc ân cho toàn thể đội ngũ của chúng tôi. Xin phép được thông báo chúng tôi đã hoàn tất thủ tục nhận phòng trước. Hành lý của ông bà đã được bài trí sẵn tại phòng Imperial Suite.",
        ipaFr: "/sɛ.t‿œ̃ pʁi.vi.lɛʒ ʁə.nu.və.le puʁ tut nɔtʁ e.kip. si vu lə pɛʁ.mɛ.te, nu.z‿a.vɔ̃ pʁɔ.se.de a vɔtʁ ɑ̃.ʁə.ʒis.tʁə.mɑ̃ ɑ̃.ti.si.pe/",
        tipVi: "Dùng cụm 'un privilège renouvelé' (đặc ân được tái khẳng định) để tri ân lòng trung thành của khách cũ.",
      },
    ],
  },
  {
    id: "fr-dial-2",
    department: "Restaurant Gastronomique & Maître d'Hôtel",
    titleFr: "Le Service en Salle & Conseil du Sommelier",
    titleEn: "Fine Dining Service & Sommelier Wine Pairing",
    titleVi: "Nghi thức phục vụ ẩm thực cao cấp & Tư vấn phối vang",
    situationContext: "Thực khách ngồi tại bàn tiệc ẩm thực Pháp 2 sao Michelin chuẩn bị gọi món chính và lựa chọn rượu vang.",
    turns: [
      {
        speakerRole: "Staff (Maître d'Hôtel)",
        speakerFr: "Maître d'Hôtel",
        textFr: "Monsieur, Madame, le Chef a concocté pour ce soir un loup de mer poché au beurre blanc citronné. Puis-je vous laisser entre les mains expertes de notre Sommelier pour votre accord de vins ?",
        textEn: "Sir, Madam, the Chef has crafted tonight a poached sea bass with lemon beurre blanc. May I leave you in the expert hands of our Sommelier for your wine pairing?",
        textVi: "Thưa ông, thưa bà, tối nay Bếp trưởng sáng tạo món cá vược chần sốt bơ trắng hương chanh thanh nhã. Xin phép được chuyển lời sang Chuyên gia rượu vang để tư vấn chai vang đồng điệu nhất?",
        ipaFr: "/mə.sjø, ma.dam, lə ʃɛf a kɔ̃.kɔk.te puʁ sə swaʁ œ̃ lu də mɛʁ pɔ.ʃe o bœʁ blɑ̃ si.tʁɔ.ne/",
        tipVi: "Giới thiệu món ăn kèm tính từ gợi hình ẩm thực (beurre blanc citronné) và kết nối trôi chảy sang Sommelier.",
      },
      {
        speakerRole: "Staff (Sommelier)",
        speakerFr: "Sommelier",
        textFr: "Pour sublimer les notes iodées du loup de mer, je vous recommande un Chablis Premier Cru 2020. Sa minéralité pure et sa vivacité saline épouseront parfaitement l'onctuosité de la sauce.",
        textEn: "To elevate the sea bass notes, I recommend a 2020 Chablis Premier Cru. Its pure minerality and saline crispness will marry wonderfully with the sauce's creaminess.",
        textVi: "Để tôn vinh vị ngọt đại dương của cá vược, tôi trân trọng giới thiệu chai Chablis Premier Cru 2020. Khoáng chất tinh khiết và vị mặn mà thanh thoát sẽ hòa quyện hoàn mỹ cùng độ béo ngậy của sốt bơ.",
        ipaFr: "/puʁ sy.bli.me le nɔt jɔ.de dy lu də mɛʁ, ʒə vu ʁə.kɔ.mɑ̃d œ̃ ʃa.bli pʁə.mje kʁy dœ̃ mil vɛ̃/",
        tipVi: "Giải thích lý do phối vang dựa trên sự cân bằng: tính axit/khoáng chất của vang trắng cắt giảm độ béo ngậy của sốt bơ.",
      },
    ],
  },
  {
    id: "fr-dial-3",
    department: "Conciergerie Les Clefs d'Or",
    titleFr: "La Réservation d'une Expérience Exclusive",
    titleEn: "Bespoke Cultural Experience Booking",
    titleVi: "Tư vấn trải nghiệm đặc quyền & Đặt dịch vụ thượng lưu",
    situationContext: "Khách lưu trú muốn tìm một trải nghiệm văn hóa riêng tư không có khách du lịch đại trà.",
    turns: [
      {
        speakerRole: "Staff (Concierge Clefs d'Or)",
        speakerFr: "Concierge",
        textFr: "Bonjour Madame la Comtesse. Que pourrions-nous avoir l'honneur d'organiser pour agrémenter votre après-midi ?",
        textEn: "Good morning, Countess. What might we have the honor of arranging to embellish your afternoon?",
        textVi: "Kính chào phu nhân Bá tước. Chúng tôi có vinh dự được chuẩn bị điều gì để tô điểm thêm cho buổi chiều của phu nhân?",
        ipaFr: "/bɔ̃.ʒuʁ ma.dam la kɔ̃.tɛs. kə pu.ʁjɔ̃ nu a.vwaʁ l‿ɔ.nœʁ d‿ɔʁ.ɡa.ni.ze puʁ a.ɡʁe.mɑ̃.te vɔtʁ a.pʁɛ mi.di/",
        tipVi: "Dùng từ ngữ trau chuốt 'agrémenter' (tô điểm / làm cho thú vị hơn) thay vì câu hỏi thông thường 'What do you want to do?'.",
      },
      {
        speakerRole: "Staff (Concierge Clefs d'Or)",
        speakerFr: "Concierge",
        textFr: "J'ai pris la liberté de vous réserver une visite privée et nocturne de la galerie d'art, suivie d'un dîner au salon d'honneur avec le conservateur.",
        textEn: "I took the liberty of reserving for you a private after-hours tour of the art gallery, followed by dinner in the state room with the head curator.",
        textVi: "Tôi đã mạn phép đặt riêng cho phu nhân chuyến tham quan phòng tranh nghệ thuật sau giờ đóng cửa, kèm bữa tối thân mật cùng giám tuyển trưởng viện bảo tàng.",
        ipaFr: "/ʒ‿e pʁi la li.bɛʁ.te də vu ʁe.zɛʁ.ve yn vi.zit pʁi.ve e nɔk.tyʁn də la ɡal.ʁi d‿aʁ/",
        tipVi: "Chủ động đề xuất các trải nghiệm 'chìa khóa vàng' độc bản mà tiền bạc thông thường không mua được.",
      },
    ],
  },
];

