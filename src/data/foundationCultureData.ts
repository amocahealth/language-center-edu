/**
 * Foundation & Cultural Etiquette Data
 * Specially designed for:
 * 1. Workers with zero previous hospitality experience (beginners / newcomers)
 * 2. Normal travelers & tourists seeking to understand and respect local and international cultures
 * Complete in English, French, and Vietnamese.
 */

export interface BasicLessonPhrase {
  id: string;
  phraseEn: string;
  phraseFr: string;
  phraseVi: string;
  ipaEn: string;
  ipaFr: string;
  contextUsage: string;
  beginnerTip: string;
}

export interface FoundationWorkerLesson {
  id: string;
  number: number;
  titleEn: string;
  titleFr: string;
  titleVi: string;
  subtitleEn: string;
  subtitleFr: string;
  subtitleVi: string;
  iconName: string;
  keyPrinciples: Array<{
    ruleEn: string;
    ruleFr: string;
    ruleVi: string;
    explanation: string;
  }>;
  starterPhrases: BasicLessonPhrase[];
  dosAndDonts: {
    dos: string[];
    donts: string[];
  };
}

export interface TravelerCultureGuide {
  id: string;
  category: "sacred_sites" | "dining_etiquette" | "social_taboos" | "polite_phrases" | "eco_responsible" | "cultural_souvenirs";
  titleEn: string;
  titleFr: string;
  titleVi: string;
  subtitleEn: string;
  subtitleFr: string;
  subtitleVi: string;
  iconName: string;
  culturalBackground: {
    en: string;
    fr: string;
    vi: string;
  };
  rulesOfRespect: Array<{
    title: string;
    titleFr: string;
    titleVi: string;
    descriptionEn: string;
    descriptionFr: string;
    descriptionVi: string;
    importance: "Essential" | "Highly Recommended" | "Golden Rule";
  }>;
  travelerPhrases?: BasicLessonPhrase[];
}

export interface CultureQuizQuestion {
  id: string;
  targetGroup: "worker" | "traveler";
  questionVi: string;
  questionEn: string;
  questionFr: string;
  options: Array<{
    textVi: string;
    textEn: string;
    textFr: string;
  }>;
  correctIndex: number;
  explanationVi: string;
}

// ==========================================
// 1. LESSONS FOR ZERO-EXPERIENCE WORKERS
// ==========================================

