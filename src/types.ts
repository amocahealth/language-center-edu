export type TeachingLanguage = "all" | "en" | "fr";

export type Department =
  | "Front Office"
  | "Concierge"
  | "Food & Beverage"
  | "Butler Service"
  | "Guest Relations"
  | "Housekeeping & Engineering"
  | "Wellness & Spa"
  | "MICE & Events"
  | "Recreation & Golf";

export interface VocabularyItem {
  id: string;
  luxuryPhrase: string;
  luxuryPhraseFr?: string;
  luxuryPhraseVi?: string;
  casualToAvoid: string;
  casualToAvoidFr?: string;
  casualToAvoidVi?: string;
  phoneticIpa: string;
  phoneticIpaFr?: string;
  department: Department;
  contextUsage: string;
  contextUsageFr?: string;
  contextUsageVi?: string;
  explanation: string;
  explanationFr?: string;
  explanationVi?: string;
}

export interface PhoneticWord {
  word: string;
  ipa: string;
  status: "clear" | "needs_clarity" | "missed";
  tip: string;
}

export interface PronunciationResult {
  accuracyScore: number;
  formalVocabularyScore: number;
  phoneticBreakdown: PhoneticWord[];
  intonationAdvice: string;
  strengths: string[];
  areasToRefine: string[];
  analyzedAt: string;
}

export interface PronunciationDrill {
  id: string;
  title: string;
  titleFr?: string;
  titleVi?: string;
  targetPhrase: string;
  targetPhraseFr?: string;
  phoneticIpa: string;
  phoneticIpaFr?: string;
  department: Department;
  context: string;
  contextFr?: string;
  contextVi?: string;
  difficulty: "Essential" | "Advanced" | "Mastery";
  audioTip: string;
  audioTipFr?: string;
  audioTipVi?: string;
}

export interface RoleplayScenario {
  id: string;
  title: string;
  titleFr?: string;
  titleVi?: string;
  department: Department;
  difficulty: "Standard VIP" | "High Stakes Recovery" | "Ultra-Luxury Bespoke" | "Advanced Diplomacy";
  guestName: string;
  guestTitle: string;
  guestPersona: string;
  guestPersonaFr?: string;
  guestPersonaVi?: string;
  initialMood: string;
  situationContext: string;
  situationContextFr?: string;
  situationContextVi?: string;
  guestInitialMessage: string;
  guestInitialMessageFr?: string;
  guestInitialMessageVi?: string;
  learningObjectives: string[];
  learningObjectivesFr?: string[];
  learningObjectivesVi?: string[];
  recommendedVocabulary: string[];
  recommendedVocabularyFr?: string[];
}

export interface TurnFeedback {
  etiquetteScore: number;
  luxuryRating: "Flawless Luxury" | "Refined & Courteous" | "Acceptable but Casual" | "Needs Polishing";
  critique: string;
  suggestedLuxuryAlternative: string;
  newGuestMood: string;
}

export interface ChatMessage {
  id: string;
  sender: "trainee" | "guest";
  text: string;
  timestamp: string;
  audioUrl?: string;
  feedback?: TurnFeedback;
}

export interface ThemedConversationTurn {
  id: string;
  speaker: "guest" | "staff";
  speakerName: string;
  speakerRole: string;
  textEn: string;
  textFr?: string;
  textVi: string;
  phoneticIpa?: string;
  phoneticIpaFr?: string;
  etiquetteTip?: string;
  etiquetteTipFr?: string;
  audioVoice?: "uk" | "us" | "fr";
}

export interface ThemedConversation {
  id: string;
  title: string;
  titleFr?: string;
  vietnameseTitle: string;
  context: string;
  contextFr?: string;
  vietnameseContext: string;
  difficulty: "Essential 5-Star" | "Advanced Diplomacy" | "Mastery Crisis & Recovery" | "Ultra-Luxury Bespoke";
  guestPersona: string;
  guestPersonaFr?: string;
  learningFocus: string;
  learningFocusFr?: string;
  turns: ThemedConversationTurn[];
  keyTakeaways: string[];
  keyTakeawaysFr?: string[];
  keyTakeawaysVi?: string[];
  recommendedScenarioId?: string;
}

