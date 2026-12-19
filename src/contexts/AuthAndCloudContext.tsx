import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  auth,
  clampOptionalString,
  clampRequiredString,
  clampScoreInt,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  SAFE_ID_REGEX,
  sanitizeBoundedIdArray,
  sanitizeDocumentId,
} from "../lib/firebase";
import {
  ADMIN_EMAIL,
  AccountStatus,
  AnnouncementTargetTab,
  AnnouncementTone,
  CustomCurriculumExportPayload,
  CustomDictionaryCategory,
  CustomDictionaryEntry,
  CustomLessonEntry,
  CustomLessonTrack,
  CustomPartOfSpeech,
  CustomPhraseEntry,
  GlobalAnnouncement,
  LearnerProgress,
  UserAccount,
} from "../types/cloud";
import { TOURISM_DICTIONARY, TOURISM_CATEGORIES } from "../data/tourismDictionaryData";
import {
  BUNDLED_PHRASEBOOK_DATA,
  PHRASEBOOK_CATEGORIES,
  PhraseCategory,
  PhraseEntry,
} from "../data/phrasebookData";
import { TourismDictionaryEntry } from "../types";

interface ProfileUpdateInput {
  displayName: string;
  hotelProperty: string;
  department: string;
  roleTitle: string;
}

export type SaveDictionaryInput = Omit<
  CustomDictionaryEntry,
  "authorUid" | "createdAt" | "updatedAt"
> & { id?: string };

export type SavePhraseInput = Omit<
  CustomPhraseEntry,
  "authorUid" | "createdAt" | "updatedAt"
> & { id?: string };

export type SaveLessonInput = Omit<
  CustomLessonEntry,
  "authorUid" | "createdAt" | "updatedAt"
> & { id?: string };

export type SaveAnnouncementInput = Omit<
  GlobalAnnouncement,
  "authorUid" | "createdAt" | "updatedAt"
> & { id?: string };

interface ImportResultSummary {
  dictionaryCount: number;
  phrasesCount: number;
  lessonsCount: number;
  announcementsCount: number;
}

interface AuthAndCloudContextValue {
  authReady: boolean;
  profileLoading: boolean;
  firebaseUser: User | null;
  userAccount: UserAccount | null;
  learnerProgress: LearnerProgress | null;
  isAdmin: boolean;
  isSuspended: boolean;
  isEmailUnverified: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;

  // Merged live curriculum for all learners
  allDictionaryEntries: TourismDictionaryEntry[];
  allPhraseEntries: PhraseEntry[];
  customDictionary: CustomDictionaryEntry[];
  customPhrases: CustomPhraseEntry[];
  customLessons: CustomLessonEntry[];
  publishedWorkerLessons: CustomLessonEntry[];
  publishedTravelerLessons: CustomLessonEntry[];
  publishedUpskillingLessons: CustomLessonEntry[];
  announcements: GlobalAnnouncement[];
  activeAnnouncements: GlobalAnnouncement[];

  // Normal user & admin personal study sync
  bookmarks: string[];
  completedFoundationIds: string[];
  completedModuleIds: string[];
  toggleBookmark: (termId: string) => Promise<void>;
  clearAllBookmarks: () => Promise<void>;
  toggleCompletedFoundation: (lessonId: string) => Promise<void>;
  toggleCompletedModule: (moduleId: string) => Promise<void>;
  recordQuizScore: (
    kind: "foundation" | "coursebook",
    scorePercent: number
  ) => Promise<void>;
  updateProfile: (input: ProfileUpdateInput) => Promise<void>;

  // Exclusive Admin Console actions (amocahealth@gmail.com only)
  fetchAdminDirectory: () => Promise<UserAccount[]>;
  fetchAdminAnalytics: () => Promise<LearnerProgress[]>;
  setUserAccountStatus: (
    targetUser: UserAccount,
    nextStatus: AccountStatus
  ) => Promise<void>;
  saveCustomDictionaryEntry: (
    input: SaveDictionaryInput,
    isExisting: boolean
  ) => Promise<void>;
  deleteCustomDictionaryEntry: (id: string) => Promise<void>;
  saveCustomPhraseEntry: (
    input: SavePhraseInput,
    isExisting: boolean
  ) => Promise<void>;
  deleteCustomPhraseEntry: (id: string) => Promise<void>;
  saveCustomLessonEntry: (
    input: SaveLessonInput,
    isExisting: boolean
  ) => Promise<void>;
  deleteCustomLessonEntry: (id: string) => Promise<void>;
  saveAnnouncement: (
    input: SaveAnnouncementInput,
    isExisting: boolean
  ) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  exportCurriculumJson: () => CustomCurriculumExportPayload;
  importCurriculumJson: (rawJson: string) => Promise<ImportResultSummary>;
}

const AuthAndCloudContext = createContext<AuthAndCloudContextValue | undefined>(
  undefined
);

const VALID_PARTS_OF_SPEECH: CustomPartOfSpeech[] = [
  "noun",
  "verb",
  "adjective",
  "phrase",
  "idiom",
];

const VALID_PHRASE_CATEGORIES: PhraseCategory[] = [
  "front-desk",
  "concierge",
  "dining",
  "cafe-barista",
  "recovery",
  "billing",
  "housekeeping",
];

const VALID_LESSON_TRACKS: CustomLessonTrack[] = [
  "worker_foundation",
  "traveler_culture",
  "upskilling_module",
];

const VALID_ANNOUNCEMENT_TONES: AnnouncementTone[] = [
  "info",
  "curriculum",
  "urgent",
];