export const FOUNDATION_WORKER_LESSONS: FoundationWorkerLesson[] = [
  {
    id: "worker-01-posture-welcome",
    number: 1,
    titleEn: "First Day on the Job: Posture, Warm Smile & 2-Handed Respect",
    titleFr: "Premier Jour de Travail : Posture, Sourire & Respect à Deux Mains",
    titleVi: "Ngày Đầu Vào Nghề: Dáng Đứng, Nụ Cười & Nghi Thức Trao Nhận 2 Tay",
    subtitleEn: "Mastering the non-verbal foundation that instantly builds trust with guests",
    subtitleFr: "Maîtriser les bases non-verbales qui instaurent immédiatement la confiance",
    subtitleVi: "Làm chủ ngôn ngữ cơ thể, ánh mắt ấm áp và nghi lễ chào hỏi bước đầu",
    iconName: "UserCheck",
    keyPrinciples: [
      {
        ruleEn: "The 3-Second Golden Smile & Eye Contact Rule",
        ruleFr: "La Règle d'Or des 3 Secondes : Sourire et Contact Visuel",
        ruleVi: "Quy tắc vàng 3 giây: Mỉm cười ấm áp và giao tiếp bằng mắt",
        explanation: "Khi khách bước vào phạm vi 3 mét hoặc trong 3 giây đầu tiên, hãy dừng việc đang làm dở, ngẩng đầu, mỉm cười nhẹ và cúi đầu chào 15 độ. Khách sẽ cảm thấy mình được đón nhận ngay lập tức."
      },
      {
        ruleEn: "Two-Handed Presentation (The Asian & International Respect Protocol)",
        ruleFr: "Présentation à Deux Mains (Le Protocole de Respect Universel)",
        ruleVi: "Nghi thức trao nhận đồ vật bằng cả 2 tay",
        explanation: "Khi đưa chìa khóa phòng, hóa đơn, menu, bút viết hoặc tiền thối lại cho khách, luôn dùng cả 2 tay với ngón tay khép kín, thân người hơi cúi nhẹ. Tuyệt đối không dùng 1 tay quăng hay đẩy đồ vật về phía khách."
      },
      {
        ruleEn: "Upright Posture & Natural Hand Placement",
        ruleFr: "Posture Droite & Position Naturelle des Mains",
        ruleVi: "Dáng đứng thẳng lưng và cách đặt tay tự nhiên",
        explanation: "Đứng thẳng lưng, vai mở rộng, hai tay đan nhẹ trước bụng hoặc thả lỏng tự nhiên bên sườn. Tuyệt đối không khoanh tay trước ngực (tạo cảm giác xa cách, phòng thủ) hoặc đút tay vào túi quần."
      }
    ],
    starterPhrases: [
      {
        id: "wp-1-1",
        phraseEn: "Good morning / Good afternoon! Welcome to our hotel. How may I assist you today?",
        phraseFr: "Bonjour ! Bienvenue au sein de notre établissement. Comment puis-je vous être utile aujourd'hui ?",
        phraseVi: "Dạ xin chào quý khách! Chào mừng quý khách đã đến với chúng tôi. Em có thể hỗ trợ gì cho mình hôm nay ạ?",
        ipaEn: "/ɡʊd ˈmɔːrnɪŋ ˈwɛlkəm tuː ˈaʊər hoʊˈtɛl haʊ meɪ aɪ əˈsɪst juː/",
        ipaFr: "/bɔ̃.ʒuʁ bjɛ̃.və.ny o sɛ̃ də nɔtʁ e.ta.blis.mɑ̃ kɔ.mɑ̃ pɥi.ʒə vu.z‿ɛtʁ y.til/",
        contextUsage: "Chào đón khách ngay khi bước chân vào cửa hoặc đến trước quầy phục vụ.",
        beginnerTip: "Nói với tốc độ vừa phải, giọng nói ấm áp, hơi lên giọng nhẹ ở cuối câu để thể hiện sự sẵn lòng giúp đỡ."
      },
      {
        id: "wp-1-2",
        phraseEn: "Here is your room key and Wi-Fi access, please. Allow me to show you the elevator.",
        phraseFr: "Voici votre clé de chambre ainsi que les accès Wi-Fi. Permettez-moi de vous indiquer l'ascenseur.",
        phraseVi: "Dạ đây là chìa khóa phòng và thông tin Wi-Fi của quý khách ạ. Xin phép để em hướng dẫn mình lối đi thang máy.",
        ipaEn: "/hɪər ɪz jɔːr ruːm kiː ænd ˈwaɪfaɪ ˈæksɛs pliːz/",
        ipaFr: "/vwa.si vɔtʁ kle də ʃɑ̃bʁ ɛ̃.si kə le.z‿ak.sɛ wi.fi/",
        contextUsage: "Trao chìa khóa phòng và hướng dẫn đường đi cho khách mới đến.",
        beginnerTip: "Dùng cả hai tay trao thẻ khóa, tay còn lại mở rộng lòng bàn tay hướng về phía thang máy."
      }
    ],
    dosAndDonts: {
      dos: [
        "Mỉm cười thân thiện và nhìn vào mắt khách với sự tôn trọng.",
        "Trao nhận mọi vật phẩm (thẻ, tiền, bút) bằng cả 2 tay.",
        "Luôn đứng thẳng người và giữ đầu tóc, trang phục gọn gàng sạch sẽ.",
        "Nói 'Dạ', 'Làm ơn' (Please / S'il vous plaît) và 'Cảm ơn' (Thank you / Merci) thường xuyên."
      ],
      donts: [
        "Không dùng điện thoại cá nhân hoặc lướt mạng xã hội trước mặt khách.",
        "Không khoanh tay trước ngực, không tựa lưng vào tường hoặc chống cằm.",
        "Không nói chuyện riêng, cười đùa lớn tiếng với đồng nghiệp trong khu vực khách thấy.",
        "Không chỉ trỏ bằng một ngón tay (luôn dùng cả bàn tay ngửa lên để chỉ hướng)."
      ]
    }
  },

  {
    id: "worker-02-when-you-dont-know",
    number: 2,
    titleEn: "When You Don't Know: The 3-Step Graceful Response",
    titleVi: "Khi Chưa Biết Câu Trả Lời: Quy Tắc 3 Bước Bình Tĩnh & Chuyên Nghiệp",
    titleFr: "Quand On Ne Sait Pas : La Réponse Élégante en 3 Étapes",
    subtitleEn: "How to handle unfamiliar guest inquiries without ever saying 'I don't know'",
    subtitleFr: "Comment gérer les demandes inconnues sans jamais prononcer 'Je ne sais pas'",
    subtitleVi: "Cách giải quyết câu hỏi khó của khách một cách khéo léo, không bao giờ lắc đầu từ chối",
    iconName: "HelpCircle",
    keyPrinciples: [
      {
        ruleEn: "Step 1: Validate with Gratitude, Never Say 'I Don't Know'",
        ruleFr: "Étape 1 : Valider avec Reconnaissance, Ne Jamais Dire 'Je Ne Sais Pas'",
        ruleVi: "Bước 1: Tiếp nhận tích cực, tuyệt đối không nói 'Tôi không biết'",
        explanation: "Người mới vào nghề thường sợ hãi và vội lắc đầu 'I don't know'. Thay vào đó, hãy nói: 'Dạ câu hỏi này rất hay, em xin phép kiểm tra ngay để gửi thông tin chính xác nhất đến quý khách ạ!'"
      },
      {
        ruleEn: "Step 2: Ask for a Moment & Consult Your Supervisor",
        ruleFr: "Étape 2 : Demander un Instant & Consulter Votre Responsable",
        ruleVi: "Bước 2: Xin phép khách đợi vài phút và hỏi ý kiến quản lý / đồng nghiệp",
        explanation: "Báo cho khách biết bạn đang đi tìm câu trả lời cho họ: 'Xin quý khách vui lòng đợi em trong 2 phút ạ.' Sau đó nhanh chóng hỏi trưởng ca hoặc tra cứu tài liệu."
      },
      {
        ruleEn: "Step 3: Return Promptly with the Solution & Thank the Guest",
        ruleFr: "Étape 3 : Revenir Rapidement avec la Réponse & Remercier l'Hôte",
        ruleVi: "Bước 3: Quay lại phản hồi nhanh chóng và cảm ơn khách đã kiên nhẫn",
        explanation: "Khi có thông tin, quay lại ngay và nói: 'Cảm ơn quý khách đã kiên nhẫn đợi em. Dạ thông tin chính xác là...' Khách sẽ đánh giá rất cao sự chu đáo của bạn."
      }
    ],
    starterPhrases: [
      {
        id: "wp-2-1",
        phraseEn: "That is a wonderful question! Allow me a brief moment to confirm the exact details for you.",
        phraseFr: "C'est une excellente question ! Accordez-moi un court instant pour en vérifier les détails précis pour vous.",
        phraseVi: "Dạ câu hỏi của quý khách rất hay! Xin phép cho em 1 phút để kiểm tra thông tin chính xác nhất gửi đến mình ạ.",
        ipaEn: "/ðæt ɪz ə ˈwʌndərfʊl ˈkwɛstʃən əˈlaʊ miː ə briːf ˈmoʊmənt tuː kənˈfɜːrm/",
        ipaFr: "/sɛ t‿yn ɛk.sɛ.lɑ̃t kɛs.tjɔ̃ a.kɔʁ.de mwa œ̃ kuʁ ɛ̃s.tɑ̃ puʁ ɑ̃ ve.ʁi.fje le de.taj/",
        contextUsage: "Khi khách hỏi về lịch xe buýt, giờ mở cửa bảo tàng hoặc một món ăn mà bạn chưa rõ.",
        beginnerTip: "Tỏ ra tự tin và vui vẻ, biến việc chưa biết thành một cơ hội học hỏi và hỗ trợ tận tâm."
      },
      {
        id: "wp-2-2",
        phraseEn: "Thank you so much for your patience. I have verified that the morning tour departs at eight o'clock.",
        phraseFr: "Merci infiniment pour votre bienveillante patience. J'ai vérifié : l'excursion matinale part à huit heures précises.",
        phraseVi: "Dạ em cảm ơn quý khách rất nhiều vì đã kiên nhẫn đợi em. Em đã kiểm tra rồi ạ, chuyến tham quan buổi sáng khởi hành lúc 8 giờ đúng ạ.",
        ipaEn: "/θæŋk juː soʊ mʌtʃ fɔːr jɔːr ˈpeɪʃəns aɪ hæv ˈvɛrɪfaɪd/",
        ipaFr: "/mɛʁ.si ɛ̃.fi.ni.mɑ̃ puʁ vɔtʁ pa.sjɑ̃s ʒ‿e ve.ʁi.fje l‿ɛks.kyʁ.sjɔ̃ paʁ a ɥi.t‿œʁ/",
        contextUsage: "Khi quay lại sau khi đã hỏi được câu trả lời từ quản lý hoặc hệ thống.",
        beginnerTip: "Luôn mở đầu bằng câu cảm ơn sự kiên nhẫn của khách trước khi đưa ra thông tin."
      }
    ],
    dosAndDonts: {
      dos: [
        "Chủ động đi tìm câu trả lời thay vì để khách tự xoay xở.",
        "Hỏi ngay trưởng ca nếu bạn không chắc chắn 100%.",
        "Ghi chú lại câu trả lời vào sổ tay để lần sau gặp lại là biết ngay.",
        "Thông báo thời gian ước tính (ví dụ: 'xin đợi em 2 phút')."
      ],
      donts: [
        "Không đoán mò hoặc bịa ra câu trả lời sai lệch cho khách.",
        "Không bỏ đi tìm câu trả lời mà không xin phép khách trước.",
        "Không đổ lỗi ('Do em mới đi làm nên em không biết gì đâu').",
        "Không nói 'Cái này không phải việc của bộ phận em'."
      ]
    }
  },

  {
    id: "worker-03-polite-directions-assistance",
    number: 3,
    titleEn: "Guiding Directions & Handling Everyday Requests",
    titleVi: "Chỉ Dẫn Đường Đi Lịch Thiệp & Hỗ Trợ Nhu Cầu Hàng Ngày",
    titleFr: "Indiquer le Chemin avec Courtoisie & Gérer les Demandes du Quotidien",
    subtitleEn: "Using open-palm gestures and clear pacing to guide guests with warmth",
    subtitleFr: "Utiliser le geste de la paume ouverte et un rythme clair pour guider les hôtes",
    subtitleVi: "Nghệ thuật hướng dẫn đường đi bằng lòng bàn tay ngửa và hỗ trợ khách ân cần",
    iconName: "Compass",
    keyPrinciples: [
      {
        ruleEn: "The Open-Palm Guiding Gesture (Never Point with One Finger)",
        ruleFr: "Le Geste de la Paume Ouverte (Ne Jamais Pointer du Doigt)",
        ruleVi: "Cử chỉ chỉ đường bằng cả lòng bàn tay mở (Không dùng 1 ngón tay)",
        explanation: "Trong văn hóa quốc tế và dịch vụ hiếu khách, chỉ trỏ bằng 1 ngón tay bị xem là thô lỗ hoặc ra lệnh. Luôn khép các ngón tay lại, lòng bàn tay ngửa lên ở góc 45 độ chỉ về hướng cần đến."
      },
      {
        ruleEn: "Walk Along, Don't Just Point (The 5-Step Accompanying Rule)",
        ruleFr: "Accompagner Quelques Pas, Pas Seulement Pointer",
        ruleVi: "Đi cùng vài bước chân thay vì chỉ đứng một chỗ chỉ trỏ",
        explanation: "Nếu địa điểm gần (nhà vệ sinh sảnh, thang máy, phòng ăn sáng), hãy bước cùng khách 3 - 5 bước và nói: 'Xin mời quý khách đi theo em ạ.' Hành động nhỏ này tạo nên sự khác biệt rất lớn."
      }
    ],
    starterPhrases: [
      {
        id: "wp-3-1",
        phraseEn: "The restrooms are just past the lounge on your right. Please follow me, I will show you.",
        phraseFr: "Les commodités se trouvent juste après le salon sur votre droite. Suivez-moi, je vous accompagne.",
        phraseVi: "Dạ nhà vệ sinh nằm ngay phía sau phòng chờ bên tay phải ạ. Xin mời quý khách đi cùng em, em dẫn mình qua đó ạ.",
        ipaEn: "/ðə ˈrɛstruːmz ɑːr dʒʌst pæst ðə laʊndʒ ɒn jɔːr raɪt/",
        ipaFr: "/le kɔ.mɔ.di.te sə tʁuv ʒyst a.pʁɛ lə sa.lɔ̃ syʁ vɔtʁ dʁwat sɥi.ve mwa/",
        contextUsage: "Khi khách hỏi nhà vệ sinh, nhà hàng hoặc quầy thông tin.",
        beginnerTip: "Mở lòng bàn tay hướng về phía trước và bước đi nhẹ nhàng trước khách nửa bước."
      },
      {
        id: "wp-3-2",
        phraseEn: "Certainly! I would be delighted to assist you with your luggage.",
        phraseFr: "Certainement ! C'est avec grand plaisir que je vous aide avec vos bagages.",
        phraseVi: "Dạ chắc chắn rồi ạ! Em rất vui được hỗ trợ quý khách mang hành lý ạ.",
        ipaEn: "/ˈsɜːrtnli aɪ wʊd biː dɪˈlaɪtɪd tuː əˈsɪst juː wɪð jɔːr ˈlʌɡɪdʒ/",
        ipaFr: "/sɛʁ.tɛn.mɑ̃ sɛ t‿a.vɛk ɡʁɑ̃ plɛ.ziʁ kə ʒə vu.z‿ɛd a.vɛk vo ba.ɡaʒ/",
        contextUsage: "Khi thấy khách xách đồ nặng hoặc khách nhờ bê đồ.",
        beginnerTip: "Chủ động đề nghị giúp đỡ trước khi khách phải lên tiếng nhờ."
      }
    ],
    dosAndDonts: {
      dos: [
        "Mở lòng bàn tay khi chỉ hướng, các ngón tay khép nhẹ thanh lịch.",
        "Nếu rảnh tay, hãy hộ tống khách đến tận nơi khách muốn.",
        "Hỏi thăm nhẹ nhàng: 'Quý khách tìm thấy chỗ chưa ạ?' sau khi hướng dẫn."
      ],
      donts: [
        "Không dùng 1 ngón tay chỉ thẳng vào mặt khách hoặc chỉ lung tung.",
        "Không ngồi yên một chỗ nói trổng 'Ở đằng kia kìa'.",
        "Không dùng thuật ngữ nội bộ khách không hiểu (như 'B1', 'Back office', 'Staging area')."
      ]
    }
  },

  {
    id: "worker-04-handling-complaints-apology",
    number: 4,
    titleEn: "Handling Guest Complaints: The L.A.S.T. Compass for Beginners",
    titleFr: "Gestion des Réclamations : La Méthode L.A.S.T pour Débutants",
    titleVi: "Xoa Dịu Phàn Nàn & Lời Xin Lỗi Chân Thành: Quy Tắc L.A.S.T Cho Người Mới",
    subtitleEn: "Listen, Apologize, Solve, Thank — calm any frustrated guest with empathy",
    subtitleFr: "Écouter, s'Excuser, Résoudre, Remercier — désamorcer les tensions avec empathie",
    subtitleVi: "Lắng nghe chân thành, xin lỗi đồng cảm, giải quyết thỏa đáng và cảm ơn phản hồi của khách",
    iconName: "ShieldAlert",
    keyPrinciples: [
      {
        ruleEn: "L - Listen Actively Without Ever Interrupting",
        ruleFr: "L - Écouter Activement Sans Jamais Interrompre",
        ruleVi: "L - Lắng nghe chăm chú, tuyệt đối không ngắt lời khách",
        explanation: "Khi khách đang khó chịu hoặc bực mình, hãy để khách nói hết toàn bộ bức xúc. Giữ ánh mắt chân thành, gật đầu nhẹ để khách thấy mình được thấu hiểu. Tuyệt đối không cướp lời hay thanh minh giữa chừng."
      },
      {
        ruleEn: "A - Apologize Sincerity, Never Defend or Argue",
        ruleFr: "A - Présenter des Excuses Sincères, Ne Pas se Justifier",
        ruleVi: "A - Xin lỗi với sự đồng cảm, không đổ lỗi cho hoàn cảnh",
        explanation: "Lời xin lỗi không có nghĩa là bạn sai, mà là sự đồng cảm sâu sắc với cảm xúc không thoải mái của khách. Nói câu: 'Dạ em rất hiểu cảm xúc của quý khách, em thành thật xin lỗi vì sự bất tiện này ạ.'"
      },
      {
        ruleEn: "S & T - Solve with Urgency & Thank the Guest for Feedback",
        ruleFr: "S & T - Résoudre avec Célérité & Remercier pour le Signalement",
        ruleVi: "S & T - Đưa giải pháp ngay lập tức và cảm ơn khách đã phản hồi",
        explanation: "Hành động ngay: mang món mới, đổi phòng hoặc báo ngay quản lý hỗ trợ. Cuối cùng, cảm ơn khách vì đã góp ý giúp dịch vụ ngày càng hoàn thiện hơn."
      }
    ],
    starterPhrases: [
      {
        id: "wp-4-1",
        phraseEn: "I deeply apologize for this inconvenience. Allow me to rectify this for you immediately.",
        phraseFr: "Je vous présente mes sincères excuses pour ce désagrément. Permettez-moi de rectifier cela immédiatement.",
        phraseVi: "Dạ em thành thật xin lỗi quý khách về sự bất tiện này ạ. Xin phép để em xử lý ngay lập tức cho mình ạ.",
        ipaEn: "/aɪ ˈdiːpli əˈpɒlədʒaɪz fɔːr ðɪs ˌɪnkənˈviːniəns əˈlaʊ miː tuː ˈrɛktɪfaɪ ðɪs/",
        ipaFr: "/ʒə vu pʁe.zɑ̃t me sɛ̃.sɛʁ.z‿ɛks.kyz puʁ sə de.za.ɡʁe.mɑ̃ pɛʁ.mɛ.te mwa/",
        contextUsage: "Khi khách phàn nàn món ăn bị nguội, phòng chưa được dọn sạch hoặc nước chảy yếu.",
        beginnerTip: "Nói giọng trầm ấm, chân thành, nhìn thẳng vào mắt khách và hơi cúi đầu thể hiện sự khiêm nhường."
      },
      {
        id: "wp-4-2",
        phraseEn: "Thank you for bringing this to our attention. Your comfort is our absolute priority.",
        phraseFr: "Merci infiniment de nous avoir signalé ce point. Votre confort demeure notre priorité absolue.",
        phraseVi: "Dạ em cảm ơn quý khách rất nhiều vì đã góp ý cho chúng em ạ. Sự thoải mái của quý khách là ưu tiên hàng đầu của chúng em.",
        ipaEn: "/θæŋk juː fɔːr ˈbrɪŋɪŋ ðɪs tuː ˈaʊər əˈtɛnʃən jɔːr ˈkʌmfərt ɪz ˈæbsəluːt praɪˈɒrəti/",
        ipaFr: "/mɛʁ.si ɛ̃.fi.ni.mɑ̃ də nu.z‿a.vwaʁ si.ɲa.le sə pwɛ̃ vɔtʁ kɔ̃.fɔʁ də.mœʁ nɔtʁ pʁi.jɔ.ʁi.te/",
        contextUsage: "Xoa dịu khách và chuyển đổi phàn nàn thành cơ hội ghi điểm với dịch vụ 5 sao.",
        beginnerTip: "Luôn cảm ơn khách vì họ đã lên tiếng thay vì im lặng rời đi và không bao giờ quay lại."
      }
    ],
    dosAndDonts: {
      dos: [
        "Kiên nhẫn lắng nghe khách xả hết bức xúc trước khi nói.",
        "Nói lời xin lỗi bằng thái độ chân thành và giọng nói điềm tĩnh.",
        "Ghi chép lại chi tiết phàn nàn để báo cáo quản lý xử lý triệt để.",
        "Kiểm tra lại với khách sau khi đã giải quyết xong để đảm bảo khách đã hài lòng."
      ],
      donts: [
        "Không ngắt lời khách hoặc tranh cãi tay đôi 'Anh chị nhớ nhầm rồi'.",
        "Không đổ lỗi cho bộ phận khác ('Cái đó do bên bếp chậm trễ chứ không phải lỗi của em').",
        "Không giữ gương mặt lạnh lùng, cau mày hoặc tỏ thái độ bất mãn.",
        "Không hứa suông những việc ngoài thẩm quyền mà không báo cáo cấp trên."
      ]
    }
  },

  {
    id: "worker-05-grooming-hygiene-presence",
    number: 5,
    titleEn: "Professional Grooming, Cleanliness & The Art of Quiet Steps",
    titleFr: "Présentation Professionnelle, Propreté & l'Art de la Démarche Discrète",
    titleVi: "Tác Phong Diện Mạo, Vệ Sinh Cá Nhân & Bước Đi Nhẹ Nhàng Lịch Thiệp",
    subtitleEn: "Flawless uniform, subtle fragrance, fresh breath and serene, quiet footsteps",
    subtitleFr: "Uniforme impeccable, parfum discret, haleine fraîche et démarche feutrée",
    subtitleVi: "Đồng phục chỉn chu, hơi thở thơm tho, móng tay gọn gàng và bước đi không gây tiếng ồn",
    iconName: "Sparkles",
    keyPrinciples: [
      {
        ruleEn: "Pristine Grooming & Cleanliness Before Every Shift",
        ruleFr: "Présentation et Hygiène Impeccables Avant Chaque Service",
        ruleVi: "Kiểm tra diện mạo trước gương trước khi bước ra khu vực đón khách",
        explanation: "Đồng phục phải được ủi phẳng phiu, sạch sẽ, cài đủ cúc và đeo bảng tên ngay ngắn bên ngực trái. Tóc tai gọn gàng, móng tay cắt ngắn sạch sẽ, không dùng nước hoa có mùi quá nồng."
      },
      {
        ruleEn: "The Silent Glide Technique (Quiet Footsteps in Public Corridors)",
        ruleFr: "La Démarche Feutrée (Pas Silencieux dans les Couloirs)",
        ruleVi: "Kỹ thuật bước đi nhẹ nhàng, không kéo lê giày dép tạo tiếng động",
        explanation: "Trong khách sạn và nhà hàng cao cấp, âm thanh bước chân dập thình thịch làm phá vỡ không gian yên tĩnh của khách. Hãy đi nhẹ nhàng bằng ức bàn chân, chuyển động êm ái như lướt nhẹ."
      },
      {
        ruleEn: "Respecting the 1-Meter Personal Space Bubble",
        ruleFr: "Respecter la Distance Intime d'un Mètre",
        ruleVi: "Khoảng cách lịch sự 1 mét và nhường đường cho khách",
        explanation: "Khi nói chuyện hoặc phục vụ, duy trì khoảng cách khoảng 1 cánh tay (80 - 100 cm). Khi gặp khách ở hành lang hay cửa thang máy, luôn chủ động lùi sang một bên, nghiêng người và nhường lối cho khách đi trước."
      }
    ],
    starterPhrases: [
      {
        id: "wp-5-1",
        phraseEn: "Pardon me, please allow me to step aside so you may pass.",
        phraseFr: "Pardonnez-moi, permettez-moi de m'effacer pour vous laisser passer.",
        phraseVi: "Dạ xin phép để em lùi sang một bên nhường lối cho quý khách ạ.",
        ipaEn: "/ˈpɑːrdn miː pliːz əˈlaʊ miː tuː stɛp əˈsaɪd soʊ juː meɪ pæs/",
        ipaFr: "/paʁ.dɔ.ne mwa pɛʁ.mɛ.te mwa də m‿e.fa.se puʁ vu lɛ.se pa.se/",
        contextUsage: "Khi gặp khách đi ngược chiều ở hành lang hẹp hoặc trước cửa thang máy.",
        beginnerTip: "Dừng bước, nghiêng người 45 độ sát mép tường, mỉm cười và đưa tay hướng lối đi."
      },
      {
        id: "wp-5-2",
        phraseEn: "May I refresh your amenities at this time, or would you prefer a more convenient moment?",
        phraseFr: "Puis-je réapprovisionner vos produits d'accueil maintenant, ou préférez-vous un autre moment ?",
        phraseVi: "Dạ em xin phép được bổ sung đồ dùng cho phòng mình bây giờ, hay quý khách muốn lúc khác thuận tiện hơn ạ?",
        ipaEn: "/meɪ aɪ rɪˈfrɛʃ jɔːr əˈmɛnətiz æt ðɪs taɪm ɔːr wʊd juː prɪˈfɜːr ə mɔːr kənˈviːniənt ˈmoʊmənt/",
        ipaFr: "/pɥi.ʒə ʁe.a.pʁɔ.vi.zjɔ.ne vo pʁɔ.dɥi d‿a.kœj mɛ̃t.nɑ̃ u pʁe.fe.ʁe vu œ̃ n‿otʁ mɔ.mɑ̃/",
        contextUsage: "Khi nhân viên buồng phòng hoặc phục vụ đến chăm sóc phòng của khách.",
        beginnerTip: "Luôn tôn trọng quyền riêng tư của khách, không bao giờ tự ý bước vào khi khách chưa mời."
      }
    ],
    dosAndDonts: {
      dos: [
        "Luôn tắm rửa sạch sẽ, dùng lăn khử mùi không mùi và chải răng thơm tho trước ca làm.",
        "Đi giày đế mềm, bước đi nhẹ nhàng, giữ lưng thẳng và mắt nhìn về phía trước.",
        "Chủ động đứng nép nhường đường cho khách ở mọi lối đi, cầu thang và thang máy.",
        "Rửa tay thường xuyên bằng xà phòng sau khi dọn dẹp hoặc trước khi bưng bê đồ ăn."
      ],
      donts: [
        "Không xịt nước hoa nồng nặc gây khó chịu hoặc dị ứng cho khách.",
        "Không kéo lê gót giày, chạy vội vã hoặc dậm chân mạnh ở khu vực sảnh và hành lang.",
        "Không nhai kẹo cao su, hút thuốc lá hoặc ngáp ngủ trước mặt khách.",
        "Không mang đồng phục nhăn nhúm, ố vàng hoặc giày bám bụi bẩn khi tiếp khách."
      ]
    }
  },

  {
    id: "worker-06-telephone-courtesy-messages",
    number: 6,
    titleEn: "Telephone & Intercom Courtesy: The 3-Ring Golden Standard",
    titleFr: "Courtoisie Téléphonique & Interphone : La Norme des 3 Sonneries",
    titleVi: "Nghi Thức Trực Điện Thoại 3 Tiếng Chuông & Ghi Nhận Tin Nhắn Chuẩn Xác",
    subtitleEn: "Smile through the wire, repeat guest names, and take flawless message notes",
    subtitleFr: "Sourire au téléphone, répéter les noms et transmettre des messages impeccables",
    subtitleVi: "Mỉm cười qua giọng nói, xưng tên bộ phận, nhắc lại yêu cầu và không để chuông reo quá 3 hồi",
    iconName: "Volume2",
    keyPrinciples: [
      {
        ruleEn: "The 3-Ring Rule: Answer Promptly with a Smile You Can Hear",
        ruleFr: "La Règle des 3 Sonneries : Décrocher Rapidement avec le Sourire",
        ruleVi: "Quy tắc 3 tiếng chuông: Nhấc máy nhanh với giọng nói 'mỉm cười'",
        explanation: "Tuyệt đối không để điện thoại reo quá 3 hồi chuông. Trước khi nhấc máy, hít một hơi sâu và mỉm cười nhẹ. Khoa học chứng minh nụ cười làm thay đổi âm sắc giọng nói, giúp người nghe cảm nhận ngay sự ấm áp dù không thấy mặt."
      },
      {
        ruleEn: "Standard Professional Greeting Format",
        ruleFr: "Structure de Salutation Professionnelle Standard",
        ruleVi: "Công thức chào chuẩn 4 phần: Lời chào + Bộ phận + Tên bạn + Sẵn lòng giúp đỡ",
        explanation: "Ví dụ: 'Dạ xin chào buổi sáng, quầy Lễ tân, em là Minh xin nghe. Em có thể hỗ trợ gì cho quý khách ạ?' (Good morning, Front Desk, this is Minh speaking. How may I assist you?)."
      },
      {
        ruleEn: "Repeat to Confirm & Take Written Notes (Zero Assumptions)",
        ruleFr: "Répéter pour Confirmer & Noter par Écrit (Zéro Supposition)",
        ruleVi: "Luôn nhắc lại yêu cầu của khách và ghi chép vào sổ nhật ký ca trực",
        explanation: "Để tránh sai sót, luôn lặp lại: 'Dạ em xin phép xác nhận lại: Quý khách cần 2 chai nước khoáng giao lên phòng 402 vào lúc 3 giờ chiều đúng không ạ?' Sau đó ghi lại vào sổ nhật ký và chuyển ngay cho bộ phận liên quan."
      }
    ],
    starterPhrases: [
      {
        id: "wp-6-1",
        phraseEn: "Good morning! Front Desk, Minh speaking. How may I be of service to you today?",
        phraseFr: "Bonjour ! Réception, Minh à votre écoute. Comment puis-je vous être utile aujourd'hui ?",
        phraseVi: "Dạ xin chào buổi sáng! Quầy Lễ tân, em là Minh xin nghe. Em có thể hỗ trợ gì cho quý khách hôm nay ạ?",
        ipaEn: "/ɡʊd ˈmɔːrnɪŋ frʌnt dɛsk mɪn ˈspiːkɪŋ haʊ meɪ aɪ biː ɒv ˈsɜːrvɪs tuː juː/",
        ipaFr: "/bɔ̃.ʒuʁ ʁe.sɛp.sjɔ̃ min a vɔtʁ e.kut kɔ.mɑ̃ pɥi.ʒə vu.z‿ɛtʁ y.til o.ʒuʁ.dɥi/",
        contextUsage: "Khi nhấc máy điện thoại nội bộ hoặc đường dây nóng của khách sạn.",
        beginnerTip: "Giữ ống nghe cách miệng khoảng 2-3 cm, nói rõ ràng, rành mạch và tốc độ vừa phải."
      },
      {
        id: "wp-6-2",
        phraseEn: "Certainly, Mr. Dupont. Allow me to confirm: two extra pillows to room 508. We will send them right away.",
        phraseFr: "Certainement, Monsieur Dupont. Permettez-moi de confirmer : deux oreillers supplémentaires en chambre 508. Nous vous les envoyons de suite.",
        phraseVi: "Dạ vâng thưa anh Dupont, em xin phép xác nhận lại: 2 chiếc gối bổ sung gửi lên phòng 508 ạ. Chúng em sẽ mang lên ngay cho mình ạ.",
        ipaEn: "/ˈsɜːrtnli ˈmɪstər djuːˈpɒnt əˈlaʊ miː tuː kənˈfɜːrm tuː ˈɛkstrə ˈpɪloʊz/",
        ipaFr: "/sɛʁ.tɛn.mɑ̃ mə.sjø dy.pɔ̃ pɛʁ.mɛ.te mwa də kɔ̃.fiʁ.me dø.z‿ɔ.ʁe.je sy.ple.mɑ̃.tɛʁ/",
        contextUsage: "Xác nhận lại yêu cầu của khách qua điện thoại trước khi cúp máy.",
        beginnerTip: "Đợi khách cúp máy trước rồi bạn mới đặt nhẹ ống nghe xuống bàn."
      }
    ],
    dosAndDonts: {
      dos: [
        "Nhấc máy trước tiếng chuông thứ ba với sự nhiệt tình và giọng nói mỉm cười.",
        "Luôn có sẵn bút và sổ tay cạnh điện thoại để ghi chép tên khách, số phòng và yêu cầu.",
        "Nhắc lại nội dung yêu cầu trước khi kết thúc cuộc gọi để đảm bảo chính xác 100%.",
        "Để khách gác máy trước rồi mới đặt ống nghe xuống nhẹ nhàng."
      ],
      donts: [
        "Không nhấc máy rồi nói trống không: 'Alo', 'Ai đấy?' hoặc 'Nghe nè'.",
        "Không vừa nhai đồ ăn hay uống nước vừa nghe điện thoại với khách.",
        "Không để khách phải chờ máy quá lâu (nếu cần giữ máy, hãy xin phép: 'Xin đợi em 30 giây ạ').",
        "Không dập mạnh ống nghe phát ra tiếng chát chúa vào tai khách."
      ]
    }
  },
  {
    id: "worker-07-cafe-dining-basics",
    number: 7,
    titleEn: "Café, Barista & Casual Dining Basics: Tray Balance, Cup Handle & Allergen Safety",
    titleFr: "Bases du Café & Service à Table : Plateau, Tasse & Sécurité Allergène",
    titleVi: "Nhập Môn Phục Vụ Café & Nhà Hàng: Cầm Ly Đúng Chuẩn, Đặt Quai Tách & Hỏi Dị Ứng",
    subtitleEn: "Essential first-week hygiene and table grace for aspiring baristas and servers",
    subtitleFr: "Les gestes fondamentaux d'hygiène et d'élégance pour serveurs et baristas débutants",
    subtitleVi: "Những thao tác nền tảng giúp người mới vào nghề F&B phục vụ tinh tế như chuyên gia",
    iconName: "UtensilsCrossed",
    keyPrinciples: [
      {
        ruleEn: "Never Touch the Rim of a Cup, Glass, or Utensil Blade",
        ruleFr: "Ne Jamais Toucher le Bord d'une Tasse, d'un Verre ou d'un Couvert",
        ruleVi: "Tuyệt đối không chạm ngón tay vào miệng ly, miệng tách hay phần đầu muỗng nĩa",
        explanation: "Luôn cầm ly có chân ở phần chân ly, cầm cốc nước ở 1/3 thân dưới và cầm tách cà phê ở quai tách. Đặt đĩa lót tách sao cho quai tách xoay về hướng 4 giờ (thuận tay phải của khách) kèm muỗng nhỏ đặt ngay ngắn bên phải."
      },
      {
        ruleEn: "Always Serve Espresso & Specialty Coffee with a Glass of Water",
        ruleFr: "Toujours Accompagner l'Espresso d'un Verre d'Eau Fraîche",
        ruleVi: "Luôn phục vụ tách cà phê kèm một ly nước lọc mát trên đĩa lót sạch",
        explanation: "Ly nước lọc giúp thực khách làm sạch khoang miệng trước khi thưởng thức trọn vẹn hương thơm của hạt cà phê đặc sản—đây là dấu hiệu nhận biết ngay lập tức một quán Café văn minh, chuyên nghiệp."
      },
      {
        ruleEn: "Verify Milk Choice, Sweetness & Allergies Before Preparing",
        ruleFr: "Vérifier le Choix de Lait, le Sucre et les Allergies Avant Préparation",
        ruleVi: "Luôn xác nhận rõ loại sữa (sữa tươi / sữa hạt), mức đường đá và dị ứng trước khi pha",
        explanation: "Nhiều du khách không dung nạp đường sữa (lactose intolerant) hoặc dị ứng các loại hạt. Hỏi kỹ và ghi chú rõ giúp tránh nhầm lẫn nguy hiểm cho sức khỏe của khách."
      }
    ],
    starterPhrases: [
      {
        id: "wp-7-1",
        phraseEn: "May I prepare your coffee hot or over ice, and do you prefer dairy or oat milk today?",
        phraseFr: "Souhaitez-vous votre café chaud ou glacé, avec du lait entier ou du lait d'avoine ?",
        phraseVi: "Hôm nay quý khách muốn dùng cà phê nóng hay đá, pha cùng sữa tươi hay sữa yến mạch ạ?",
        ipaEn: "/meɪ aɪ prɪˈpeər jɔːr ˈkɒf.i hɒt ɔːr ˈəʊ.vər aɪs, ænd duː juː prɪˈfɜːr ˈdeə.ri ɔːr əʊt mɪlk/",
        ipaFr: "/swɛ.te vu vɔtʁ ka.fe ʃo u ɡla.se, a.vɛk dy lɛ ɑ̃.tje u dy lɛ d‿a.vwan/",
        contextUsage: "Câu hỏi nhận order chuẩn mực tại quầy Café hoặc bàn ăn sáng.",
        beginnerTip: "Đặt đường/siro để riêng hoặc hỏi mức độ ngọt của khách trước khi pha sẵn."
      },
      {
        id: "wp-7-2",
        phraseEn: "Please be careful, the porcelain cup and plate are quite warm. Enjoy your coffee and pastry!",
        phraseFr: "Je vous prie de faire attention, la tasse est bien chaude. Excellente dégustation !",
        phraseVi: "Xin quý khách lưu ý tách sứ còn khá nóng ạ. Chúc quý khách thưởng thức cà phê và bánh ngon miệng!",
        ipaEn: "/pliːz biː ˈkeə.fəl, ðə ˈpɔː.səl.ɪn kʌp ɪz kwaɪt wɔːm. ɪnˈdʒɔɪ jɔːr ˈkɒf.i/",
        ipaFr: "/ʒə vu pʁi də fɛʁ a.tɑ̃.sjɔ̃, la tas ɛ bjɛ̃ ʃod. ɛk.sɛ.lɑ̃t de.ɡys.ta.sjɔ̃/",
        contextUsage: "Khi đặt tách trà nóng, cà phê hoặc đĩa thức ăn nóng xuống bàn cho khách.",
        beginnerTip: "Lời nhắc nhở nhiệt độ nhẹ nhàng thể hiện sự chu đáo bảo vệ khách khỏi bị bỏng."
      }
    ],
    dosAndDonts: {
      dos: [
        "Kiểm tra tách sứ không bị mẻ và lau khô hoàn toàn đáy tách trước khi đặt lên đĩa lót.",
        "Đặt món ăn nhẹ nhàng, không gây tiếng va chạm lách cách trên mặt bàn.",
        "Dùng ca đánh sữa riêng cho sữa hạt thực vật để tránh nhiễm chéo dị ứng đạm sữa.",
        "Quan sát châm thêm nước lọc cho khách một cách tinh tế mà không cần đợi khách gọi."
      ],
      donts: [
        "Không bao giờ kẹp ngón tay cái vào bên trong miệng đĩa hoặc miệng cốc khi bưng bê.",
        "Không tự ý thu dọn tách hoặc đĩa khi một người khác cùng bàn vẫn còn đang ăn uống.",
        "Không đặt hóa đơn tính tiền xuống bàn để giục khách về khi khách chưa yêu cầu thanh toán."
      ]
    }
  }
];