export interface ModuleTaxonomy {
  division:
    | "Rooms Division"
    | "Food & Beverage Division"
    | "Guest Experience & Relations"
    | "Wellness & Recreation"
    | "Commercial & Diplomatic MICE";
  competencyLevel: "Essential 5-Star" | "Advanced Diplomacy" | "Mastery Crisis & Recovery" | "Ultra-Luxury Bespoke";
  skills: string[];
  forbesStandards: string[];
  tags: string[];
}

export interface CurriculumTaxonomyDefinition {
  divisions: Array<{
    id: string;
    name: string;
    vietnameseName: string;
    description: string;
    departments: Department[];
  }>;
  competencyLevels: Array<{
    id: string;
    name: string;
    vietnameseName: string;
    description: string;
  }>;
  coreSkillTaxonomies: Array<{
    id: string;
    name: string;
    vietnameseName: string;
    category: string;
  }>;
  forbesStandards: Array<{
    code: string;
    title: string;
    description: string;
  }>;
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  titleFr?: string;
  titleVi?: string;
  subtitle: string;
  subtitleFr?: string;
  subtitleVi?: string;
  department: Department;
  contactHours?: number;
  iconName: string;
  description: string;
  descriptionFr?: string;
  descriptionVi?: string;
  objectives: string[];
  objectivesFr?: string[];
  objectivesVi?: string[];
  vocabulary: VocabularyItem[];
  pronunciationDrills: PronunciationDrill[];
  scenarios: RoleplayScenario[];
  conversations?: ThemedConversation[];
  taxonomy?: ModuleTaxonomy;
}

export interface PerformanceReport {
  traineeName: string;
  overallScore: number;
  tier: string;
  generatedDate: string;
  certificateId: string;
  categoryBreakdown: {
    pronunciationAndCadence: number;
    luxuryEtiquetteAndPhrasing: number;
    empathyAndActiveListening: number;
    serviceRecoveryComposure: number;
    departmentalReadiness: number;
  };
  executiveSummary: string;
  demonstratedStrengths: string[];
  recommendedActionPlan: string[];
  departmentSuitability: Array<{
    dept: string;
    readiness: number;
  }>;
  inspectorSignature: string;
}

export type TourismCategory =
  | "All"
  | "Hotel & Front Office"
  | "Tours & Sightseeing"
  | "Dining & Gastronomy"
  | "Transit & Transportation"
  | "Cultural Heritage"
  | "VIP Guest Relations"
  | "Wellness & Luxury Spa"
  | "MICE & Events"
  | "Recreation & Marine Sports";

export interface TourismDictionaryEntry {
  id: string;
  englishTerm: string;
  vietnameseTerm: string;
  frenchTerm?: string;
  frenchIpa?: string;
  sampleSentenceFr?: string;
  phoneticIpa: string;
  partOfSpeech: "noun" | "verb" | "adjective" | "phrase" | "idiom";
  category:
    | "Hotel & Front Office"
    | "Tours & Sightseeing"
    | "Dining & Gastronomy"
    | "Transit & Transportation"
    | "Cultural Heritage"
    | "VIP Guest Relations"
    | "Wellness & Luxury Spa"
    | "MICE & Events"
    | "Recreation & Marine Sports";
  vietnameseExplanation: string;
  sampleSentenceEn: string;
  sampleSentenceVi: string;
  luxuryHospitalityTip: string;
  relatedTerms?: string[];
  isEssentialFor5Star?: boolean;
}

export interface UserStats {
  traineeName: string;
  hotelProperty: string;
  currentRole: string;
  streakDays: number;
  completedDrillsCount: number;
  completedScenariosCount: number;
  averagePronunciationScore: number;
  averageEtiquetteScore: number;
  drillHistory: Record<string, PronunciationResult>;
  scenarioLogs: Record<string, ChatMessage[]>;
}
