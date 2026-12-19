import { Timestamp } from "firebase/firestore";
import { TourismDictionaryEntry } from "../types";
import { PhraseCategory } from "../data/phrasebookData";

export const ADMIN_EMAIL = "amocahealth@gmail.com";

export type AccountRole = "admin" | "learner";
export type AccountStatus = "active" | "suspended";

export interface UserAccount {
  uid: string;
  email: string;
  displayName: string;
  photoUrl: string;
  hotelProperty: string;
  department: string;
  roleTitle: string;
  accountRole: AccountRole;
  status: AccountStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  lastActiveAt: Timestamp | null;
}

export interface LearnerProgress {
  uid: string;
  displayName: string;
  hotelProperty: string;
  department: string;
  bookmarks: string[];
  completedFoundationIds: string[];
  completedModuleIds: string[];
  foundationQuizBestScore: number;
  coursebookQuizBestScore: number;
  quizzesAttemptedCount: number;
  completedLessonsCount: number;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export type CustomDictionaryCategory = TourismDictionaryEntry["category"];
export type CustomPartOfSpeech = TourismDictionaryEntry["partOfSpeech"];

export interface CustomDictionaryEntry {
  id: string;
  englishTerm: string;
  vietnameseTerm: string;
  frenchTerm: string;
  phoneticIpa: string;
  frenchIpa: string;
  partOfSpeech: CustomPartOfSpeech;
  category: CustomDictionaryCategory;
  vietnameseExplanation: string;
  sampleSentenceEn: string;
  sampleSentenceFr: string;
  sampleSentenceVi: string;
  luxuryHospitalityTip: string;
  isEssentialFor5Star: boolean;
  isPublished: boolean;
  authorUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface CustomPhraseEntry {
  id: string;
  category: PhraseCategory;
  categoryLabel: string;
  goldPhrase: string;
  goldPhraseFr: string;
  ipaFr: string;
  casualToAvoid: string;
  casualToAvoidFr: string;
  vietnameseMeaning: string;
  contextUsage: string;
  etiquetteTip: string;
  isPublished: boolean;
  authorUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type CustomLessonTrack =
  | "worker_foundation"
  | "traveler_culture"
  | "upskilling_module";

export interface CustomLessonEntry {
  id: string;
  track: CustomLessonTrack;
  department: string;
  titleEn: string;
  titleFr: string;
  titleVi: string;
  subtitleVi: string;
  corePrincipleVi: string;
  keyPhraseEn: string;
  keyPhraseFr: string;
  keyPhraseVi: string;
  doGuidelineVi: string;
  dontGuidelineVi: string;
  isPublished: boolean;
  authorUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type AnnouncementTone = "info" | "curriculum" | "urgent";
export type AnnouncementTargetTab =
  | "toc"
  | "foundation"
  | "coursebook"
  | "reader"
  | "dictionary"
  | "phrasebook"
  | "flashcards"
  | "bookmarks";

export interface GlobalAnnouncement {
  id: string;
  title: string;
  message: string;
  tone: AnnouncementTone;
  targetTab: AnnouncementTargetTab;
  isActive: boolean;
  authorUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface CustomCurriculumExportPayload {
  schemaVersion: 1;
  exportedAt: string;
  exportedBy: string;
  customDictionary: Array<Omit<CustomDictionaryEntry, "createdAt" | "updatedAt" | "authorUid">>;
  customPhrases: Array<Omit<CustomPhraseEntry, "createdAt" | "updatedAt" | "authorUid">>;
  customLessons: Array<Omit<CustomLessonEntry, "createdAt" | "updatedAt" | "authorUid">>;
  announcements?: Array<Omit<GlobalAnnouncement, "createdAt" | "updatedAt" | "authorUid">>;
}