// ==========================================
// 2. CULTURAL ETIQUETTE FOR TRAVELERS
// ==========================================

export const TRAVELER_CULTURE_GUIDES: TravelerCultureGuide[] = [
  {
    id: "traveler-01-sacred-sites",
    category: "sacred_sites",
    titleEn: "Sacred Sites Decorum: Pagodas, Temples & Cathedrals",
    titleFr: "Lieux Sacrés : Respect dans les Pagodes, Temples & Cathédrales",
    titleVi: "Lễ Nghi Nơi Tôn Nghiêm: Đền Chùa, Nhà Thờ & Tôn Trọng Không Gian Tâm Linh",
    subtitleEn: "Dress codes, shoes removal, photography etiquette and mindful conduct",
    subtitleFr: "Code vestimentaire, retrait des chaussures et comportement respectueux",
    subtitleVi: "Quy chuẩn trang phục kín đáo, tháo giày dép, cách đi đứng và chụp ảnh tôn kính",
    iconName: "Landmark",
    culturalBackground: {
      en: "In Vietnam, France, and throughout the world, temples, pagodas, and historic cathedrals are active places of worship and spiritual reverence, not merely tourist backdrops. Respecting sacred spaces deepens your travel experience and honors the local community.",
      fr: "Au Vietnam, en France et partout dans le monde, les pagodes, temples et cathédrales historiques sont des lieux de dévotion vivants, et non de simples décors photo. Respecter ces sanctuaires enrichit votre voyage et honore les habitants.",
      vi: "Tại Việt Nam, Pháp và khắp nơi trên thế giới, đền chùa miếu mạo và các nhà thờ cổ kính là nơi thờ tự linh thiêng và sinh hoạt tâm linh của cộng đồng bản địa, không đơn thuần là điểm check-in du lịch. Ứng xử chuẩn mực thể hiện chiều sâu văn hóa của người lữ khách."
    },
    rulesOfRespect: [
      {
        title: "Modest Clothing (Cover Shoulders & Knees)",
        titleFr: "Tenue Décente (Épaules et Genoux Couverts)",
        titleVi: "Trang phục trang nhã, kín đáo (Che vai và qua đầu gối)",
        descriptionEn: "Wear shirts with sleeves and trousers or long skirts covering the knees. Avoid tank tops, short shorts, sheer fabrics, or low-cut necklines when visiting sacred grounds.",
        descriptionFr: "Portez des vêtements couvrant les épaules et les genoux. Évitez les débardeurs, shorts courts et décolletés plongeants dans les sanctuaires.",
        descriptionVi: "Mặc áo có tay, quần dài hoặc váy dài qua đầu gối. Tránh mặc áo sát nách, quần đùi ngắn, áo khoét sâu hay vải xuyên thấu khi bước vào khuôn viên tôn giáo.",
        importance: "Golden Rule"
      },
      {
        title: "Remove Shoes & Hats Before Entering the Inner Sanctum",
        titleFr: "Retirer Chaussures et Chapeaux Avant d'Entrer",
        titleVi: "Tháo giày dép và cất nón mũ trước khi bước vào chánh điện",
        descriptionEn: "At Asian Buddhist pagodas and communal houses, always take off your shoes and hats outside the main hall. Look for the shoe rack near the threshold.",
        descriptionFr: "Dans les pagodes asiatiques, déchaussez-vous toujours et retirez vos chapeaux avant de franchir le seuil du sanctuaire principal.",
        descriptionVi: "Tại các ngôi chùa Phật giáo và đình làng, luôn tháo giày dép và cởi mũ nón đặt ngay ngắn trên kệ bên ngoài trước khi bước vào bên trong.",
        importance: "Golden Rule"
      },
      {
        title: "Step Over the Threshold, Never Step ON It",
        titleFr: "Enjamber le Seuil, Ne Jamais Marcher DESSUS",
        titleVi: "Bước QUA bậu cửa gỗ, tuyệt đối KHÔNG GIẪM LÊN bậu cửa",
        descriptionEn: "In Vietnamese traditional architecture, the raised wooden door threshold symbolically protects the sacred energy of the shrine and represents the spine of the house. Always step over it with your feet.",
        descriptionFr: "Dans l'architecture traditionnelle vietnamienne, le seuil surélevé protège l'énergie sacrée. Enjambez-le toujours d'un pas souple sans jamais poser le pied dessus.",
        descriptionVi: "Trong kiến trúc đền chùa và nhà cổ Việt Nam, bậu cửa gỗ (ngưỡng cửa) tượng trưng cho sự ngăn cách thanh tịnh và là xương sống ngôi nhà. Hãy bước qua nhẹ nhàng, không bao giờ đặt chân giẫm lên bậu cửa.",
        importance: "Essential"
      },
      {
        title: "Mindful Photography & No Selfies Turning Back to Altars",
        titleFr: "Photographie Discrète & Pas de Dos Tourné aux Autels",
        titleVi: "Chụp ảnh có ý thức & Không quay lưng chụp selfie với ban thờ / tượng Phật",
        descriptionEn: "Always look for signs indicating whether photography is permitted. If allowed, photograph respectfully without flash, and avoid taking playful selfies with your back turned directly to sacred Buddha statues or altars.",
        descriptionFr: "Vérifiez si les photos sont autorisées. Évitez le flash et ne tournez pas le dos aux statues sacrées pour faire des selfies décontractés.",
        descriptionVi: "Quan sát biển báo cho phép chụp ảnh. Tắt đèn flash, không cười đùa tạo dáng phản cảm và tránh quay lưng chụp ảnh selfie cợt nhả ngay trước tượng Phật hay ban thờ tôn nghiêm.",
        importance: "Essential"
      },
      {
        title: "Speak in Soft Whispers & Silence Mobile Phones",
        titleFr: "Parler à Voix Basse & Couper les Téléphones",
        titleVi: "Đi nhẹ, nói khẽ và chuyển điện thoại sang chế độ rung",
        descriptionEn: "Maintain a calm, reverent atmosphere. Keep conversations in hushed tones so you do not disturb monks, priests, or local people in deep prayer.",
        descriptionFr: "Préservez le recueillement des lieux en chuchotant et en coupant la sonnerie de votre téléphone portable.",
        descriptionVi: "Giữ không gian tĩnh lặng, bước đi êm ái, nói chuyện thì thầm và tắt chuông điện thoại để không làm phiền những người đang tĩnh tâm cầu nguyện.",
        importance: "Highly Recommended"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-1-1",
        phraseEn: "Excuse me, is photography permitted in this chamber?",
        phraseFr: "Pardonnez-moi, les photographies sont-elles autorisées dans cette salle ?",
        phraseVi: "Xin lỗi, cho tôi hỏi căn phòng này có được phép chụp ảnh không ạ?",
        ipaEn: "/ɪkˈskjuːz miː ɪz fəˈtɒɡrəfi pərˈmɪtɪd ɪn ðɪs ˈtʃeɪmbər/",
        ipaFr: "/paʁ.dɔ.ne mwa le fɔ.tɔ.ɡʁa.fi sɔ̃ t‿ɛl o.tɔ.ʁi.ze dɑ̃ sɛt sal/",
        contextUsage: "Hỏi thăm người quản lý đền chùa trước khi chụp hình.",
        beginnerTip: "Hỏi nhẹ nhàng, tay đưa máy ảnh lên ngụ ý hỏi để được hướng dẫn vị trí được chụp."
      },
      {
        id: "tp-1-2",
        phraseEn: "Where may I place my shoes, please?",
        phraseFr: "Où puis-je déposer mes chaussures, s'il vous plaît ?",
        phraseVi: "Làm ơn cho tôi hỏi chỗ để giày dép ở đâu ạ?",
        ipaEn: "/wɛər meɪ aɪ pleɪs maɪ ʃuːz pliːz/",
        ipaFr: "/u pɥi.ʒə de.po.ze me ʃo.syʁ s‿il vu plɛ/",
        contextUsage: "Tìm vị trí để giày dép ngăn nắp trước khi vào đền thờ.",
        beginnerTip: "Xếp giày mũi quay ra ngoài hoặc theo hướng dẫn của người trông coi."
      }
    ]
  },

  {
    id: "traveler-02-dining-etiquette",
    category: "dining_etiquette",
    titleEn: "Local Dining Decorum & Chopsticks Etiquette",
    titleFr: "Art de la Table Local & Étiquette des Baguettes",
    titleVi: "Văn Hóa Bàn Ăn Bản Địa: Nghi Thức Dùng Đũa & Cách Ứng Xử Văn Minh",
    subtitleEn: "Chopstick taboos in Vietnam & Asia, French dining elegance, and respectful tipping",
    subtitleFr: "Tabous liés aux baguettes, élégance à la française et pourboires",
    subtitleVi: "Những điều kiêng kỵ khi dùng đũa Á Đông, sự tao nhã bàn tiệc Pháp và nét văn hóa tiền tip",
    iconName: "UtensilsCrossed",
    culturalBackground: {
      en: "Sharing a meal is the warmest cultural gateway in Vietnam and worldwide. Dining customs reflect family values, generational hierarchy, and mutual hospitality.",
      fr: "Partager un repas est le plus beau pont culturel au Vietnam comme en France. Les coutumes de table incarnent le respect, l'harmonie familiale et la générosité.",
      vi: "Bữa ăn là cầu nối văn hóa ấm áp nhất trong đời sống người Việt và thế giới. Nghi thức bàn ăn thể hiện sự hiếu kính thế hệ, tôn trọng chủ nhà và sự tinh tế của người thưởng thức."
    },
    rulesOfRespect: [
      {
        title: "Never Stick Chopsticks Vertically into a Rice Bowl",
        titleFr: "Ne Jamais Planter les Baguettes Verticalement dans le Riz",
        titleVi: "Tuyệt đối không cắm đũa thẳng đứng vào bát cơm",
        descriptionEn: "Sticking chopsticks upright in a bowl of rice strongly resembles the incense sticks placed in front of memorial altars for deceased ancestors. It is a grave cultural taboo. Always lay chopsticks horizontally across the bowl or rest them on the chopstick holder.",
        descriptionFr: "Planter ses baguettes droites dans le riz ressemble aux bâtonnets d'encens funéraires. C'est un tabou majeur. Posez toujours vos baguettes à plat sur le bord du bol.",
        descriptionVi: "Hành động cắm đũa thẳng đứng giữa bát cơm trông giống như thắp hương cúng cơm người đã khuất. Đây là điều kiêng kỵ lớn nhất trong văn hóa Á Đông. Luôn gác đũa nằm ngang trên miệng bát hoặc đặt lên đồ gác đũa.",
        importance: "Golden Rule"
      },
      {
        title: "Do Not Drum Bowls with Chopsticks",
        titleFr: "Ne Pas Tapoter sur les Bols avec les Baguettes",
        titleVi: "Không gõ đũa vào bát đĩa tạo ra tiếng động",
        descriptionEn: "Tapping bowls with chopsticks is traditionally associated with begging or summoning wandering spirits. Keep your movements quiet and polite.",
        descriptionFr: "Faire tinter son bol avec les baguettes est traditionnellement associé à la mendicité. Gardez une gestuelle paisible.",
        descriptionVi: "Tiếng gõ bát lách cách trong quan niệm dân gian gợi nhớ hình ảnh hành khất xin ăn. Hãy dùng đũa nhẹ nhàng, không tạo tiếng ồn trên bàn ăn.",
        importance: "Essential"
      },
      {
        title: "Invite Elders Before You Eat (Vietnamese Meal Invitation)",
        titleFr: "Inviter les Aînés Avant de Manger (La Formule Polie)",
        titleVi: "Lời mời trước bữa ăn (Mời người lớn tuổi trước khi nâng đũa)",
        descriptionEn: "In Vietnamese culture, junior members invite grandparents, parents, and older guests before taking the first bite (e.g., 'Mời cả nhà ăn cơm'). As a foreign traveler, simply smiling, slightly bowing your head, and saying 'Mời mọi người' will charm your local hosts deeply.",
        descriptionFr: "Au Vietnam, la tradition veut que l'on invite les plus âgés avant de manger. Dire 'Mời mọi người' (Bon appétit à tous) avec un sourire fera fondre vos hôtes.",
        descriptionVi: "Trong mâm cơm Việt Nam, con cháu luôn có lời mời người lớn trước khi ăn. Người nước ngoài khi được mời cơm chỉ cần cười tươi và nói 'Mời cả nhà' sẽ khiến gia đình bản địa vô cùng ấm lòng và cảm kích.",
        importance: "Highly Recommended"
      },
      {
        title: "French Dining Courtesy: Bread on the Table & Elbows Off",
        titleFr: "Élégance Française : Le Pain sur la Table & Pas de Coudes",
        titleVi: "Nghi thức ăn uống kiểu Pháp: Bánh mì xé tay & Không chống khuỷu tay lên bàn",
        descriptionEn: "In France, bread is torn by hand piece by piece, never bitten directly off the whole roll. Keep both hands visible on the table (wrists resting on the edge, not elbows), and wait for the host to say 'Excellente dégustation' before beginning.",
        descriptionFr: "En France, on rompt le pain à la main petit morceau par petit morceau. Gardez les poignets sur la table (pas les coudes) et attendez le signal de votre hôte.",
        descriptionVi: "Khi ăn tiệc kiểu Pháp, bánh mì được dùng tay xé từng miếng nhỏ vừa ăn chứ không cắn thẳng cả ổ. Đặt cổ tay lên mép bàn (không chống cùi chỏ lên bàn) và nhai không mở miệng.",
        importance: "Highly Recommended"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-2-1",
        phraseEn: "This meal is absolutely delicious! Thank you so much for your hospitality.",
        phraseFr: "Ce repas est absolument succulent ! Merci infiniment pour votre chaleureuse hospitalité.",
        phraseVi: "Bữa ăn này ngon tuyệt vời! Cảm ơn bạn rất nhiều vì sự hiếu khách chu đáo này.",
        ipaEn: "/ðɪs miːl ɪz ˈæbsəluːtli dɪˈlɪʃəs θæŋk juː soʊ mʌtʃ/",
        ipaFr: "/sə ʁə.pa ɛ t‿ab.sɔ.ly.mɑ̃ sy.ky.lɑ̃ mɛʁ.si ɛ̃.fi.ni.mɑ̃/",
        contextUsage: "Khen ngợi chủ quán hoặc gia đình chủ nhà sau bữa ăn.",
        beginnerTip: "Ăn hết phần ăn trong bát là cách thể hiện sự trân trọng món ăn và người nấu."
      },
      {
        id: "tp-2-2",
        phraseEn: "May we please have the bill? And please keep the change.",
        phraseFr: "Pourrions-nous avoir l'addition, s'il vous plaît ? Et gardez la monnaie.",
        phraseVi: "Làm ơn cho tôi xin hóa đơn thanh toán ạ? Và xin cứ giữ lại tiền thừa nhé.",
        ipaEn: "/meɪ wiː pliːz hæv ðə bɪl ænd pliːz kiːp ðə tʃeɪndʒ/",
        ipaFr: "/pu.ʁjɔ̃ nu a.vwaʁ l‿a.di.sjɔ̃ s‿il vu plɛ e ɡaʁ.de la mɔ.nɛ/",
        contextUsage: "Khi thanh toán tiền ăn và muốn để lại tiền tip lịch sự.",
        beginnerTip: "Đưa tiền bằng hai tay kèm nụ cười cảm ơn người phục vụ."
      }
    ]
  },

  {
    id: "traveler-03-social-taboos",
    category: "social_taboos",
    titleEn: "Social Etiquette, Elders Respect & Body Language Taboos",
    titleFr: "Étiquette Sociale, Respect des Aînés & Tabous Corporels",
    titleVi: "Giao Tiếp Xã Hội: Kính Trọng Người Lớn Tuổi & Kiêng Kỵ Ngôn Ngữ Cơ Thể",
    subtitleEn: "Head touching, feet pointing, bargaining with a smile, and photo consent",
    subtitleFr: "Respect des aînés, négociation souriante et tabous corporels",
    subtitleVi: "Tôn trọng người già, không xoa đầu, không hướng bàn chân vào người khác & trả giá văn minh",
    iconName: "ShieldAlert",
    culturalBackground: {
      en: "Every culture has unspoken physical codes. In Southeast Asia and Vietnam, the head is spiritually highest, while the feet are lowest. In France, verbal greetings precede any interaction. Understanding these nuances makes you an admired guest everywhere.",
      fr: "Chaque culture a sa géographie corporelle. En Asie du Sud-Est, la tête est sacrée et les pieds sont en bas de l'échelle symbolique. En France, un 'Bonjour' est la clé obligatoire de tout contact.",
      vi: "Mỗi nền văn hóa đều có những quy ước bất thành văn. Tại Việt Nam và Đông Nam Á, đầu là nơi tôn nghiêm nhất của cơ thể, còn bàn chân là nơi thấp nhất. Hiểu được điều này giúp bạn tránh những hiểu lầm đáng tiếc."
    },
    rulesOfRespect: [
      {
        title: "Never Touch Anyone's Head (Even Cute Children)",
        titleFr: "Ne Jamais Toucher la Tête de Quelqu'un (Même les Enfants)",
        titleVi: "Tuyệt đối không sờ hoặc xoa đầu người khác (kể cả trẻ em)",
        descriptionEn: "In Asian spiritual beliefs, the head is considered the sacred seat of the soul and spiritual energy. Touching an adult's or child's head is considered invasive and disrespectful, even if done with affectionate intentions.",
        descriptionFr: "En Asie, la tête est le siège sacré de l'esprit. Évitez de caresser la tête d'un enfant ou de toucher la tête d'un adulte, même par affection.",
        descriptionVi: "Trong quan niệm tâm linh Á Đông, đầu là nơi cao quý nhất ngự trị linh hồn. Việc xoa đầu hay chạm vào đầu người khác (kể cả vuốt tóc trẻ nhỏ) bị coi là xâm phạm và thất lễ.",
        importance: "Golden Rule"
      },
      {
        title: "Do Not Point the Soles of Your Feet at People or Altars",
        titleFr: "Ne Pas Pointer la Plante des Pieds vers les Gens ou les Autels",
        titleVi: "Không chĩa lòng bàn chân về phía người khác hoặc ban thờ",
        descriptionEn: "Feet are the lowest part of the body. When sitting on mats or low stools, tuck your legs beneath you or sit cross-legged so the soles of your feet do not point directly toward elders, monks, or shrines.",
        descriptionFr: "Les pieds étant considérés comme la partie la plus basse, repliez vos jambes ou asseyez-vous en tailleur pour ne pas diriger vos plantes de pieds vers autrui.",
        descriptionVi: "Bàn chân tiếp xúc với mặt đất bụi bặm nên được coi là phần thấp nhất. Khi ngồi trên chiếu hoặc ghế bệt, hãy xếp chân vòng tròn hoặc quỳ gối, tránh duỗi thẳng chân chĩa lòng bàn chân vào mặt người đối diện hay ban thờ.",
        importance: "Essential"
      },
      {
        title: "In France: Always Say 'Bonjour' Before Asking Anything",
        titleFr: "En France : Toujours Dire 'Bonjour' Avant Toute Question",
        titleVi: "Tại Pháp & Phương Tây: Luôn nói 'Bonjour' trước khi hỏi bất kỳ điều gì",
        descriptionEn: "Walking into a French bakery or asking a Parisian a question without first saying 'Bonjour, Madame/Monsieur' is perceived as shockingly rude. The greeting establishes human equality and mutual respect.",
        descriptionFr: "En France, entrer dans un commerce ou interpeller un passant sans dire d'abord 'Bonjour' est perçu comme un manque total de politesse.",
        descriptionVi: "Tại Pháp, nếu bạn bước vào cửa hàng hoặc hỏi đường mà không mở đầu bằng chữ 'Bonjour' (Xin chào) thì người bản xứ sẽ cảm thấy bị thiếu tôn trọng. Chữ 'Bonjour' là chìa khóa vàng mở mọi cánh cửa.",
        importance: "Golden Rule"
      },
      {
        title: "Bargain with a Warm Smile, Not Aggression (Respect the First Morning Sale)",
        titleFr: "Négocier avec le Sourire (Respecter la Première Vente du Matin)",
        titleVi: "Trả giá với nụ cười thân thiện & Tôn trọng 'vía mở hàng' buổi sáng",
        descriptionEn: "In Vietnamese traditional markets, shopping is a lively social exchange. Bargaining should always be done with good humor and smiles. In the early morning, merchants highly value their 'first sale of the day' (mở hàng) for good luck—avoid harsh haggling or walking away after examining items at dawn.",
        descriptionFr: "Au marché, négociez toujours dans la bonne humeur et le sourire. Évitez de marchander durement tôt le matin, car la première vente porte bonheur au marchand.",
        descriptionVi: "Mua sắm ở chợ truyền thống là nét văn hóa thú vị. Hãy trả giá vui vẻ với nụ cười. Buổi sáng sớm người bán rất kiêng kỵ việc khách xem đồ chê bai rồi bỏ đi vì sợ 'dông cả ngày' (vía mở hàng). Nếu đi sớm, hãy mua bán cởi mở, vui vẻ.",
        importance: "Highly Recommended"
      },
      {
        title: "Always Ask Permission Before Photographing Local People",
        titleFr: "Toujours Demander la Permission Avant de Prendre un Portrait",
        titleVi: "Luôn xin phép trước khi chụp ảnh chân dung người dân bản địa",
        descriptionEn: "A simple nod, showing your camera with an open gesture, and asking politely: 'May I take a photo?' respects human dignity. If someone waves their hand to decline, smile warmly, put the camera down, and say thank you.",
        descriptionFr: "Montrez votre appareil avec un sourire interrogateur avant de photographier quelqu'un. Respectez immédiatement un refus.",
        descriptionVi: "Một cái gật đầu mỉm cười và cử chỉ giơ máy ảnh hỏi 'Cháu chụp bức ảnh được không ạ?' thể hiện sự văn minh. Nếu họ xua tay ngại ngùng, hãy mỉm cười cất máy và cảm ơn.",
        importance: "Essential"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-3-1",
        phraseEn: "Hello! May I please take a picture of you / your beautiful handicrafts?",
        phraseFr: "Bonjour ! Puis-je prendre une photo de vous / de votre superbe artisanat ?",
        phraseVi: "Dạ xin chào bác! Cháu có thể xin phép chụp một bức ảnh kỷ niệm cùng bác / gian hàng được không ạ?",
        ipaEn: "/hɛˈloʊ meɪ aɪ pliːz teɪk ə ˈpɪktʃər ɒv juː/",
        ipaFr: "/bɔ̃.ʒuʁ pɥi.ʒə pʁɑ̃dʁ yn fɔ.to də vu/",
        contextUsage: "Khi đi dạo chợ đêm hoặc làng nghề truyền thống.",
        beginnerTip: "Sau khi chụp xong, đưa màn hình máy ảnh cho họ xem lại bức ảnh, họ sẽ rất thích thú."
      },
      {
        id: "tp-3-2",
        phraseEn: "Could you please give me a friendly discount? Thank you so much!",
        phraseFr: "Pourriez-vous me faire un petit prix d'ami ? Merci beaucoup !",
        phraseVi: "Bác ơi bớt cho cháu một chút lấy may được không ạ? Cháu cảm ơn bác nhiều nha!",
        ipaEn: "/kʊd juː pliːz ɡɪv miː ə ˈfrɛndli ˈdɪskaʊnt/",
        ipaFr: "/pu.ʁje vu mə fɛʁ œ̃ pə.ti pʁi d‿a.mi/",
        contextUsage: "Khi mua đồ lưu niệm tại chợ với thái độ vui tươi, thân thiện.",
        beginnerTip: "Giữ nét mặt tươi tắn, không bao giờ thể hiện sự bực dọc hay khó chịu."
      }
    ]
  },

  {
    id: "traveler-04-eco-responsible",
    category: "eco_responsible",
    titleEn: "Eco-Responsible Tourism: Protecting Coral Reefs, Nature & Wildlife",
    titleFr: "Tourisme Éco-Responsable : Protection des Récifs, Nature & Faune",
    titleVi: "Du Lịch Có Trách Nhiệm: Bảo Vệ Rạn San Hô, Môi Trường & Động Vật Hoang Dã",
    subtitleEn: "Reef-safe habits, zero plastic impact, and ethical animal encounters",
    subtitleFr: "Habitudes respectueuses des coraux, zéro déchet plastique et faune éthique",
    subtitleVi: "Không giẫm lên san hô, hạn chế rác thải nhựa một lần và nói không với xiếc thú ngược đãi",
    iconName: "Compass",
    culturalBackground: {
      en: "From the UNESCO Biosphere Reserves of Vietnam (Cat Ba, Cu Lao Cham, Phu Quoc) to the pristine coastlines of the French Riviera and Brittany, fragile ecosystems require mindful travelers. True cultural respect includes loving and preserving the natural habitat that sustains the local people.",
      fr: "Des réserves de biosphère de l'UNESCO au Vietnam jusqu'aux côtes préservées de Bretagne et de Provence, les écosystèmes exigent la bienveillance des voyageurs. Respecter une culture, c'est aussi préserver la nature qui la nourrit.",
      vi: "Từ các khu dự trữ sinh quyển thế giới tại Việt Nam (Cát Bà, Cù Lao Chàm, Phú Quốc) đến những bờ biển thơ mộng của nước Pháp, hệ sinh thái tự nhiên vô cùng mong manh. Du lịch văn minh đích thực là bảo vệ môi trường sống nuôi dưỡng cộng đồng bản địa."
    },
    rulesOfRespect: [
      {
        title: "Never Stand On or Touch Living Coral Reefs",
        titleFr: "Ne Jamais Poser les Pieds sur les Coraux Vivants",
        titleVi: "Tuyệt đối không đứng lên hoặc bẻ gãy các nhánh san hô sống",
        descriptionEn: "Coral reefs take hundreds of years to grow but can be destroyed in seconds by fin kicks or standing on them. Use flotation vests when snorkeling and wear mineral, oxybenzone-free reef-safe sunscreen.",
        descriptionFr: "Les coraux mettent des siècles à grandir. Ne marchez jamais dessus en palmes et utilisez des crèmes solaires minérales sans danger pour l'océan.",
        descriptionVi: "Một nhánh san hô mất hàng chục năm để phát triển nhưng có thể bị gãy nát chỉ sau một cái giẫm chân. Khi lặn ngắm san hô, hãy mặc áo phao nổi, không chạm tay vào sinh vật biển và dùng kem chống nắng an toàn cho san hô.",
        importance: "Golden Rule"
      },
      {
        title: "Refuse Single-Use Plastic & Pack Out All Litter",
        titleFr: "Refuser le Plastique à Usage Unique & Emporter ses Déchets",
        titleVi: "Nói không với túi nilon một lần & Tự thu gom rác thải của mình",
        descriptionEn: "Carry a reusable water flask and cloth tote bag. In national parks, islands, and mountain trails, always pack out everything you bring in. Leave nothing behind but footprints.",
        descriptionFr: "Munissez-vous d'une gourde réutilisable et d'un sac en toile. Sur les sentiers côtiers ou en montagne, ne laissez que des empreintes de pas.",
        descriptionVi: "Luôn mang theo bình nước cá nhân và túi vải tái sử dụng. Khi đi trekking rừng núi hoặc tham quan bãi biển, hãy mang toàn bộ rác thải về thùng rác tại đất liền. Giữ nguyên vẹn vẻ đẹp hoang sơ cho người đến sau.",
        importance: "Essential"
      },
      {
        title: "Ethical Wildlife Encounters: No Feeding & No Stressed Animal Rides",
        titleFr: "Faune Éthique : Pas de Nourrissage ni de Spectacles Cruels",
        titleVi: "Ứng xử nhân đạo với động vật: Không cho ăn tùy tiện & Tránh dịch vụ cưỡi thú bóc lột",
        descriptionEn: "Feeding wild monkeys or birds disrupts their natural foraging instincts and can spread diseases. Boycott attractions that chain, drug, or force wild animals to perform for selfies or rides.",
        descriptionFr: "Nourrir les animaux sauvages perturbe leur instinct naturel. Boycottez les attractions exploitant les animaux pour des photos.",
        descriptionVi: "Cho khỉ hoang dã hoặc chim thú ăn thức ăn của người làm rối loạn bản năng tự nhiên và gây bệnh. Tránh xa các điểm tham quan bóc lột động vật hoang dã như xích cổ voi cưỡi hay ép thú làm xiếc chụp ảnh.",
        importance: "Highly Recommended"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-4-1",
        phraseEn: "No plastic bag for me, please. I brought my own reusable bag. Thank you!",
        phraseFr: "Pas de sac plastique pour moi, s'il vous plaît. J'ai apporté mon propre sac. Merci !",
        phraseVi: "Dạ không cần túi nilon đâu ạ, tôi có đem theo túi vải cá nhân rồi. Cảm ơn bạn nhiều nhé!",
        ipaEn: "/noʊ ˈplæstɪk bæɡ fɔːr miː pliːz aɪ brɔːt maɪ oʊn riːˈjuːzəbl bæɡ/",
        ipaFr: "/pa də sak plas.tik puʁ mwa s‿il vu plɛ ʒ‿e a.pɔʁ.te mɔ̃ pʁɔpʁ sak mɛʁ.si/",
        contextUsage: "Khi thanh toán tại quầy tạp hóa, siêu thị mini hoặc chợ hoa quả.",
        beginnerTip: "Giơ chiếc túi vải của bạn lên cùng nụ cười thân thiện trước khi nhân viên kịp xé túi nilon."
      },
      {
        id: "tp-4-2",
        phraseEn: "Is this marine excursion certified as reef-safe and environmentally friendly?",
        phraseFr: "Cette excursion maritime est-elle certifiée éco-responsable pour les récifs ?",
        phraseVi: "Chuyến tham quan biển này có cam kết bảo vệ rạn san hô và môi trường tự nhiên không ạ?",
        ipaEn: "/ɪz ðɪs məˈriːn ɪkˈskɜːrʒn ˈsɜːrtɪfaɪd æz riːf seɪf ænd ɪnˌvaɪrənˈmɛntli ˈfrɛndli/",
        ipaFr: "/sɛt ɛks.kyʁ.sjɔ̃ ma.ʁi.tim ɛ.t‿ɛl sɛʁ.ti.fje e.ko.ʁɛs.pɔ̃.sabl/",
        contextUsage: "Hỏi công ty du lịch hoặc người lái cano trước khi đăng ký tour lặn biển.",
        beginnerTip: "Lựa chọn các đơn vị có cam kết không neo đậu tàu trực tiếp lên rạn san hô sống."
      }
    ]
  },

  {
    id: "traveler-05-cultural-souvenirs",
    category: "cultural_souvenirs",
    titleEn: "Cultural Souvenirs, Handicrafts & Sacred Artifacts Ethics",
    titleFr: "Artisanat d'Art, Souvenirs & Éthique du Patrimoine Historique",
    titleVi: "Mua Sắm Quà Lưu Niệm Bản Địa: Tôn Trọng Di Sản & Nghệ Nhân Thủ Công",
    subtitleEn: "Supporting authentic weavers and potters; never buying stolen sacred antiquities",
    subtitleFr: "Soutenir les artisans locaux authentiques ; refuser le pillage d'antiquités",
    subtitleVi: "Ủng hộ sản phẩm thủ công chính gốc, tôn trọng giọt mồ hôi nghệ nhân và kiên quyết nói không với cổ vật trái phép",
    iconName: "Landmark",
    culturalBackground: {
      en: "Centuries of pottery, lacquerware, silk weaving, and wood carving form the cultural soul of nations. Buying directly from authentic craft cooperatives directly uplifts rural families. Meanwhile, international laws and UNESCO treaties strictly ban trafficking historical temple artifacts and endangered biodiversity.",
      fr: "Les céramiques, la laque, la soie et la marqueterie incarnent l'âme vivante des peuples. Acheter chez les artisans perpétue ces trésors. En revanche, le trafic d'antiquités sacrées et d'espèces menacées est sévèrement puni par la loi.",
      vi: "Những làng gốm Bát Tràng, lụa Vạn Phúc, tranh sơn mài hay nghề đúc đồng là tinh hoa văn hóa nghìn đời. Mua đồ thủ công trực tiếp từ nghệ nhân giúp nuôi sống gia đình họ và bảo tồn nghề cổ truyền. Đồng thời, luật pháp quốc tế nghiêm cấm việc buôn bán cổ vật đền chùa và các sản phẩm từ động vật quý hiếm."
    },
    rulesOfRespect: [
      {
        title: "Support Authentic Local Artisans Directly",
        titleFr: "Soutenir Directement les Artisans Locaux Authentiques",
        titleVi: "Ưu tiên mua sắm trực tiếp từ làng nghề thủ công và nghệ nhân bản địa",
        descriptionEn: "Seek out certified village cooperatives, fair-trade workshops, and artist studios. The money you spend directly funds the education of artisan children and preserves heritage techniques.",
        descriptionFr: "Privilégiez les coopératives artisanales et le commerce équitable pour rémunérer dignement les créateurs locaux.",
        descriptionVi: "Hãy tìm đến các hợp tác xã làng nghề thủ công truyền thống, các xưởng gốm hoặc dệt vải của người dân địa phương. Chi tiêu của bạn là nguồn động viên quý giá giúp thế hệ trẻ tiếp tục nối nghề cha ông.",
        importance: "Golden Rule"
      },
      {
        title: "Never Buy Buddha Statues / Sacred Antiquities from Dubious Sources",
        titleFr: "Ne Jamais Acheter d'Antiquités Sacrées sans Certificat Légal",
        titleVi: "Tuyệt đối không mua tượng Phật cổ, gạch đền tháp hoặc di vật không rõ nguồn gốc",
        descriptionEn: "Many ancient statues sold as 'antiques' were looted from sacred shrines or historical ruins. Exporting real antiquities is illegal and incurs severe customs penalties. Respect local religious heritage by leaving sacred objects where they belong.",
        descriptionFr: "Les statues anciennes proviennent souvent de pillages de temples. L'exportation de biens culturels est illégale et lourdement sanctionnée.",
        descriptionVi: "Nhiều bức tượng cổ bày bán ngoài chợ đen là đồ bị trộm cắp từ đền chùa miếu mạo hoặc di tích khảo cổ. Việc vận chuyển cổ vật qua biên giới là bất hợp pháp và phải chịu phạt rất nặng. Hãy để di sản linh thiêng được ngự trị đúng nơi của nó.",
        importance: "Golden Rule"
      },
      {
        title: "Handle Delicate Art Pieces with Utmost Care and Permission",
        titleFr: "Manipuler les Objets Délicats avec Précaution et Accord",
        titleVi: "Xin phép trước khi cầm vào các tác phẩm sơn mài, gốm sứ mỏng manh",
        descriptionEn: "Handcrafted lacquerware takes dozens of coats and months of drying to complete. Always ask politely before touching delicate masterworks, and keep jewelry or bags from scratching surfaces.",
        descriptionFr: "Les laques et soies précieuses demandent des mois de travail. Demandez toujours la permission avant de les toucher.",
        descriptionVi: "Một sản phẩm sơn mài hay gốm sứ tinh xảo đòi hỏi nghệ nhân hàng tháng trời tỉ mỉ. Hãy hỏi người bán một câu lịch sự trước khi nhấc đồ lên xem và cầm bằng cả hai tay để tránh làm rơi vỡ.",
        importance: "Highly Recommended"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-5-1",
        phraseEn: "Could you please tell me the story behind this traditional handcrafted pattern?",
        phraseFr: "Pourriez-vous me raconter l'histoire de ce motif artisanal traditionnel ?",
        phraseVi: "Dạ bác có thể kể cho cháu nghe về ý nghĩa của hoa văn truyền thống này được không ạ?",
        ipaEn: "/kʊd juː pliːz tɛl miː ðə ˈstɔːri bɪˈhaɪnd ðɪs trəˈdɪʃənl ˈhændkræftɪd ˈpætərn/",
        ipaFr: "/pu.ʁje vu mə ʁa.kɔ̃.te l‿is.twaʁ də sə mɔ.tif aʁ.ti.za.nal tʁa.di.sjɔ.nɛl/",
        contextUsage: "Khi ghé thăm xưởng gốm, xưởng dệt thổ cẩm hoặc tranh thêu.",
        beginnerTip: "Lắng nghe say mê và đặt câu hỏi trân trọng sẽ khiến nghệ nhân vô cùng hạnh phúc."
      },
      {
        id: "tp-5-2",
        phraseEn: "I deeply admire the exquisite craftsmanship in your work. Thank you so much!",
        phraseFr: "J'admire profondément la finesse de votre savoir-faire artisanal. Merci infiniment !",
        phraseVi: "Cháu vô cùng ngưỡng mộ sự tinh xảo và khéo léo của bác. Cháu cảm ơn bác rất nhiều ạ!",
        ipaEn: "/aɪ ˈdiːpli ədˈmaɪər ðə ˈɛkskwɪzɪt ˈkræftsmənʃɪp ɪn jɔːr wɜːrk θæŋk juː/",
        ipaFr: "/ʒ‿ad.miʁ pʁɔ.fɔ̃.de.mɑ̃ la fin.ɛs də vɔtʁ sa.vwaʁ fɛʁ mɛʁ.si ɛ̃.fi.ni.mɑ̃/",
        contextUsage: "Lời khen ngợi chân thành gửi tới nghệ nhân sau khi mua hoặc chiêm ngưỡng tác phẩm.",
        beginnerTip: "Nụ cười rạng rỡ và cái cúi đầu nhẹ là cách tri ân đẹp nhất gửi tới người sáng tạo."
      }
    ]
  },

  {
    id: "traveler-06-polite-phrases",
    category: "polite_phrases",
    titleEn: "Essential Respect Phrases: The Universal Keys to Local Hearts",
    titleFr: "Formules de Politesse Essentielles : Les Clés Magiques du Cœur des Habitants",
    titleVi: "Cụm Từ Lịch Thiệp Cốt Lõi: Chìa Khóa Vàng Mở Lòng Người Bản Xứ",
    subtitleEn: "Simple words in local language that transform you from a tourist into an honored guest",
    subtitleFr: "Des mots simples dans la langue locale qui transforment le touriste en invité d'honneur",
    subtitleVi: "Những câu chào hỏi, lời cảm ơn và xin lỗi ấm áp giúp xóa nhòa mọi khoảng cách ngôn ngữ",
    iconName: "HeartHandshake",
    culturalBackground: {
      en: "Whenever a foreign traveler makes the humble effort to speak even three words of the local language—such as 'Xin chào' (Hello) or 'Cảm ơn' (Thank you) in Vietnam, or 'Bonjour' and 'S'il vous plaît' in France—locals are instantly delighted. It signals humility, respect, and a desire to connect heart-to-heart.",
      fr: "Quand un voyageur fait l'effort sincère de prononcer trois mots dans la langue locale, le cœur des habitants s'ouvre aussitôt. Cela prouve l'humilité et le désir d'échange authentique.",
      vi: "Bất cứ khi nào một du khách nước ngoài cất lời chào bằng tiếng bản địa với vài từ đơn giản như 'Xin chào', 'Cảm ơn', người dân địa phương đều cảm thấy vô cùng xúc động và quý mến. Đó là minh chứng rõ ràng nhất cho tinh thần tôn trọng văn hóa."
    },
    rulesOfRespect: [
      {
        title: "Learn at Least Five Words in the Host Country's Language",
        titleFr: "Apprendre au Moins 5 Mots de la Langue du Pays Hôte",
        titleVi: "Học thuộc ít nhất 5 từ giao tiếp cơ bản của quốc gia bạn ghé thăm",
        descriptionEn: "Always memorize: Hello, Thank you, Please, Excuse me, and Delicious. Using them at markets, cafes, and hotels creates instant warmth and mutual goodwill.",
        descriptionFr: "Mémorisez toujours : Bonjour, Merci, S'il vous plaît, Pardon et Délicieux. Cela illumine la journée de vos interlocuteurs.",
        descriptionVi: "Hãy học thuộc: Xin chào, Cảm ơn, Làm ơn, Xin lỗi và Ngon quá. Sử dụng chúng khi mua đồ, vào quán ăn hay gặp nhân viên khách sạn sẽ khiến mọi người mỉm cười chào đón bạn.",
        importance: "Golden Rule"
      },
      {
        title: "The Gentle Smile & Nod Protocol",
        titleFr: "Le Protocole du Sourire et du Léger Hochement de Tête",
        titleVi: "Nụ cười ấm áp và cái gật đầu chào khi chạm ánh mắt",
        descriptionEn: "In Vietnam and Asia, a gentle nod with a warm smile is an all-purpose gesture of goodwill. It defuses tension, signals gratitude, and expresses respect to elders without saying a single word.",
        descriptionFr: "En Asie, un sourire bienveillant accompagné d'une légère inclinaison de tête est le passeport universel de la gentillesse.",
        descriptionVi: "Khi đi trên đường làng hoặc bước vào một không gian mới, chạm ánh mắt người lớn tuổi và mỉm cười gật đầu nhẹ là biểu hiện của người có văn hóa và phẩm hạnh tốt.",
        importance: "Essential"
      },
      {
        title: "Mind the Tone: Speak Softly in Public and Sacred Places",
        titleFr: "Veiller au Ton : Parler Paisiblement sans Éclat de Voix",
        titleVi: "Giữ âm lượng vừa phải, không nói to oang oang nơi công cộng",
        descriptionEn: "Loud shouting, public tantrums, or aggressive arguing cause serious loss of face in Vietnamese and Asian social contexts. Keep your voice gentle and calm; tranquility commands respect.",
        descriptionFr: "Les éclats de voix en public sont très mal perçus en Asie. Une voix posée et calme suscite le respect et résout tous les problèmes.",
        descriptionVi: "Nói lớn tiếng, la lối giận dữ nơi đông người bị xem là hành vi kém văn minh và làm mất mặt người khác. Giữ giọng nói điềm tĩnh, nhẹ nhàng giúp mọi khúc mắc được giải quyết êm đẹp.",
        importance: "Essential"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-6-1",
        phraseEn: "Thank you so much from the bottom of my heart for your wonderful hospitality!",
        phraseFr: "Merci du fond du cœur pour votre admirable et chaleureuse hospitalité !",
        phraseVi: "Tôi xin chân thành cảm ơn lòng tốt và sự hiếu khách vô cùng chu đáo của quý vị!",
        ipaEn: "/θæŋk juː soʊ mʌtʃ frəm ðə ˈbɒtəm ɒv maɪ hɑːrt fɔːr jɔːr ˈwʌndərfʊl ˌhɒspɪˈtæləti/",
        ipaFr: "/mɛʁ.si dy fɔ̃ dy kœʁ puʁ vɔtʁ ad.mi.ʁabl e ʃa.lœ.ʁøz ɔs.pi.ta.li.te/",
        contextUsage: "Khi rời khỏi khách sạn, nhà dân homestay hoặc kết thúc chuyến đi.",
        beginnerTip: "Nói với ánh mắt chân thành và đặt nhẹ bàn tay lên ngực trái để thể hiện cảm xúc từ trái tim."
      },
      {
        id: "tp-6-2",
        phraseEn: "Pardon me, could you kindly point me toward the nearest historic quarter?",
        phraseFr: "Pardonnez-moi, auriez-vous l'amabilité de m'indiquer le quartier historique le plus proche ?",
        phraseVi: "Xin lỗi, anh/chị có thể vui lòng chỉ giúp tôi lối đi về khu phố cổ gần nhất được không ạ?",
        ipaEn: "/ˈpɑːrdn miː kʊd juː ˈkaɪndli pɔɪnt miː təˈwɔːrd ðə ˈnɪərɪst hɪˈstɒrɪk ˈkwɔːrtər/",
        ipaFr: "/paʁ.dɔ.ne mwa o.ʁje vu l‿a.ma.bi.li.te də m‿ɛ̃.di.ke lə kaʁ.tje is.tɔ.ʁik/",
        contextUsage: "Hỏi đường người dân địa phương trên phố một cách tao nhã và lịch sự.",
        beginnerTip: "Luôn mở đầu bằng lời xin lỗi làm phiền và kết thúc bằng câu cảm ơn rạng rỡ."
      }
    ]
  },
  {
    id: "traveler-07-cafe-street-gastronomy",
    category: "dining_etiquette",
    titleEn: "Café Culture & Local Gastronomy: Savoring Phin Coffee, Tea & Artisanal Kitchens",
    titleFr: "Culture du Café & Gastronomie Locale : L'Art du Temps Lent et des Saveurs",
    titleVi: "Văn Hóa Thưởng Thức Cà Phê Phin & Ẩm Thực Bản Địa: Nghệ Thuật Chậm Rãi & Trân Trọng",
    subtitleEn: "Understanding unhurried phin brewing, complimentary iced tea rituals, and local culinary pride",
    subtitleFr: "Comprendre la lenteur du filtre phin, le thé glacé d'accueil et la fierté culinaire locale",
    subtitleVi: "Thấu hiểu nhịp sống thong thả bên phin cà phê nhỏ giọt, chén trà đá hiếu khách và tâm huyết người đầu bếp",
    iconName: "UtensilsCrossed",
    culturalBackground: {
      en: "In Vietnam and France alike, cafés are social living rooms rather than hurried caffeine pit-stops. Waiting five quiet minutes for a traditional aluminum or bronze Phin filter to drip drop-by-drop is a cherished daily meditation, paired with a complimentary cup of fragrant jasmine or pandan iced tea (trà đá).",
      fr: "Au Vietnam comme en France, le café est un salon de vie et de conversation plutôt qu'un simple comptoir pressé. Attendre cinq minutes que le filtre Phin s'écoule goutte à goutte est une méditation quotidienne accompagnée d'un verre de thé glacé offert.",
      vi: "Tại Việt Nam cũng như Pháp, quán cà phê là không gian giao hòa tâm hồn chứ không chỉ là nơi nạp caffeine vội vã. Năm phút tĩnh lặng ngắm từng giọt cà phê phin tí tách rơi cùng ly trà đá hoa lài thơm mát là nét văn hóa thư thái đầy chất thơ."
    },
    rulesOfRespect: [
      {
        title: "Respect the Slow Drip of the Phin Filter—Never Shake or Press Hard",
        titleFr: "Respecter le Goutte-à-Goutte du Filtre Phin Sans le Presser",
        titleVi: "Tôn trọng nhịp nhỏ giọt tự nhiên của phin cà phê—không ấn mạnh hay lắc phin",
        descriptionEn: "Allow gravity to extract the rich coffee essence over 4–5 minutes. Pressing the metal tamper down forcefully causes bitter grounds to escape into your cup and rushes a ritual meant for calm conversation.",
        descriptionFr: "Laissez le café s'extraire lentement par gravité. Presser le filtre métallique trouble la boisson et brise ce moment de pause.",
        descriptionVi: "Hãy để từng giọt cà phê chiết xuất tự nhiên trong 4–5 phút. Việc dùng thìa đè nén mạnh lên nắp gài sẽ làm cặn bột lọt xuống ly và đánh mất hậu vị ngọt êm.",
        importance: "Golden Rule"
      },
      {
        title: "Taste the Broth or Coffee First Before Adding Heavy Condiments",
        titleFr: "Goûter le Bouillon ou le Café Avant d'Ajouter Sauces et Épices",
        titleVi: "Nếm thử hương vị nguyên bản của nước dùng Phở hoặc Cà phê trước khi nêm thêm gia vị",
        descriptionEn: "Vietnamese chefs simmer bone and herb broths for up to twelve hours, and baristas calibrate signature egg or salted creams carefully. Take one pure sip first to honor the chef's balance before adding lime, chili, or sugar.",
        descriptionFr: "Les chefs mijotent leurs bouillons pendant douze heures. Goûtez toujours une première cuillère nature par respect pour l'artisan avant d'assaisonner.",
        descriptionVi: "Người đầu bếp ninh nồi nước dùng suốt 10–12 tiếng và người pha chế căn chỉnh tỷ lệ kem trứng/muối rất tỉ mỉ. Hãy nếm ngụm đầu tiên nguyên bản để trân trọng tay nghề nghệ nhân trước khi thêm chanh ớt.",
        importance: "Highly Recommended"
      },
      {
        title: "Appreciate Complimentary Iced Tea (Trà Đá) as a Gesture of Warm Welcome",
        titleFr: "Accueillir le Thé Glacé Offert (Trà Đá) comme un Geste d'Hospitalité",
        titleVi: "Trân trọng ly trà nóng hoặc trà đá mời kèm như nét hiếu khách truyền thống",
        descriptionEn: "Nearly every Vietnamese café serves a complimentary glass of lightly brewed green or jasmine tea alongside coffee to cleanse the palate afterward.",
        descriptionFr: "Presque chaque café vietnamien offre un verre de thé léger au jasmin pour rafraîchir le palais après l'intensité du café.",
        descriptionVi: "Ly trà lài hoặc trà xanh thanh mát đi kèm tách cà phê đậm giúp tráng sạch vị giác và thể hiện tấm lòng thảo thơm hiếu khách của quán.",
        importance: "Essential"
      }
    ],
    travelerPhrases: [
      {
        id: "tp-7-1",
        phraseEn: "This phin coffee and broth are extraordinarily fragrant—my compliments to the chef and barista!",
        phraseFr: "Ce café filtre et cette cuisine sont divinement parfumés—toutes mes félicitations au chef et au barista !",
        phraseVi: "Tách cà phê và món ăn thơm ngon tuyệt vời quá—xin gửi lời khen ngợi chân thành tới đầu bếp và người pha chế!",
        ipaEn: "/ðɪs ˈkɒf.i ænd brɒθ ɑːr ɪkˈstrɔː.dɪn.ər.əl.i ˈfreɪ.ɡrənt—maɪ ˈkɒm.plɪ.mənts/",
        ipaFr: "/sə ka.fe e sɛt kɥi.zin sɔ̃ di.vin.mɑ̃ paʁ.fy.me—tut me fe.li.si.ta.sjɔ̃/",
        contextUsage: "Khen ngợi chủ quán cà phê, barista hoặc đầu bếp địa phương sau bữa ăn.",
        beginnerTip: "Câu tiếng Việt ngắn gọn 'Ngon tuyệt vời ạ, cảm ơn anh/chị!' luôn mang lại nụ cười rạng rỡ từ người bản xứ."
      }
    ]
  }
];