const VALID_TARGET_TABS: AnnouncementTargetTab[] = [
  "toc",
  "foundation",
  "coursebook",
  "reader",
  "dictionary",
  "phrasebook",
  "flashcards",
  "bookmarks",
];

export function AuthAndCloudProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authReady, setAuthReady] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userAccount, setUserAccount] = useState<UserAccount | null>(null);
  const [learnerProgress, setLearnerProgress] =
    useState<LearnerProgress | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [fatalRuntimeError, setFatalRuntimeError] = useState<Error | null>(null);

  const [customDictionary, setCustomDictionary] = useState<
    CustomDictionaryEntry[]
  >([]);
  const [customPhrases, setCustomPhrases] = useState<CustomPhraseEntry[]>([]);
  const [customLessons, setCustomLessons] = useState<CustomLessonEntry[]>([]);
  const [announcements, setAnnouncements] = useState<GlobalAnnouncement[]>([]);

  // Surface async Firestore errors to React ErrorBoundary
  if (fatalRuntimeError) {
    throw fatalRuntimeError;
  }

  const isEmailUnverified = Boolean(
    firebaseUser && !firebaseUser.emailVerified
  );

  const isVerifiedAdminUser = Boolean(
    firebaseUser &&
      firebaseUser.emailVerified &&
      firebaseUser.email?.toLowerCase() === ADMIN_EMAIL
  );

  const isAdmin = Boolean(
    isVerifiedAdminUser && userAccount?.accountRole === "admin"
  );

  const isSuspended = Boolean(userAccount?.status === "suspended");

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        err && typeof err === "object" && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (code === "auth/popup-closed-by-user") {
        setAuthError(
          "Cửa sổ đăng nhập Google đã đóng trước khi hoàn tất. Vui lòng nhấn Đăng nhập bằng Google để tiếp tục."
        );
      } else if (code === "auth/popup-blocked") {
        setAuthError(
          "Trình duyệt đã chặn cửa sổ bật lên (popup). Vui lòng cho phép popup cho trang này rồi thử lại."
        );
      } else {
        setAuthError(
          err instanceof Error
            ? err.message
            : "Không thể đăng nhập với Google lúc này. Vui lòng thử lại."
        );
      }
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  // Auth listener + sequential bootstrap of /users/{uid} then /userProgress/{uid}
  useEffect(() => {
    let cancelled = false;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (cancelled) return;
      setFirebaseUser(user);

      if (!user) {
        setUserAccount(null);
        setLearnerProgress(null);
        setCustomDictionary([]);
        setCustomPhrases([]);
        setCustomLessons([]);
        setAnnouncements([]);
        setProfileLoading(false);
        setAuthReady(true);
        return;
      }

      if (!user.emailVerified || !user.email) {
        setUserAccount(null);
        setLearnerProgress(null);
        setProfileLoading(false);
        setAuthReady(true);
        return;
      }

      setProfileLoading(true);
      const uid = user.uid;
      const email = user.email;
      const userIsAdmin = email.toLowerCase() === ADMIN_EMAIL;

      try {
        // 1. Load or create /users/{uid} FIRST (required before /userProgress/{uid} by security rules)
        const userDocPath = `users/${uid}`;
        const userRef = doc(db, "users", uid);
        let resolvedAccount: UserAccount;

        let userSnap;
        try {
          userSnap = await getDoc(userRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, userDocPath);
        }

        if (!userSnap.exists()) {
          const defaultName = clampRequiredString(
            user.displayName || email.split("@")[0],
            120,
            userIsAdmin ? "L'Éclat Administrator" : "Hospitality Learner"
          );
          const defaultProperty = userIsAdmin
            ? "L'Éclat Executive Academy"
            : "Luxury Hospitality & Tourism";
          const defaultDept = userIsAdmin
            ? "Executive Administration"
            : "Front Office & Gastronomy";
          const defaultRoleTitle = userIsAdmin
            ? "Academy Director & Chief Editor"
            : "Hospitality Professional & Cultural Traveler";
          const photoUrl = clampOptionalString(user.photoURL || "", 1024);
          const accountRole: "admin" | "learner" = userIsAdmin
            ? "admin"
            : "learner";

          const newAccountPayload = {
            uid,
            email: clampRequiredString(email, 256, email),
            displayName: defaultName,
            photoUrl,
            hotelProperty: defaultProperty,
            department: defaultDept,
            roleTitle: defaultRoleTitle,
            accountRole,
            status: "active" as const,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            lastActiveAt: serverTimestamp(),
          };

          try {
            await setDoc(userRef, newAccountPayload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, userDocPath);
          }

          resolvedAccount = {
            ...newAccountPayload,
            createdAt: null,
            updatedAt: null,
            lastActiveAt: null,
          };
        } else {
          const data = userSnap.data() as UserAccount;
          resolvedAccount = data;

          // Update session activity timestamp if account is active
          if (data.status === "active") {
            const nextPhoto = clampOptionalString(
              user.photoURL || data.photoUrl || "",
              1024
            );
            try {
              await updateDoc(userRef, {
                photoUrl: nextPhoto,
                updatedAt: serverTimestamp(),
                lastActiveAt: serverTimestamp(),
              });
              resolvedAccount = {
                ...data,
                photoUrl: nextPhoto,
              };
            } catch (err) {
              handleFirestoreError(err, OperationType.UPDATE, userDocPath);
            }
          }
        }

        if (cancelled) return;
        setUserAccount(resolvedAccount);

        // Stop immediately if account is suspended so no learner queries trigger permission errors
        if (resolvedAccount.status === "suspended") {
          setLearnerProgress(null);
          setProfileLoading(false);
          setAuthReady(true);
          return;
        }

        // 2. Load or create /userProgress/{uid} (migrating localStorage bookmarks once if creating)
        const progressPath = `userProgress/${uid}`;
        const progressRef = doc(db, "userProgress", uid);
        let progressSnap;
        try {
          progressSnap = await getDoc(progressRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, progressPath);
        }

        if (!progressSnap.exists()) {
          let migratedBookmarks: string[] = [];
          try {
            const rawLocal = localStorage.getItem("leclat_dict_favorites");
            if (rawLocal) {
              migratedBookmarks = sanitizeBoundedIdArray(
                JSON.parse(rawLocal),
                300
              );
            }
          } catch {
            migratedBookmarks = [];
          }

          const newProgressPayload = {
            uid,
            displayName: clampRequiredString(
              resolvedAccount.displayName,
              120,
              "Hospitality Learner"
            ),
            hotelProperty: clampRequiredString(
              resolvedAccount.hotelProperty,
              160,
              "Luxury Hospitality & Tourism"
            ),
            department: clampRequiredString(
              resolvedAccount.department,
              80,
              "Front Office & Gastronomy"
            ),
            bookmarks: migratedBookmarks,
            completedFoundationIds: [] as string[],
            completedModuleIds: [] as string[],
            foundationQuizBestScore: 0,
            coursebookQuizBestScore: 0,
            quizzesAttemptedCount: 0,
            completedLessonsCount: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };

          try {
            await setDoc(progressRef, newProgressPayload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, progressPath);
          }

          if (!cancelled) {
            setLearnerProgress({
              ...newProgressPayload,
              createdAt: null,
              updatedAt: null,
            });
          }
        } else if (!cancelled) {
          setLearnerProgress(progressSnap.data() as LearnerProgress);
        }
      } catch (err) {
        if (!cancelled) {
          setFatalRuntimeError(
            err instanceof Error ? err : new Error(String(err))
          );
        }
      } finally {
        if (!cancelled) {
          setProfileLoading(false);
          setAuthReady(true);
        }
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  // Live bounded subscriptions to custom curriculum & global announcements (gated on active verified user)
  const activeUid =
    authReady &&
    !profileLoading &&
    firebaseUser?.emailVerified &&
    userAccount?.status === "active"
      ? firebaseUser.uid
      : null;

  useEffect(() => {
    if (!activeUid) return;

    const dictPath = "customDictionary";
    const dictQuery = isAdmin
      ? query(collection(db, dictPath), limit(150))
      : query(
          collection(db, dictPath),
          where("isPublished", "==", true),
          limit(150)
        );

    const unsubDict = onSnapshot(
      dictQuery,
      (snap) => {
        const items = snap.docs.map((d) => d.data() as CustomDictionaryEntry);
        setCustomDictionary(items);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, dictPath);
        } catch (wrapped) {
          setFatalRuntimeError(wrapped as Error);
        }
      }
    );

    const phrasesPath = "customPhrases";
    const phrasesQuery = isAdmin
      ? query(collection(db, phrasesPath), limit(150))
      : query(
          collection(db, phrasesPath),
          where("isPublished", "==", true),
          limit(150)
        );

    const unsubPhrases = onSnapshot(
      phrasesQuery,
      (snap) => {
        const items = snap.docs.map((d) => d.data() as CustomPhraseEntry);
        setCustomPhrases(items);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, phrasesPath);
        } catch (wrapped) {
          setFatalRuntimeError(wrapped as Error);
        }
      }
    );

    const lessonsPath = "customLessons";
    const lessonsQuery = isAdmin
      ? query(collection(db, lessonsPath), limit(100))
      : query(
          collection(db, lessonsPath),
          where("isPublished", "==", true),
          limit(100)
        );

    const unsubLessons = onSnapshot(
      lessonsQuery,
      (snap) => {
        const items = snap.docs.map((d) => d.data() as CustomLessonEntry);
        setCustomLessons(items);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, lessonsPath);
        } catch (wrapped) {
          setFatalRuntimeError(wrapped as Error);
        }
      }
    );

    const annPath = "announcements";
    const annQuery = isAdmin
      ? query(collection(db, annPath), limit(30))
      : query(collection(db, annPath), where("isActive", "==", true), limit(20));

    const unsubAnn = onSnapshot(
      annQuery,
      (snap) => {
        const items = snap.docs.map((d) => d.data() as GlobalAnnouncement);
        setAnnouncements(items);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, annPath);
        } catch (wrapped) {
          setFatalRuntimeError(wrapped as Error);
        }
      }
    );

    return () => {
      unsubDict();
      unsubPhrases();
      unsubLessons();
      unsubAnn();
    };
  }, [activeUid, isAdmin]);

  // Merged Dictionary Entries (Bundled + Published Cloud Custom Dictionary)
  const allDictionaryEntries = useMemo<TourismDictionaryEntry[]>(() => {
    const publishedCloud = customDictionary.filter((item) => item.isPublished);
    if (publishedCloud.length === 0) return TOURISM_DICTIONARY;

    const byId = new Map<string, TourismDictionaryEntry>();
    for (const c of publishedCloud) {
      byId.set(c.id, {
        id: c.id,
        englishTerm: c.englishTerm,
        vietnameseTerm: c.vietnameseTerm,
        frenchTerm: c.frenchTerm || undefined,
        phoneticIpa: c.phoneticIpa || "/—/",
        frenchIpa: c.frenchIpa || undefined,
        partOfSpeech: c.partOfSpeech,
        category: c.category,
        vietnameseExplanation: c.vietnameseExplanation,
        sampleSentenceEn: c.sampleSentenceEn,
        sampleSentenceFr: c.sampleSentenceFr || undefined,
        sampleSentenceVi: c.sampleSentenceVi,
        luxuryHospitalityTip: c.luxuryHospitalityTip || "",
        isEssentialFor5Star: c.isEssentialFor5Star,
      });
    }

    const merged: TourismDictionaryEntry[] = [];
    // Prepend new cloud entries first so learners immediately spot newly published terms, while allowing ID overrides
    const bundledIds = new Set(TOURISM_DICTIONARY.map((b) => b.id));
    for (const [id, entry] of byId.entries()) {
      if (!bundledIds.has(id)) {
        merged.push(entry);
      }
    }
    for (const b of TOURISM_DICTIONARY) {
      merged.push(byId.get(b.id) || b);
    }
    return merged;
  }, [customDictionary]);

  // Merged 5-Star Phrasebook Entries
  const allPhraseEntries = useMemo<PhraseEntry[]>(() => {
    const publishedCloud = customPhrases.filter((p) => p.isPublished);
    if (publishedCloud.length === 0) return BUNDLED_PHRASEBOOK_DATA;

    const byId = new Map<string, PhraseEntry>();
    for (const p of publishedCloud) {
      byId.set(p.id, {
        id: p.id,
        category: p.category,
        categoryLabel: p.categoryLabel,
        goldPhrase: p.goldPhrase,
        goldPhraseFr: p.goldPhraseFr,
        ipaFr: p.ipaFr || undefined,
        casualToAvoid: p.casualToAvoid,
        casualToAvoidFr: p.casualToAvoidFr || "",
        vietnameseMeaning: p.vietnameseMeaning,
        contextUsage: p.contextUsage,
        etiquetteTip: p.etiquetteTip,
        isCustomCloud: true,
      });
    }

    const merged: PhraseEntry[] = [];
    const bundledIds = new Set(BUNDLED_PHRASEBOOK_DATA.map((b) => b.id));
    for (const [id, entry] of byId.entries()) {
      if (!bundledIds.has(id)) {
        merged.push(entry);
      }
    }
    for (const b of BUNDLED_PHRASEBOOK_DATA) {
      merged.push(byId.get(b.id) || b);
    }
    return merged;
  }, [customPhrases]);

  const publishedWorkerLessons = useMemo(
    () =>
      customLessons.filter(
        (l) => l.isPublished && l.track === "worker_foundation"
      ),
    [customLessons]
  );

  const publishedTravelerLessons = useMemo(
    () =>
      customLessons.filter(
        (l) => l.isPublished && l.track === "traveler_culture"
      ),
    [customLessons]
  );

  const publishedUpskillingLessons = useMemo(
    () =>
      customLessons.filter(
        (l) => l.isPublished && l.track === "upskilling_module"
      ),
    [customLessons]
  );

  const activeAnnouncements = useMemo(
    () => announcements.filter((a) => a.isActive),
    [announcements]
  );

  // =========================================================
  // Learner Cloud Sync Mutations
  // =========================================================
  const bookmarks = learnerProgress?.bookmarks ?? [];
  const completedFoundationIds = learnerProgress?.completedFoundationIds ?? [];
  const completedModuleIds = learnerProgress?.completedModuleIds ?? [];

  const toggleBookmark = useCallback(
    async (termId: string) => {
      if (!firebaseUser || !learnerProgress) return;
      const cleanId = termId.trim().slice(0, 128);
      if (!cleanId) return;

      const current = learnerProgress.bookmarks;
      const nextRaw = current.includes(cleanId)
        ? current.filter((item) => item !== cleanId)
        : [cleanId, ...current];
      const next = sanitizeBoundedIdArray(nextRaw, 300);

      setLearnerProgress((prev) => (prev ? { ...prev, bookmarks: next } : prev));
      try {
        localStorage.setItem("leclat_dict_favorites", JSON.stringify(next));
      } catch {
        // ignore local cache write error
      }

      const path = `userProgress/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, "userProgress", firebaseUser.uid), {
          bookmarks: next,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [firebaseUser, learnerProgress]
  );

  const clearAllBookmarks = useCallback(async () => {
    if (!firebaseUser || !learnerProgress) return;
    setLearnerProgress((prev) => (prev ? { ...prev, bookmarks: [] } : prev));
    try {
      localStorage.removeItem("leclat_dict_favorites");
    } catch {
      // ignore
    }

    const path = `userProgress/${firebaseUser.uid}`;
    try {
      await updateDoc(doc(db, "userProgress", firebaseUser.uid), {
        bookmarks: [],
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }, [firebaseUser, learnerProgress]);

  const toggleCompletedFoundation = useCallback(
    async (lessonId: string) => {
      if (!firebaseUser || !learnerProgress) return;
      const cleanId = lessonId.trim().slice(0, 128);
      if (!cleanId) return;

      const current = learnerProgress.completedFoundationIds;
      const nextRaw = current.includes(cleanId)
        ? current.filter((id) => id !== cleanId)
        : [...current, cleanId];
      const nextFoundation = sanitizeBoundedIdArray(nextRaw, 100);
      const nextTotal = Math.min(
        200,
        nextFoundation.length + learnerProgress.completedModuleIds.length
      );

      setLearnerProgress((prev) =>
        prev
          ? {
              ...prev,
              completedFoundationIds: nextFoundation,
              completedLessonsCount: nextTotal,
            }
          : prev
      );

      const path = `userProgress/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, "userProgress", firebaseUser.uid), {
          completedFoundationIds: nextFoundation,
          completedLessonsCount: nextTotal,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [firebaseUser, learnerProgress]
  );

  const toggleCompletedModule = useCallback(
    async (moduleId: string) => {
      if (!firebaseUser || !learnerProgress) return;
      const cleanId = moduleId.trim().slice(0, 128);
      if (!cleanId) return;

      const current = learnerProgress.completedModuleIds;
      const nextRaw = current.includes(cleanId)
        ? current.filter((id) => id !== cleanId)
        : [...current, cleanId];
      const nextModules = sanitizeBoundedIdArray(nextRaw, 100);
      const nextTotal = Math.min(
        200,
        learnerProgress.completedFoundationIds.length + nextModules.length
      );

      setLearnerProgress((prev) =>
        prev
          ? {
              ...prev,
              completedModuleIds: nextModules,
              completedLessonsCount: nextTotal,
            }
          : prev
      );

      const path = `userProgress/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, "userProgress", firebaseUser.uid), {
          completedModuleIds: nextModules,
          completedLessonsCount: nextTotal,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [firebaseUser, learnerProgress]
  );

  const recordQuizScore = useCallback(
    async (kind: "foundation" | "coursebook", scorePercent: number) => {
      if (!firebaseUser || !learnerProgress) return;
      const clampedScore = clampScoreInt(scorePercent);
      const nextFoundationBest =
        kind === "foundation"
          ? Math.max(learnerProgress.foundationQuizBestScore, clampedScore)
          : learnerProgress.foundationQuizBestScore;
      const nextCoursebookBest =
        kind === "coursebook"
          ? Math.max(learnerProgress.coursebookQuizBestScore, clampedScore)
          : learnerProgress.coursebookQuizBestScore;
      const nextAttempts = Math.min(
        100000,
        learnerProgress.quizzesAttemptedCount + 1
      );

      setLearnerProgress((prev) =>
        prev
          ? {
              ...prev,
              foundationQuizBestScore: nextFoundationBest,
              coursebookQuizBestScore: nextCoursebookBest,
              quizzesAttemptedCount: nextAttempts,
            }
          : prev
      );

      const path = `userProgress/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, "userProgress", firebaseUser.uid), {
          foundationQuizBestScore: nextFoundationBest,
          coursebookQuizBestScore: nextCoursebookBest,
          quizzesAttemptedCount: nextAttempts,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [firebaseUser, learnerProgress]
  );

  const updateProfile = useCallback(
    async (input: ProfileUpdateInput) => {
      if (!firebaseUser || !userAccount) return;
      const displayName = clampRequiredString(
        input.displayName,
        120,
        userAccount.displayName
      );
      const hotelProperty = clampRequiredString(
        input.hotelProperty,
        160,
        userAccount.hotelProperty
      );
      const department = clampRequiredString(
        input.department,
        80,
        userAccount.department
      );
      const roleTitle = clampRequiredString(
        input.roleTitle,
        120,
        userAccount.roleTitle
      );

      const userPath = `users/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, "users", firebaseUser.uid), {
          displayName,
          hotelProperty,
          department,
          roleTitle,
          updatedAt: serverTimestamp(),
          lastActiveAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }

      const progressPath = `userProgress/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, "userProgress", firebaseUser.uid), {
          displayName,
          hotelProperty,
          department,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, progressPath);
      }

      setUserAccount((prev) =>
        prev
          ? { ...prev, displayName, hotelProperty, department, roleTitle }
          : prev
      );
      setLearnerProgress((prev) =>
        prev ? { ...prev, displayName, hotelProperty, department } : prev
      );
    },
    [firebaseUser, userAccount]
  );

  // =========================================================
  // Exclusive Admin Console Methods (amocahealth@gmail.com)
  // =========================================================
  const fetchAdminDirectory = useCallback(async (): Promise<UserAccount[]> => {
    if (!isAdmin) return [];
    const path = "users";
    try {
      const snap = await getDocs(query(collection(db, path), limit(100)));
      return snap.docs.map((d) => d.data() as UserAccount);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }, [isAdmin]);

  const fetchAdminAnalytics = useCallback(async (): Promise<
    LearnerProgress[]
  > => {
    if (!isAdmin) return [];
    const path = "userProgress";
    try {
      const snap = await getDocs(query(collection(db, path), limit(100)));
      return snap.docs.map((d) => d.data() as LearnerProgress);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }, [isAdmin]);

  const setUserAccountStatus = useCallback(
    async (targetUser: UserAccount, nextStatus: AccountStatus) => {
      if (!isAdmin) return;
      if (
        targetUser.accountRole === "admin" ||
        targetUser.email.toLowerCase() === ADMIN_EMAIL
      ) {
        return; // Protect exclusive admin account from suspension
      }
      const path = `users/${targetUser.uid}`;
      try {
        await updateDoc(doc(db, "users", targetUser.uid), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [isAdmin]
  );

  const saveCustomDictionaryEntry = useCallback(
    async (input: SaveDictionaryInput, isExisting: boolean) => {
      if (!isAdmin || !firebaseUser) return;
      const entryId =
        input.id && SAFE_ID_REGEX.test(input.id)
          ? input.id.slice(0, 128)
          : sanitizeDocumentId(input.englishTerm, "dict");

      const category: CustomDictionaryCategory = TOURISM_CATEGORIES.includes(
        input.category
      )
        ? input.category
        : "Dining & Gastronomy";

      const partOfSpeech: CustomPartOfSpeech = VALID_PARTS_OF_SPEECH.includes(
        input.partOfSpeech
      )
        ? input.partOfSpeech
        : "noun";

      const baseFields = {
        englishTerm: clampRequiredString(input.englishTerm, 200, "Hospitality Term"),
        vietnameseTerm: clampRequiredString(input.vietnameseTerm, 250, "Thuật ngữ khách sạn"),
        frenchTerm: clampOptionalString(input.frenchTerm, 250),
        phoneticIpa: clampOptionalString(input.phoneticIpa, 200),
        frenchIpa: clampOptionalString(input.frenchIpa, 200),
        partOfSpeech,
        category,
        vietnameseExplanation: clampRequiredString(
          input.vietnameseExplanation,
          1200,
          "Giải thích nghiệp vụ chuẩn 5 sao."
        ),
        sampleSentenceEn: clampRequiredString(
          input.sampleSentenceEn,
          600,
          "Allow me to present this specialty selection."
        ),
        sampleSentenceFr: clampOptionalString(input.sampleSentenceFr, 600),
        sampleSentenceVi: clampRequiredString(
          input.sampleSentenceVi,
          600,
          "Xin phép được giới thiệu lựa chọn đặc tuyển này."
        ),
        luxuryHospitalityTip: clampOptionalString(
          input.luxuryHospitalityTip,
          600
        ),
        isEssentialFor5Star: Boolean(input.isEssentialFor5Star),
        isPublished: Boolean(input.isPublished),
      };

      const path = `customDictionary/${entryId}`;
      const ref = doc(db, "customDictionary", entryId);

      if (isExisting) {
        try {
          await updateDoc(ref, {
            ...baseFields,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        try {
          await setDoc(ref, {
            id: entryId,
            ...baseFields,
            authorUid: firebaseUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
    },
    [isAdmin, firebaseUser]
  );

  const deleteCustomDictionaryEntry = useCallback(
    async (id: string) => {
      if (!isAdmin || !SAFE_ID_REGEX.test(id)) return;
      const path = `customDictionary/${id}`;
      try {
        await deleteDoc(doc(db, "customDictionary", id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const saveCustomPhraseEntry = useCallback(
    async (input: SavePhraseInput, isExisting: boolean) => {
      if (!isAdmin || !firebaseUser) return;
      const phraseId =
        input.id && SAFE_ID_REGEX.test(input.id)
          ? input.id.slice(0, 128)
          : sanitizeDocumentId(input.category, "pb");

      const category: PhraseCategory = VALID_PHRASE_CATEGORIES.includes(
        input.category
      )
        ? input.category
        : "dining";

      const defaultCategoryLabel =
        PHRASEBOOK_CATEGORIES.find((c) => c.id === category)?.label ||
        "Fine Dining & Nhà Hàng";

      const baseFields = {
        category,
        categoryLabel: clampRequiredString(
          input.categoryLabel,
          120,
          defaultCategoryLabel
        ),
        goldPhrase: clampRequiredString(
          input.goldPhrase,
          600,
          "May I present our signature selection today?"
        ),
        goldPhraseFr: clampRequiredString(
          input.goldPhraseFr,
          600,
          "Puis-je vous présenter notre sélection signature aujourd'hui ?"
        ),
        ipaFr: clampOptionalString(input.ipaFr, 300),
        casualToAvoid: clampRequiredString(
          input.casualToAvoid,
          400,
          "What do you want to order?"
        ),
        casualToAvoidFr: clampOptionalString(input.casualToAvoidFr, 400),
        vietnameseMeaning: clampRequiredString(
          input.vietnameseMeaning,
          600,
          "Xin phép được giới thiệu lựa chọn đặc trưng của chúng tôi hôm nay ạ."
        ),
        contextUsage: clampRequiredString(
          input.contextUsage,
          400,
          "Giao tiếp chuẩn 5 sao tại điểm chạm phục vụ khách."
        ),
        etiquetteTip: clampRequiredString(
          input.etiquetteTip,
          500,
          "Luôn giao tiếp bằng ánh mắt ấm áp và giọng điệu tôn trọng."
        ),
        isPublished: Boolean(input.isPublished),
      };

      const path = `customPhrases/${phraseId}`;
      const ref = doc(db, "customPhrases", phraseId);

      if (isExisting) {
        try {
          await updateDoc(ref, {
            ...baseFields,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        try {
          await setDoc(ref, {
            id: phraseId,
            ...baseFields,
            authorUid: firebaseUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
    },
    [isAdmin, firebaseUser]
  );

  const deleteCustomPhraseEntry = useCallback(
    async (id: string) => {
      if (!isAdmin || !SAFE_ID_REGEX.test(id)) return;
      const path = `customPhrases/${id}`;
      try {
        await deleteDoc(doc(db, "customPhrases", id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const saveCustomLessonEntry = useCallback(
    async (input: SaveLessonInput, isExisting: boolean) => {
      if (!isAdmin || !firebaseUser) return;
      const lessonId =
        input.id && SAFE_ID_REGEX.test(input.id)
          ? input.id.slice(0, 128)
          : sanitizeDocumentId(input.titleEn, "lesson");

      const track: CustomLessonTrack = VALID_LESSON_TRACKS.includes(input.track)
        ? input.track
        : "worker_foundation";

      const baseFields = {
        track,
        department: clampRequiredString(
          input.department,
          80,
          "Food & Beverage"
        ),
        titleEn: clampRequiredString(input.titleEn, 200, "Hospitality Lesson"),
        titleFr: clampRequiredString(
          input.titleFr,
          200,
          "Leçon d'Excellence Hôtelière"
        ),
        titleVi: clampRequiredString(input.titleVi, 200, "Bài Học Nghiệp Vụ"),
        subtitleVi: clampRequiredString(
          input.subtitleVi,
          300,
          "Chuẩn mực phục vụ và văn hóa giao tiếp tinh tế."
        ),
        corePrincipleVi: clampRequiredString(
          input.corePrincipleVi,
          1500,
          "Luôn đặt sự tinh tế và tôn trọng văn hóa của khách lên hàng đầu."
        ),
        keyPhraseEn: clampRequiredString(
          input.keyPhraseEn,
          500,
          "It is truly our pleasure to serve you today."
        ),
        keyPhraseFr: clampRequiredString(
          input.keyPhraseFr,
          500,
          "C'est un véritable plaisir de vous servir aujourd'hui."
        ),
        keyPhraseVi: clampRequiredString(
          input.keyPhraseVi,
          500,
          "Thật là niềm vinh hạnh của chúng tôi được phục vụ quý khách hôm nay."
        ),
        doGuidelineVi: clampRequiredString(
          input.doGuidelineVi,
          600,
          "Trao nhận bằng hai tay, giữ nụ cười nhẹ và giọng nói điềm đạm."
        ),
        dontGuidelineVi: clampRequiredString(
          input.dontGuidelineVi,
          600,
          "Không dùng ngôn ngữ cộc lốc hoặc ngắt lời khi khách đang chia sẻ."
        ),
        isPublished: Boolean(input.isPublished),
      };

      const path = `customLessons/${lessonId}`;
      const ref = doc(db, "customLessons", lessonId);

      if (isExisting) {
        try {
          await updateDoc(ref, {
            ...baseFields,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        try {
          await setDoc(ref, {
            id: lessonId,
            ...baseFields,
            authorUid: firebaseUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
    },
    [isAdmin, firebaseUser]
  );

  const deleteCustomLessonEntry = useCallback(
    async (id: string) => {
      if (!isAdmin || !SAFE_ID_REGEX.test(id)) return;
      const path = `customLessons/${id}`;
      try {
        await deleteDoc(doc(db, "customLessons", id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const saveAnnouncement = useCallback(
    async (input: SaveAnnouncementInput, isExisting: boolean) => {
      if (!isAdmin || !firebaseUser) return;
      const announcementId =
        input.id && SAFE_ID_REGEX.test(input.id)
          ? input.id.slice(0, 128)
          : sanitizeDocumentId(input.title, "ann");

      const tone: AnnouncementTone = VALID_ANNOUNCEMENT_TONES.includes(
        input.tone
      )
        ? input.tone
        : "curriculum";

      const targetTab: AnnouncementTargetTab = VALID_TARGET_TABS.includes(
        input.targetTab
      )
        ? input.targetTab
        : "toc";

      const baseFields = {
        title: clampRequiredString(input.title, 160, "Thông báo Học viện"),
        message: clampRequiredString(
          input.message,
          600,
          "Nội dung học liệu mới đã được cập nhật."
        ),
        tone,
        targetTab,
        isActive: Boolean(input.isActive),
      };

      const path = `announcements/${announcementId}`;
      const ref = doc(db, "announcements", announcementId);

      if (isExisting) {
        try {
          await updateDoc(ref, {
            ...baseFields,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      } else {
        try {
          await setDoc(ref, {
            id: announcementId,
            ...baseFields,
            authorUid: firebaseUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, path);
        }
      }
    },
    [isAdmin, firebaseUser]
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => {
      if (!isAdmin || !SAFE_ID_REGEX.test(id)) return;
      const path = `announcements/${id}`;
      try {
        await deleteDoc(doc(db, "announcements", id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const exportCurriculumJson = useCallback((): CustomCurriculumExportPayload => {
    return {
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      exportedBy: firebaseUser?.email || ADMIN_EMAIL,
      customDictionary: customDictionary.map(
        ({ createdAt: _c, updatedAt: _u, authorUid: _a, ...rest }) => rest
      ),
      customPhrases: customPhrases.map(
        ({ createdAt: _c, updatedAt: _u, authorUid: _a, ...rest }) => rest
      ),
      customLessons: customLessons.map(
        ({ createdAt: _c, updatedAt: _u, authorUid: _a, ...rest }) => rest
      ),
      announcements: announcements.map(
        ({ createdAt: _c, updatedAt: _u, authorUid: _a, ...rest }) => rest
      ),
    };
  }, [
    firebaseUser,
    customDictionary,
    customPhrases,
    customLessons,
    announcements,
  ]);

  const importCurriculumJson = useCallback(
    async (rawJson: string): Promise<ImportResultSummary> => {
      if (!isAdmin || !firebaseUser) {
        throw new Error("Chỉ quản trị viên amocahealth@gmail.com mới có quyền nhập JSON.");
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        throw new Error("Tệp JSON không hợp lệ. Vui lòng kiểm tra cú pháp JSON.");
      }

      if (!parsed || typeof parsed !== "object") {
        throw new Error("Cấu trúc JSON phải là một đối tượng chứa các mảng học liệu.");
      }

      const payload = parsed as Partial<CustomCurriculumExportPayload>;
      const dictItems = Array.isArray(payload.customDictionary)
        ? payload.customDictionary.slice(0, 60)
        : [];
      const phraseItems = Array.isArray(payload.customPhrases)
        ? payload.customPhrases.slice(0, 60)
        : [];
      const lessonItems = Array.isArray(payload.customLessons)
        ? payload.customLessons.slice(0, 40)
        : [];
      const annItems = Array.isArray(payload.announcements)
        ? payload.announcements.slice(0, 15)
        : [];

      if (
        dictItems.length === 0 &&
        phraseItems.length === 0 &&
        lessonItems.length === 0 &&
        annItems.length === 0
      ) {
        throw new Error(
          "Không tìm thấy mục nào trong customDictionary, customPhrases, customLessons hoặc announcements."
        );
      }

      const existingDictIds = new Set(customDictionary.map((d) => d.id));
      const existingPhraseIds = new Set(customPhrases.map((p) => p.id));
      const existingLessonIds = new Set(customLessons.map((l) => l.id));
      const existingAnnIds = new Set(announcements.map((a) => a.id));

      for (const item of dictItems) {
        const cleanId =
          item.id && SAFE_ID_REGEX.test(item.id)
            ? item.id.slice(0, 128)
            : sanitizeDocumentId(item.englishTerm || "term", "dict");
        await saveCustomDictionaryEntry(
          { ...item, id: cleanId },
          existingDictIds.has(cleanId)
        );
        existingDictIds.add(cleanId);
      }

      for (const item of phraseItems) {
        const cleanId =
          item.id && SAFE_ID_REGEX.test(item.id)
            ? item.id.slice(0, 128)
            : sanitizeDocumentId(item.category || "dining", "pb");
        await saveCustomPhraseEntry(
          { ...item, id: cleanId },
          existingPhraseIds.has(cleanId)
        );
        existingPhraseIds.add(cleanId);
      }

      for (const item of lessonItems) {
        const cleanId =
          item.id && SAFE_ID_REGEX.test(item.id)
            ? item.id.slice(0, 128)
            : sanitizeDocumentId(item.titleEn || "lesson", "lesson");
        await saveCustomLessonEntry(
          { ...item, id: cleanId },
          existingLessonIds.has(cleanId)
        );
        existingLessonIds.add(cleanId);
      }

      for (const item of annItems) {
        const cleanId =
          item.id && SAFE_ID_REGEX.test(item.id)
            ? item.id.slice(0, 128)
            : sanitizeDocumentId(item.title || "ann", "ann");
        await saveAnnouncement(
          { ...item, id: cleanId },
          existingAnnIds.has(cleanId)
        );
        existingAnnIds.add(cleanId);
      }

      return {
        dictionaryCount: dictItems.length,
        phrasesCount: phraseItems.length,
        lessonsCount: lessonItems.length,
        announcementsCount: annItems.length,
      };
    },
    [
      isAdmin,
      firebaseUser,
      customDictionary,
      customPhrases,
      customLessons,
      announcements,
      saveCustomDictionaryEntry,
      saveCustomPhraseEntry,
      saveCustomLessonEntry,
      saveAnnouncement,
    ]
  );

  const value = useMemo<AuthAndCloudContextValue>(
    () => ({
      authReady,
      profileLoading,
      firebaseUser,
      userAccount,
      learnerProgress,
      isAdmin,
      isSuspended,
      isEmailUnverified,
      authError,
      clearAuthError,
      signInWithGoogle,
      signOutUser,
      allDictionaryEntries,
      allPhraseEntries,
      customDictionary,
      customPhrases,
      customLessons,
      publishedWorkerLessons,
      publishedTravelerLessons,
      publishedUpskillingLessons,
      announcements,
      activeAnnouncements,
      bookmarks,
      completedFoundationIds,
      completedModuleIds,
      toggleBookmark,
      clearAllBookmarks,
      toggleCompletedFoundation,
      toggleCompletedModule,
      recordQuizScore,
      updateProfile,
      fetchAdminDirectory,
      fetchAdminAnalytics,
      setUserAccountStatus,
      saveCustomDictionaryEntry,
      deleteCustomDictionaryEntry,
      saveCustomPhraseEntry,
      deleteCustomPhraseEntry,
      saveCustomLessonEntry,
      deleteCustomLessonEntry,
      saveAnnouncement,
      deleteAnnouncement,
      exportCurriculumJson,
      importCurriculumJson,
    }),
    [
      authReady,
      profileLoading,
      firebaseUser,
      userAccount,
      learnerProgress,
      isAdmin,
      isSuspended,
      isEmailUnverified,
      authError,
      clearAuthError,
      signInWithGoogle,
      signOutUser,
      allDictionaryEntries,
      allPhraseEntries,
      customDictionary,
      customPhrases,
      customLessons,
      publishedWorkerLessons,
      publishedTravelerLessons,
      publishedUpskillingLessons,
      announcements,
      activeAnnouncements,
      bookmarks,
      completedFoundationIds,
      completedModuleIds,
      toggleBookmark,
      clearAllBookmarks,
      toggleCompletedFoundation,
      toggleCompletedModule,
      recordQuizScore,
      updateProfile,
      fetchAdminDirectory,
      fetchAdminAnalytics,
      setUserAccountStatus,
      saveCustomDictionaryEntry,
      deleteCustomDictionaryEntry,
      saveCustomPhraseEntry,
      deleteCustomPhraseEntry,
      saveCustomLessonEntry,
      deleteCustomLessonEntry,
      saveAnnouncement,
      deleteAnnouncement,
      exportCurriculumJson,
      importCurriculumJson,
    ]
  );

  return (
    <AuthAndCloudContext.Provider value={value}>
      {children}
    </AuthAndCloudContext.Provider>
  );
}

export function useAuthAndCloud(): AuthAndCloudContextValue {
  const ctx = useContext(AuthAndCloudContext);
  if (!ctx) {
    throw new Error("useAuthAndCloud must be used inside AuthAndCloudProvider");
  }
  return ctx;
}