// ==========================================
// 3. INTERACTIVE CULTURAL & BASIC QUIZ
// ==========================================

export const CULTURAL_AND_BASIC_QUIZ: CultureQuizQuestion[] = [
  {
    id: "cq-1",
    targetGroup: "worker",
    questionVi: "Khi một nhân viên mới đi làm tại quầy lễ tân hoặc nhà hàng và được khách hỏi một thông tin mà bạn chưa biết câu trả lời, phản ứng nào là chuẩn mực nhất?",
    questionEn: "When a newcomer is asked a question they do not know the answer to, what is the best professional response?",
    questionFr: "Quand un employé débutant ne connaît pas la réponse à la question d'un client, quelle est la meilleure attitude ?",
    options: [
      {
        textVi: "A. Lắc đầu và nói ngay: 'I don't know, em mới vào làm nên không biết.'",
        textEn: "A. Shake head and say: 'I don't know, I am new here.'",
        textFr: "A. Secouer la tête et dire : 'Je ne sais pas, je suis nouveau.'"
      },
      {
        textVi: "B. Mỉm cười, xin phép khách đợi 1 phút và nói: 'Dạ câu hỏi này rất hay, em xin phép kiểm tra ngay để gửi thông tin chính xác nhất đến quý khách ạ!'",
        textEn: "B. Smile, ask for a moment: 'That is a wonderful question! Allow me a moment to confirm the exact details for you.'",
        textFr: "B. Sourire et dire : 'C'est une excellente question ! Accordez-moi un instant pour en vérifier les détails pour vous.'"
      },
      {
        textVi: "C. Đoán mò đại một câu trả lời cho xong chuyện để khách không hỏi nữa.",
        textEn: "C. Guess an answer quickly so the guest stops asking.",
        textFr: "C. Deviner une réponse au hasard pour que le client parte."
      },
      {
        textVi: "D. Bảo khách tự lên Google tìm kiếm cho nhanh.",
        textEn: "D. Tell the guest to search on Google by themselves.",
        textFr: "D. Dire au client de chercher sur Google."
      }
    ],
    correctIndex: 1,
    explanationVi: "Lựa chọn B thể hiện sự cầu thị, bình tĩnh và tinh thần trách nhiệm cao. Trong ngành dịch vụ khách hàng, không bao giờ lắc đầu 'Tôi không biết' mà luôn biến thắc mắc thành cơ hội phục vụ tận tâm."
  },
  {
    id: "cq-2",
    targetGroup: "worker",
    questionVi: "Khi đưa hóa đơn, chìa khóa phòng hoặc tiền thừa cho khách, nhân viên nên thực hiện động tác nào để thể hiện sự tôn trọng?",
    questionEn: "When handing a bill, room key, or change to a guest, what gesture demonstrates proper respect?",
    questionFr: "En tendant une facture, une clé ou de la monnaie à un client, quel geste témoigne du respect ?",
    options: [
      {
        textVi: "A. Cầm một tay quăng lên mặt bàn trước mặt khách.",
        textEn: "A. Toss it on the counter with one hand.",
        textFr: "A. Jeter l'objet sur le comptoir d'une seule main."
      },
      {
        textVi: "B. Dùng cả hai tay trao gửi, ngón tay khép nhẹ, ánh mắt nhìn khách và thân người hơi cúi nhẹ.",
        textEn: "B. Present with both hands, fingers gently closed, eye contact and a slight respectful bow.",
        textFr: "B. Présenter des deux mains, doigts joints, avec contact visuel et légère inclinaison."
      },
      {
        textVi: "C. Kẹp vào nách để khách tự rút ra.",
        textEn: "C. Hold it under arm for guest to pull out.",
        textFr: "C. Coincer sous le bras pour que le client le prenne."
      },
      {
        textVi: "D. Đẩy trượt mạnh trên bàn về phía khách.",
        textEn: "D. Slide it forcefully across the desk.",
        textFr: "D. Faire glisser brutalement sur la table."
      }
    ],
    correctIndex: 1,
    explanationVi: "Quy tắc trao nhận bằng 2 tay là chuẩn mực vàng trong văn hóa Á Đông và ngành khách sạn 5 sao quốc tế, thể hiện sự trân trọng và khiêm nhường."
  },
  {
    id: "cq-3",
    targetGroup: "traveler",
    questionVi: "Trong văn hóa ẩm thực Việt Nam và các nước Á Đông, hành động nào sau đây với đôi đũa bị xem là ĐIỀU KIÊNG KỴ LỚN NHẤT?",
    questionEn: "In Vietnamese and Asian dining culture, which action with chopsticks is considered the GRAVEST TABOO?",
    questionFr: "Dans la culture culinaire asiatique, quel geste avec les baguettes est le TABOU LE PLUS GRAVE ?",
    options: [
      {
        textVi: "A. Gác đũa nằm ngang trên miệng bát sau khi ăn xong.",
        textEn: "A. Laying chopsticks horizontally across the bowl after eating.",
        textFr: "A. Poser les baguettes horizontalement sur le bol."
      },
      {
        textVi: "B. Đặt đũa ngay ngắn lên đồ gác đũa.",
        textEn: "B. Placing chopsticks neatly on a chopstick rest.",
        textFr: "B. Placer les baguettes sur le porte-baguettes."
      },
      {
        textVi: "C. Cắm đôi đũa thẳng đứng vào giữa bát cơm.",
        textEn: "C. Sticking chopsticks upright vertically into a bowl of rice.",
        textFr: "C. Planter les baguettes verticalement dans le bol de riz."
      },
      {
        textVi: "D. Dùng đũa gắp thức ăn cho người thân.",
        textEn: "D. Using chopsticks to pick food for family members.",
        textFr: "D. Utiliser les baguettes pour servir un proche."
      }
    ],
    correctIndex: 2,
    explanationVi: "Cắm đũa thẳng đứng vào bát cơm gợi nhớ đến hình ảnh thắp nhang cúng cơm cho người đã khuất trong đám tang, mang điềm xui xẻo và là điều kiêng kỵ tuyệt đối trên mâm cơm."
  },
  {
    id: "cq-4",
    targetGroup: "traveler",
    questionVi: "Khi du khách đến tham quan các ngôi đền, chùa cổ kính tại Việt Nam, quy tắc ứng xử nào sau đây là BẮT BUỘC để tỏ lòng tôn kính?",
    questionEn: "When visiting sacred pagodas and shrines in Vietnam, which rule of conduct is ESSENTIAL?",
    questionFr: "Lors de la visite de pagodes sacrées au Vietnam, quelle règle est INDISPENSABLE ?",
    options: [
      {
        textVi: "A. Mặc quần áo kín đáo qua đầu gối và vai, tháo giày dép trước khi vào chánh điện và bước qua bậu cửa (không giẫm lên bậu cửa).",
        textEn: "A. Dress modestly covering shoulders/knees, remove shoes before entering sanctum, and step over the threshold (never step on it).",
        textFr: "A. Porter une tenue décente (épaules/genoux couverts), retirer ses chaussures et enjamber le seuil sans marcher dessus."
      },
      {
        textVi: "B. Mặc áo sát nách, quần đùi ngắn và giẫm chân lên bậu cửa gỗ để chụp ảnh.",
        textEn: "B. Wear tank tops and step on the wooden threshold for photos.",
        textFr: "B. Porter un débardeur et monter sur le seuil en bois."
      },
      {
        textVi: "C. Mở loa ngoài điện thoại phát nhạc sôi động cho vui cửa vui nhà.",
        textEn: "C. Play loud music on phone speaker inside the shrine.",
        textFr: "C. Mettre de la musique forte sur son téléphone."
      },
      {
        textVi: "D. Quay lưng selfie cười cợt ngay sát trước mặt tượng Phật thiêng liêng.",
        textEn: "D. Turn back and take playful selfies right in front of the Buddha statue.",
        textFr: "D. Tourner le dos pour faire des selfies décontractés devant la statue."
      }
    ],
    correctIndex: 0,
    explanationVi: "Lựa chọn A là quy chuẩn vàng: Trang phục kín đáo, tháo giày dép, bước qua bậu cửa và giữ thái độ thanh tịnh, trang nghiêm nơi thờ tự."
  },
  {
    id: "cq-5",
    targetGroup: "traveler",
    questionVi: "Tại Pháp và các nước châu Âu, trước khi bước vào một cửa hàng nhỏ hoặc hỏi đường người đi đường, câu nói đầu tiên mang tính bắt buộc để thể hiện sự văn minh là gì?",
    questionEn: "In France, before entering a shop or asking for directions, what is the mandatory first phrase of courtesy?",
    questionFr: "En France, avant d'entrer dans une boutique ou de demander son chemin, quel est le mot indispensable ?",
    options: [
      {
        textVi: "A. 'Hé, chỉ đường coi!' (Hey, tell me the way!)",
        textEn: "A. 'Hey, tell me the way!'",
        textFr: "A. 'Hé, dis-moi où c'est !'"
      },
      {
        textVi: "B. 'Bonjour Madame / Monsieur' (Xin chào bà / ngài)",
        textEn: "B. 'Bonjour Madame / Monsieur' (Hello Madam / Sir)",
        textFr: "B. 'Bonjour Madame / Monsieur'"
      },
      {
        textVi: "C. 'Combien ça coûte ?' (Bao nhiêu tiền đây?) ngay lập tức",
        textEn: "C. 'How much is it?' immediately without greeting",
        textFr: "C. 'Combien ça coûte ?' directement"
      },
      {
        textVi: "D. Huýt sáo để gọi người bán hàng",
        textEn: "D. Whistle to call the shopkeeper",
        textFr: "D. Siffler le commerçant"
      }
    ],
    correctIndex: 1,
    explanationVi: "Tại Pháp, lời chào 'Bonjour' được coi là tối thượng trước bất kỳ sự giao tiếp nào. Không nói Bonjour bị xem là cử chỉ rất thô lỗ."
  },
  {
    id: "cq-6",
    targetGroup: "worker",
    questionVi: "Khi trực điện thoại tại khách sạn hoặc nhà hàng, quy chuẩn vàng về thời gian nhấc máy là gì?",
    questionEn: "When answering the phone in a hotel or restaurant, what is the golden standard for response time?",
    questionFr: "Au téléphone d'un hôtel, quelle est la règle d'or pour décrocher ?",
    options: [
      {
        textVi: "A. Để chuông reo 10 hồi cho khách sốt ruột rồi mới nhấc.",
        textEn: "A. Let it ring 10 times so the caller waits.",
        textFr: "A. Laisser sonner 10 fois pour faire attendre."
      },
      {
        textVi: "B. Nhấc máy trong vòng 3 hồi chuông với giọng nói mỉm cười và xưng tên bộ phận rõ ràng.",
        textEn: "B. Answer within 3 rings with a smiling voice and clear department identification.",
        textFr: "B. Décrocher avant la 3ème sonnerie avec une voix souriante et nommer le service."
      },
      {
        textVi: "C. Nhấc lên rồi dập máy ngay nếu đang bận ăn vặt.",
        textEn: "C. Pick up and hang up immediately if busy eating.",
        textFr: "C. Décrocher et raccrocher aussitôt si occupé."
      },
      {
        textVi: "D. Bật loa ngoài và hét to 'Ai đấy nói nhanh lên!'.",
        textEn: "D. Turn on speaker and shout 'Who is it? Be quick!'.",
        textFr: "D. Mettre le haut-parleur et crier."
      }
    ],
    correctIndex: 1,
    explanationVi: "Quy chuẩn 3 tiếng chuông kèm nụ cười qua giọng nói là thước đo căn bản của dịch vụ hiếu khách quốc tế."
  },
  {
    id: "cq-7",
    targetGroup: "worker",
    questionVi: "Khi khách hàng đang bực mình và phàn nàn về dịch vụ, nhân viên nên áp dụng nguyên tắc nào đầu tiên?",
    questionEn: "When a guest is angry and complaining about service, what principle should a worker apply first?",
    questionFr: "Face à un client mécontent, quel est le premier réflexe d'un professionnel ?",
    options: [
      {
        textVi: "A. Cắt ngang lời khách để thanh minh rằng mình không có lỗi.",
        textEn: "A. Interrupt the guest immediately to deny personal fault.",
        textFr: "A. Interrompre pour nier toute responsabilité."
      },
      {
        textVi: "B. Lắng nghe chăm chú không ngắt lời, nhìn vào mắt khách và xin lỗi vì sự bất tiện khách đang gặp phải.",
        textEn: "B. Listen attentively without interrupting, make eye contact, and apologize for the inconvenience.",
        textFr: "B. Écouter attentivement sans couper la parole et présenter des excuses sincères."
      },
      {
        textVi: "C. Bỏ đi chỗ khác để khách nói chuyện một mình với bức tường.",
        textEn: "C. Walk away and leave the guest talking to a wall.",
        textFr: "C. Partir et laisser le client parler seul."
      },
      {
        textVi: "D. Gọi bảo vệ đến đuổi khách đi ngay lập tức.",
        textEn: "D. Call security to escort the guest away.",
        textFr: "D. Appeler la sécurité pour expulser le client."
      }
    ],
    correctIndex: 1,
    explanationVi: "Chữ L (Listen) và A (Apologize) trong phương pháp L.A.S.T là chìa khóa xoa dịu mọi phàn nàn của khách hàng."
  },
  {
    id: "cq-8",
    targetGroup: "traveler",
    questionVi: "Khi đi lặn biển ngắm san hô (snorkeling / diving), hành vi nào sau đây giúp bảo vệ môi trường biển bền vững?",
    questionEn: "When snorkeling or diving, which behavior helps protect marine ecosystems sustainably?",
    questionFr: "En plongée, quel comportement protège durablement les écosystèmes marins ?",
    options: [
      {
        textVi: "A. Mang chân vịt giẫm thẳng lên rạn san hô để nghỉ chân.",
        textEn: "A. Stand directly on living coral reefs with fins to rest.",
        textFr: "A. Se tenir debout sur les coraux vivants avec ses palmes."
      },
      {
        textVi: "B. Bẻ một nhánh san hô đẹp đem về làm quà lưu niệm.",
        textEn: "B. Break off a piece of colorful coral as a souvenir.",
        textFr: "B. Casser un morceau de corail comme souvenir."
      },
      {
        textVi: "C. Mặc áo phao nổi, quan sát từ xa, không chạm tay vào san hô và dùng kem chống nắng thân thiện môi trường biển.",
        textEn: "C. Wear a life jacket, observe from a distance, never touch corals, and use reef-safe sunscreen.",
        textFr: "C. Flotter sans toucher les coraux et utiliser une crème solaire sans danger pour les récifs."
      },
      {
        textVi: "D. Ném túi nilon xuống biển cho rùa ăn.",
        textEn: "D. Throw plastic bags into the sea for turtles to eat.",
        textFr: "D. Jeter des sacs en plastique dans l'eau."
      }
    ],
    correctIndex: 2,
    explanationVi: "San hô là sinh vật sống cực kỳ mong manh. Du khách văn minh luôn quan sát có khoảng cách và không bao giờ đứng lên hay bẻ gãy san hô."
  },
  {
    id: "cq-9",
    targetGroup: "traveler",
    questionVi: "Khi đi chợ hoặc ghé thăm các làng nghề cổ truyền, hành động nào sau đây thể hiện sự tôn trọng di sản và nghệ nhân?",
    questionEn: "When visiting traditional artisan villages, which action demonstrates respect for heritage and artisans?",
    questionFr: "En visitant un village d'artisans, quelle attitude honore le patrimoine et les créateurs ?",
    options: [
      {
        textVi: "A. Mua sản phẩm trực tiếp từ hợp tác xã nghệ nhân địa phương và xin phép trước khi chạm vào đồ gốm sứ, sơn mài mỏng manh.",
        textEn: "A. Buy directly from local artisan cooperatives and ask permission before touching delicate crafts.",
        textFr: "A. Acheter auprès des coopératives locales et demander la permission avant de toucher les objets délicats."
      },
      {
        textVi: "B. Lén mua tượng cổ không giấy tờ từ người đào trộm di tích đền tháp.",
        textEn: "B. Secretly buy undocumented antiquities looted from temples.",
        textFr: "B. Acheter clandestinement des antiquités pillées."
      },
      {
        textVi: "C. Cười cợt chê bai công sức nghệ nhân và ép giá vô lý vào sáng sớm.",
        textEn: "C. Mock the artisan's effort and haggle aggressively at dawn.",
        textFr: "C. Se moquer du travail artisanal et négocier brutalement à l'aube."
      },
      {
        textVi: "D. Cầm đồ lưu niệm quăng quật kiểm tra độ bền.",
        textEn: "D. Throw souvenirs onto the floor to test durability.",
        textFr: "D. Jeter les objets par terre pour tester la solidité."
      }
    ],
    correctIndex: 0,
    explanationVi: "Mua sắm ủng hộ làng nghề chân chính và trân trọng đôi tay nghệ nhân là cách du khách đóng góp trực tiếp vào bảo tồn văn hóa."
  },
  {
    id: "cq-10",
    targetGroup: "traveler",
    questionVi: "Tại Việt Nam và các quốc gia Đông Nam Á, hành động nào sau đây đối với đầu người khác (kể cả trẻ em) là ĐIỀU NÊN TRÁNH?",
    questionEn: "In Vietnam and Southeast Asia, which action toward someone's head (including children) SHOULD BE AVOIDED?",
    questionFr: "En Asie du Sud-Est, quel geste envers la tête d'autrui DOIT ÊTRE ÉVITÉ ?",
    options: [
      {
        textVi: "A. Cúi đầu nhẹ chào hỏi lịch sự.",
        textEn: "A. Bow head slightly in polite greeting.",
        textFr: "A. Incliner la tête pour saluer."
      },
      {
        textVi: "B. Xoa đầu hoặc chạm tay vào đầu người khác vì coi đầu là phần tôn nghiêm nhất của cơ thể.",
        textEn: "B. Touching or patting someone's head because it is spiritually sacred.",
        textFr: "B. Caresser ou toucher la tête d'autrui car elle est sacrée."
      },
      {
        textVi: "C. Mỉm cười nhìn vào mắt.",
        textEn: "C. Smile and make warm eye contact.",
        textFr: "C. Sourire avec bienveillance."
      },
      {
        textVi: "D. Chắp tay chào thể hiện sự kính trọng.",
        textEn: "D. Clasp hands in respectful greeting.",
        textFr: "D. Joindre les mains en signe de respect."
      }
    ],
    correctIndex: 1,
    explanationVi: "Trong tín ngưỡng Á Đông, đầu là nơi ngự trị của linh hồn và năng lượng tôn nghiêm. Chạm vào đầu người khác bị coi là bất kính."
  }
];
