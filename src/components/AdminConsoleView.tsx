import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  BookOpen,
  Check,
  Download,
  Edit3,
  Languages,
  Megaphone,
  MessageSquareQuote,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  UserX,
  Users,
  X,
} from "lucide-react";
import { Timestamp } from "firebase/firestore";
import {
  SaveAnnouncementInput,
  SaveDictionaryInput,
  SaveLessonInput,
  SavePhraseInput,
  useAuthAndCloud,
} from "../contexts/AuthAndCloudContext";
import {
  ADMIN_EMAIL,
  AnnouncementTargetTab,
  AnnouncementTone,
  CustomDictionaryCategory,
  CustomLessonTrack,
  CustomPartOfSpeech,
  LearnerProgress,
  UserAccount,
} from "../types/cloud";
import { TOURISM_CATEGORIES } from "../data/tourismDictionaryData";
import { PHRASEBOOK_CATEGORIES, PhraseCategory } from "../data/phrasebookData";

type AdminMainSection = "content" | "analytics" | "users" | "announcements";
type ContentSubTab = "dictionary" | "phrases" | "lessons";

function formatTimestamp(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== "function") return "Vừa cập nhật";
  try {
    return ts.toDate().toLocaleString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

const EMPTY_DICT_FORM: SaveDictionaryInput = {
  id: "",
  englishTerm: "",
  vietnameseTerm: "",
  frenchTerm: "",
  phoneticIpa: "",
  frenchIpa: "",
  partOfSpeech: "noun",
  category: "Dining & Gastronomy",
  vietnameseExplanation: "",
  sampleSentenceEn: "",
  sampleSentenceFr: "",
  sampleSentenceVi: "",
  luxuryHospitalityTip: "",
  isEssentialFor5Star: true,
  isPublished: true,
};

const EMPTY_PHRASE_FORM: SavePhraseInput = {
  id: "",
  category: "cafe-barista",
  categoryLabel: "Specialty Café & Pâtisserie",
  goldPhrase: "",
  goldPhraseFr: "",
  ipaFr: "",
  casualToAvoid: "",
  casualToAvoidFr: "",
  vietnameseMeaning: "",
  contextUsage: "",
  etiquetteTip: "",
  isPublished: true,
};

const EMPTY_LESSON_FORM: SaveLessonInput = {
  id: "",
  track: "worker_foundation",
  department: "Food & Beverage",
  titleEn: "",
  titleFr: "",
  titleVi: "",
  subtitleVi: "",
  corePrincipleVi: "",
  keyPhraseEn: "",
  keyPhraseFr: "",
  keyPhraseVi: "",
  doGuidelineVi: "",
  dontGuidelineVi: "",
  isPublished: true,
};

const EMPTY_ANNOUNCEMENT_FORM: SaveAnnouncementInput = {
  id: "",
  title: "",
  message: "",
  tone: "curriculum",
  targetTab: "dictionary",
  isActive: true,
};

export function AdminConsoleView() {
  const {
    isAdmin,
    firebaseUser,
    allDictionaryEntries,
    allPhraseEntries,
    customDictionary,
    customPhrases,
    customLessons,
    announcements,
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
  } = useAuthAndCloud();

  const [section, setSection] = useState<AdminMainSection>("content");
  const [contentSubTab, setContentSubTab] =
    useState<ContentSubTab>("dictionary");
  const [contentSearch, setContentSearch] = useState("");

  // Directory & Analytics state
  const [directoryUsers, setDirectoryUsers] = useState<UserAccount[]>([]);
  const [directoryLoading, setDirectoryLoading] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const [userStatusFilter, setUserStatusFilter] = useState<
    "all" | "active" | "suspended"
  >("all");
  const [statusUpdatingUid, setStatusUpdatingUid] = useState<string | null>(
    null
  );

  const [analyticsRows, setAnalyticsRows] = useState<LearnerProgress[]>([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [analyticsSearch, setAnalyticsSearch] = useState("");
  const [analyticsSortBy, setAnalyticsSortBy] = useState<
    "lessons" | "quizAvg" | "bookmarks"
  >("lessons");

  // Status banner & inline delete confirmation
  const [feedbackBanner, setFeedbackBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isSavingForm, setIsSavingForm] = useState(false);

  // Editor drawers/forms
  const [isDictEditorOpen, setIsDictEditorOpen] = useState(false);
  const [isDictEditingExisting, setIsDictEditingExisting] = useState(false);
  const [dictForm, setDictForm] = useState<SaveDictionaryInput>(EMPTY_DICT_FORM);

  const [isPhraseEditorOpen, setIsPhraseEditorOpen] = useState(false);
  const [isPhraseEditingExisting, setIsPhraseEditingExisting] = useState(false);
  const [phraseForm, setPhraseForm] =
    useState<SavePhraseInput>(EMPTY_PHRASE_FORM);

  const [isLessonEditorOpen, setIsLessonEditorOpen] = useState(false);
  const [isLessonEditingExisting, setIsLessonEditingExisting] = useState(false);
  const [lessonForm, setLessonForm] =
    useState<SaveLessonInput>(EMPTY_LESSON_FORM);

  const [isAnnEditorOpen, setIsAnnEditorOpen] = useState(false);
  const [isAnnEditingExisting, setIsAnnEditingExisting] = useState(false);
  const [annForm, setAnnForm] = useState<SaveAnnouncementInput>(
    EMPTY_ANNOUNCEMENT_FORM
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadDirectory = useCallback(async () => {
    if (!isAdmin) return;
    setDirectoryLoading(true);
    try {
      const list = await fetchAdminDirectory();
      setDirectoryUsers(list);
    } finally {
      setDirectoryLoading(false);
    }
  }, [isAdmin, fetchAdminDirectory]);

  const loadAnalytics = useCallback(async () => {
    if (!isAdmin) return;
    setAnalyticsLoading(true);
    try {
      const list = await fetchAdminAnalytics();
      setAnalyticsRows(list);
    } finally {
      setAnalyticsLoading(false);
    }
  }, [isAdmin, fetchAdminAnalytics]);

  useEffect(() => {
    if (section === "users") {
      void loadDirectory();
    } else if (section === "analytics") {
      void loadAnalytics();
    }
  }, [section, loadDirectory, loadAnalytics]);

  // Strict exclusive guard
  if (!isAdmin || firebaseUser?.email?.toLowerCase() !== ADMIN_EMAIL) {
    return null;
  }

  const showNotice = (type: "success" | "error", text: string) => {
    setFeedbackBanner({ type, text });
  };

  // Export JSON handler
  const handleExportJson = () => {
    const payload = exportCurriculumJson();
    const jsonString = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `leclat-custom-curriculum-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotice(
      "success",
      `Đã xuất tệp JSON thành công (${payload.customDictionary.length} từ vựng, ${payload.customPhrases.length} mẫu câu, ${payload.customLessons.length} bài học).`
    );
  };

  // Import JSON file handler
  const handleImportFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSavingForm(true);
    try {
      const rawText = await file.text();
      const summary = await importCurriculumJson(rawText);
      showNotice(
        "success",
        `Đã nhập JSON lên đám mây: ${summary.dictionaryCount} từ vựng, ${summary.phrasesCount} mẫu câu, ${summary.lessonsCount} bài học, ${summary.announcementsCount} thông báo.`
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Không thể nhập tệp JSON."
      );
    } finally {
      setIsSavingForm(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Filtered custom content
  const filteredDict = useMemo(() => {
    const q = contentSearch.trim().toLowerCase();
    if (!q) return customDictionary;
    return customDictionary.filter((item) =>
      [
        item.englishTerm,
        item.vietnameseTerm,
        item.frenchTerm,
        item.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [customDictionary, contentSearch]);

  const filteredPhrases = useMemo(() => {
    const q = contentSearch.trim().toLowerCase();
    if (!q) return customPhrases;
    return customPhrases.filter((item) =>
      [
        item.goldPhrase,
        item.goldPhraseFr,
        item.vietnameseMeaning,
        item.categoryLabel,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [customPhrases, contentSearch]);

  const filteredLessons = useMemo(() => {
    const q = contentSearch.trim().toLowerCase();
    if (!q) return customLessons;
    return customLessons.filter((item) =>
      [item.titleVi, item.titleEn, item.titleFr, item.department]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [customLessons, contentSearch]);

  // Filtered User Directory
  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return directoryUsers.filter((u) => {
      if (userStatusFilter !== "all" && u.status !== userStatusFilter) {
        return false;
      }
      if (!q) return true;
      return [u.displayName, u.email, u.hotelProperty, u.department, u.roleTitle]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [directoryUsers, userSearch, userStatusFilter]);

  // Analytics KPIs & Sorted Table
  const analyticsStats = useMemo(() => {
    const totalLearners = analyticsRows.length;
    let totalLessonsCompleted = 0;
    let totalQuizAttempts = 0;
    let quizScoreSum = 0;
    let learnersWithQuizzes = 0;

    for (const r of analyticsRows) {
      totalLessonsCompleted += r.completedLessonsCount || 0;
      totalQuizAttempts += r.quizzesAttemptedCount || 0;
      const bestAvg = Math.max(
        r.foundationQuizBestScore || 0,
        r.coursebookQuizBestScore || 0
      );
      if ((r.quizzesAttemptedCount || 0) > 0 || bestAvg > 0) {
        quizScoreSum +=
          r.foundationQuizBestScore > 0 && r.coursebookQuizBestScore > 0
            ? Math.round(
                (r.foundationQuizBestScore + r.coursebookQuizBestScore) / 2
              )
            : bestAvg;
        learnersWithQuizzes += 1;
      }
    }

    const avgBestScore =
      learnersWithQuizzes > 0
        ? Math.round(quizScoreSum / learnersWithQuizzes)
        : 0;

    return {
      totalLearners,
      totalLessonsCompleted,
      totalQuizAttempts,
      avgBestScore,
    };
  }, [analyticsRows]);

  const sortedAnalyticsRows = useMemo(() => {
    const q = analyticsSearch.trim().toLowerCase();
    const matching = analyticsRows.filter((r) => {
      if (!q) return true;
      return [r.displayName, r.hotelProperty, r.department]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    return [...matching].sort((a, b) => {
      if (analyticsSortBy === "bookmarks") {
        return (b.bookmarks?.length || 0) - (a.bookmarks?.length || 0);
      }
      if (analyticsSortBy === "quizAvg") {
        const aScore =
          (a.foundationQuizBestScore + a.coursebookQuizBestScore) / 2;
        const bScore =
          (b.foundationQuizBestScore + b.coursebookQuizBestScore) / 2;
        return bScore - aScore;
      }
      return (b.completedLessonsCount || 0) - (a.completedLessonsCount || 0);
    });
  }, [analyticsRows, analyticsSearch, analyticsSortBy]);

  // Form submit handlers
  const handleDictSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingForm(true);
    try {
      await saveCustomDictionaryEntry(dictForm, isDictEditingExisting);
      setIsDictEditorOpen(false);
      setDictForm(EMPTY_DICT_FORM);
      showNotice(
        "success",
        isDictEditingExisting
          ? "Đã cập nhật thuật ngữ trên đám mây."
          : "Đã xuất bản thuật ngữ mới vào Từ điển toàn hệ thống."
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Không thể lưu thuật ngữ."
      );
    } finally {
      setIsSavingForm(false);
    }
  };

  const handlePhraseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingForm(true);
    try {
      await saveCustomPhraseEntry(phraseForm, isPhraseEditingExisting);
      setIsPhraseEditorOpen(false);
      setPhraseForm(EMPTY_PHRASE_FORM);
      showNotice(
        "success",
        isPhraseEditingExisting
          ? "Đã cập nhật mẫu câu 5 sao."
          : "Đã thêm mẫu câu 5 sao mới vào Sổ tay mẫu câu."
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Không thể lưu mẫu câu."
      );
    } finally {
      setIsSavingForm(false);
    }
  };

  const handleLessonSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingForm(true);
    try {
      await saveCustomLessonEntry(lessonForm, isLessonEditingExisting);
      setIsLessonEditorOpen(false);
      setLessonForm(EMPTY_LESSON_FORM);
      showNotice(
        "success",
        isLessonEditingExisting
          ? "Đã cập nhật bài học."
          : "Đã xuất bản bài học mới cho toàn bộ học viên."
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Không thể lưu bài học."
      );
    } finally {
      setIsSavingForm(false);
    }
  };

  const handleAnnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingForm(true);
    try {
      await saveAnnouncement(annForm, isAnnEditingExisting);
      setIsAnnEditorOpen(false);
      setAnnForm(EMPTY_ANNOUNCEMENT_FORM);
      showNotice(
        "success",
        isAnnEditingExisting
          ? "Đã cập nhật thông báo toàn hệ thống."
          : "Đã phát sóng thông báo mới tới tất cả học viên."
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Không thể lưu thông báo."
      );
    } finally {
      setIsSavingForm(false);
    }
  };

  const handleToggleUserStatus = async (user: UserAccount) => {
    if (
      user.accountRole === "admin" ||
      user.email.toLowerCase() === ADMIN_EMAIL
    ) {
      return;
    }
    const nextStatus = user.status === "active" ? "suspended" : "active";
    setStatusUpdatingUid(user.uid);
    try {
      await setUserAccountStatus(user, nextStatus);
      setDirectoryUsers((prev) =>
        prev.map((u) => (u.uid === user.uid ? { ...u, status: nextStatus } : u))
      );
      showNotice(
        "success",
        `Đã chuyển trạng thái tài khoản ${user.email} sang ${
          nextStatus === "active" ? "Đang hoạt động" : "Tạm ngưng truy cập"
        }.`
      );
    } catch (err) {
      showNotice(
        "error",
        err instanceof Error ? err.message : "Không thể cập nhật trạng thái."
      );
    } finally {
      setStatusUpdatingUid(null);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Executive Admin Header */}
      <div className="bg-[#181614] text-[#F5F2ED] border border-[#A68966]/35 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[#A68966] font-medium">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Quản Trị Hệ Thống Độc Quyền</span>
            <span className="text-white/25">·</span>
            <span className="font-mono text-[#CBB292]">{ADMIN_EMAIL}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F2ED]">
            Trung Tâm Điều Hành Học Viện L'Éclat
          </h1>
          <p className="text-xs sm:text-sm text-[#F5F2ED]/70 leading-relaxed">
            Quản lý kho học liệu đám mây (Từ điển Ẩm thực – Khách sạn, Mẫu câu 5
            sao, Bài học), theo dõi kết quả học tập & điểm trắc nghiệm, kiểm
            soát quyền truy cập học viên và phát thông báo toàn hệ thống.
          </p>
        </div>

        {/* Export / Import JSON Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isSavingForm}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-[#F5F2ED] transition flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#CBB292]" />
            <span>Nhập JSON Học Liệu</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="px-4 py-2.5 rounded-xl bg-[#A68966] hover:bg-[#8e7454] text-[#181614] text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Xuất JSON Sao Lưu</span>
          </button>
        </div>
      </div>

      {/* Feedback Notice Banner */}
      {feedbackBanner && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs flex items-center justify-between gap-3 ${
            feedbackBanner.type === "success"
              ? "bg-emerald-50 border-emerald-300 text-emerald-950"
              : "bg-rose-50 border-rose-300 text-rose-950"
          }`}
        >
          <span>{feedbackBanner.text}</span>
          <button
            onClick={() => setFeedbackBanner(null)}
            className="p-1 opacity-60 hover:opacity-100"
            aria-label="Đóng thông báo"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Summary Strip (Tabular Figures) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4">
          <div className="text-xs text-[#1A1A1A]/60">Tổng Từ Điển Hệ Thống</div>
          <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
            {allDictionaryEntries.length}
          </div>
          <div className="text-[11px] text-[#8e7454] tabular-nums mt-0.5">
            +{customDictionary.length} mục tùy chỉnh trên mây
          </div>
        </div>
        <div className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4">
          <div className="text-xs text-[#1A1A1A]/60">Tổng Mẫu Câu 5 Sao</div>
          <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
            {allPhraseEntries.length}
          </div>
          <div className="text-[11px] text-[#8e7454] tabular-nums mt-0.5">
            +{customPhrases.length} mẫu câu quản trị viên
          </div>
        </div>
        <div className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4">
          <div className="text-xs text-[#1A1A1A]/60">Bài Học Bổ Sung Đám Mây</div>
          <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
            {customLessons.length}
          </div>
          <div className="text-[11px] text-[#8e7454] tabular-nums mt-0.5">
            {customLessons.filter((l) => l.isPublished).length} bài đang xuất bản
          </div>
        </div>
        <div className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4">
          <div className="text-xs text-[#1A1A1A]/60">Thông Báo Học Viện</div>
          <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
            {announcements.filter((a) => a.isActive).length}
          </div>
          <div className="text-[11px] text-[#8e7454] tabular-nums mt-0.5">
            Đang hiển thị trên tổng {announcements.length} bản tin
          </div>
        </div>
      </div>

      {/* Primary 4-Pillar Segmented Navigation */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#E8E4DB] p-1.5 rounded-xl border border-[#1A1A1A]/10">
        <button
          onClick={() => setSection("content")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            section === "content"
              ? "bg-[#181614] text-[#F5F2ED]"
              : "text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>1. Quản Lý Học Liệu (CMS)</span>
        </button>

        <button
          onClick={() => setSection("analytics")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            section === "analytics"
              ? "bg-[#181614] text-[#F5F2ED]"
              : "text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>2. Phân Tích Học Tập & Điểm Quiz</span>
        </button>

        <button
          onClick={() => setSection("users")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            section === "users"
              ? "bg-[#181614] text-[#F5F2ED]"
              : "text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>3. Danh Bạ Học Viên & Quyền Truy Cập</span>
        </button>

        <button
          onClick={() => setSection("announcements")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            section === "announcements"
              ? "bg-[#181614] text-[#F5F2ED]"
              : "text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
          }`}
        >
          <Megaphone className="w-3.5 h-3.5" />
          <span>4. Thông Báo Toàn Hệ Thống</span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* PILLAR 1: CONTENT STUDIO (DICTIONARY, PHRASES, LESSONS) */}
      {/* ========================================================= */}
      {section === "content" && (
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#1A1A1A]/10 pb-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setContentSubTab("dictionary")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  contentSubTab === "dictionary"
                    ? "bg-[#A68966] text-[#181614]"
                    : "bg-[#F5F2ED] text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>Từ Điển Đám Mây ({customDictionary.length})</span>
              </button>

              <button
                onClick={() => setContentSubTab("phrases")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  contentSubTab === "phrases"
                    ? "bg-[#A68966] text-[#181614]"
                    : "bg-[#F5F2ED] text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
                }`}
              >
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>Mẫu Câu 5 Sao ({customPhrases.length})</span>
              </button>

              <button
                onClick={() => setContentSubTab("lessons")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  contentSubTab === "lessons"
                    ? "bg-[#A68966] text-[#181614]"
                    : "bg-[#F5F2ED] text-[#1A1A1A]/75 hover:text-[#1A1A1A]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Bài Học Mới ({customLessons.length})</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
                <input
                  type="text"
                  value={contentSearch}
                  onChange={(e) => setContentSearch(e.target.value)}
                  placeholder="Lọc nội dung tùy chỉnh..."
                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/12 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#A68966]"
                />
              </div>

              {contentSubTab === "dictionary" && (
                <button
                  onClick={() => {
                    setDictForm(EMPTY_DICT_FORM);
                    setIsDictEditingExisting(false);
                    setIsDictEditorOpen(true);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#181614] hover:bg-[#2b2723] text-[#F5F2ED] text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Thuật Ngữ</span>
                </button>
              )}

              {contentSubTab === "phrases" && (
                <button
                  onClick={() => {
                    setPhraseForm(EMPTY_PHRASE_FORM);
                    setIsPhraseEditingExisting(false);
                    setIsPhraseEditorOpen(true);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#181614] hover:bg-[#2b2723] text-[#F5F2ED] text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Mẫu Câu</span>
                </button>
              )}

              {contentSubTab === "lessons" && (
                <button
                  onClick={() => {
                    setLessonForm(EMPTY_LESSON_FORM);
                    setIsLessonEditingExisting(false);
                    setIsLessonEditorOpen(true);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#181614] hover:bg-[#2b2723] text-[#F5F2ED] text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Bài Học</span>
                </button>
              )}
            </div>
          </div>

          {/* Sub-tab 1A: Custom Dictionary Table */}
          {contentSubTab === "dictionary" && (
            <>
              {isDictEditorOpen && (
                <form
                  onSubmit={handleDictSubmit}
                  className="bg-[#FAF8F5] border border-[#1A1A1A]/12 rounded-xl p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1A1A]/10 pb-3">
                    <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                      {isDictEditingExisting
                        ? "Chỉnh sửa thuật ngữ đám mây"
                        : "Thêm thuật ngữ tam ngữ mới (EN · FR · VI)"}
                    </h3>
                    <div className="flex items-center gap-2">
                      {!isDictEditingExisting && (
                        <button
                          type="button"
                          onClick={() =>
                            setDictForm({
                              id: "",
                              englishTerm: "Canelé de Bordeaux",
                              vietnameseTerm: "Bánh nướng Canelé vỏ caramel nhân vani rượu rum",
                              frenchTerm: "Canelé bordelais à la vanille Bourbon",
                              phoneticIpa: "/ˌkæn.əˈleɪ də bɔːrˈdoʊ/",
                              frenchIpa: "/ka.nə.le bɔʁ.də.lɛ/",
                              partOfSpeech: "noun",
                              category: "Dining & Gastronomy",
                              vietnameseExplanation:
                                "Bánh ngọt cổ điển vùng Bordeaux nướng trong khuôn đồng phết sáp ong, tạo lớp vỏ ngoài giòn sẫm màu caramel và ruột mềm thơm hương vani Bourbon cùng rượu rum già.",
                              sampleSentenceEn:
                                "May I pair your double espresso with a freshly baked Canelé de Bordeaux with a crisp caramelized crust?",
                              sampleSentenceFr:
                                "Puis-je accompagner votre double expresso d'un canelé bordelais tiède à la croûte caramélisée ?",
                              sampleSentenceVi:
                                "Tôi xin phép dùng kèm tách espresso đúp của quý khách với một chiếc bánh Canelé vùng Bordeaux vỏ giòn caramel vừa ra lò nhé?",
                              luxuryHospitalityTip:
                                "Phục vụ bánh Canelé trong vòng 2 giờ sau khi ra khuôn để giữ độ giòn tương phản hoàn hảo với phần nhân custard mềm mịn.",
                              isEssentialFor5Star: true,
                              isPublished: true,
                            })
                          }
                          className="text-xs text-[#8e7454] underline hover:text-[#1A1A1A]"
                        >
                          Điền mẫu Pâtisserie / Café
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setIsDictEditorOpen(false)}
                        className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Thuật ngữ Tiếng Anh *
                      </label>
                      <input
                        required
                        maxLength={200}
                        value={dictForm.englishTerm}
                        onChange={(e) =>
                          setDictForm({ ...dictForm, englishTerm: e.target.value })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                        placeholder="e.g. Single-Origin Pour-Over"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Nghĩa Tiếng Việt *
                      </label>
                      <input
                        required
                        maxLength={250}
                        value={dictForm.vietnameseTerm}
                        onChange={(e) =>
                          setDictForm({
                            ...dictForm,
                            vietnameseTerm: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                        placeholder="e.g. Cà phê pha thủ công đơn vùng"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Thuật ngữ Tiếng Pháp
                      </label>
                      <input
                        maxLength={250}
                        value={dictForm.frenchTerm}
                        onChange={(e) =>
                          setDictForm({ ...dictForm, frenchTerm: e.target.value })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                        placeholder="e.g. Café filtre pure origine"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Chuyên đề (9 Chương) *
                      </label>
                      <select
                        value={dictForm.category}
                        onChange={(e) =>
                          setDictForm({
                            ...dictForm,
                            category: e.target.value as CustomDictionaryCategory,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      >
                        {TOURISM_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Từ loại
                      </label>
                      <select
                        value={dictForm.partOfSpeech}
                        onChange={(e) =>
                          setDictForm({
                            ...dictForm,
                            partOfSpeech: e.target.value as CustomPartOfSpeech,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      >
                        <option value="noun">noun</option>
                        <option value="verb">verb</option>
                        <option value="adjective">adjective</option>
                        <option value="phrase">phrase</option>
                        <option value="idiom">idiom</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Phiên âm IPA Anh
                      </label>
                      <input
                        maxLength={200}
                        value={dictForm.phoneticIpa}
                        onChange={(e) =>
                          setDictForm({ ...dictForm, phoneticIpa: e.target.value })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs font-mono"
                        placeholder="/ˌpɔːr ˈoʊ.vər/"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Phiên âm IPA Pháp
                      </label>
                      <input
                        maxLength={200}
                        value={dictForm.frenchIpa}
                        onChange={(e) =>
                          setDictForm({ ...dictForm, frenchIpa: e.target.value })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs font-mono"
                        placeholder="/ka.fe filtʁ/"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Giải thích nghiệp vụ chuyên sâu (Tiếng Việt) *
                    </label>
                    <textarea
                      required
                      rows={2}
                      maxLength={1200}
                      value={dictForm.vietnameseExplanation}
                      onChange={(e) =>
                        setDictForm({
                          ...dictForm,
                          vietnameseExplanation: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Câu thoại mẫu Tiếng Anh *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={dictForm.sampleSentenceEn}
                        onChange={(e) =>
                          setDictForm({
                            ...dictForm,
                            sampleSentenceEn: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Câu thoại mẫu Tiếng Pháp
                      </label>
                      <textarea
                        rows={2}
                        maxLength={600}
                        value={dictForm.sampleSentenceFr}
                        onChange={(e) =>
                          setDictForm({
                            ...dictForm,
                            sampleSentenceFr: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Dịch nghĩa câu mẫu Tiếng Việt *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={dictForm.sampleSentenceVi}
                        onChange={(e) =>
                          setDictForm({
                            ...dictForm,
                            sampleSentenceVi: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Lưu ý chuẩn 5 sao Forbes / Palace
                    </label>
                    <input
                      maxLength={600}
                      value={dictForm.luxuryHospitalityTip}
                      onChange={(e) =>
                        setDictForm({
                          ...dictForm,
                          luxuryHospitalityTip: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#1A1A1A]/10">
                    <div className="flex items-center gap-5 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dictForm.isEssentialFor5Star}
                          onChange={(e) =>
                            setDictForm({
                              ...dictForm,
                              isEssentialFor5Star: e.target.checked,
                            })
                          }
                        />
                        <span>Gắn chuẩn 5 Sao Forbes</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dictForm.isPublished}
                          onChange={(e) =>
                            setDictForm({
                              ...dictForm,
                              isPublished: e.target.checked,
                            })
                          }
                        />
                        <span>Xuất bản ngay cho học viên</span>
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsDictEditorOpen(false)}
                        className="px-4 py-2 rounded-lg text-xs text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingForm}
                        className="px-5 py-2 rounded-lg bg-[#181614] hover:bg-[#A68966] text-[#F5F2ED] hover:text-[#181614] text-xs font-semibold transition"
                      >
                        {isSavingForm ? "Đang lưu..." : "Lưu Thuật Ngữ"}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {filteredDict.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-[#1A1A1A]/15 rounded-xl">
                  <p className="text-sm font-serif font-bold text-[#1A1A1A]">
                    Chưa có thuật ngữ tùy chỉnh nào trên đám mây
                  </p>
                  <p className="text-xs text-[#1A1A1A]/60 max-w-md mx-auto">
                    Hệ thống hiện đã tích hợp sẵn {allDictionaryEntries.length}{" "}
                    thuật ngữ gốc. Mọi thuật ngữ bạn thêm tại đây sẽ đồng bộ tức
                    thì tới Từ điển A–Z, Sách đọc song ngữ và Thẻ lật của mọi học
                    viên.
                  </p>
                  <button
                    onClick={() => {
                      setDictForm(EMPTY_DICT_FORM);
                      setIsDictEditingExisting(false);
                      setIsDictEditorOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#A68966] text-[#181614] text-xs font-semibold"
                  >
                    Thêm thuật ngữ đầu tiên
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/60">
                        <th className="py-2.5 pr-4 font-semibold">Thuật ngữ (EN / FR)</th>
                        <th className="py-2.5 px-4 font-semibold">Nghĩa Tiếng Việt</th>
                        <th className="py-2.5 px-4 font-semibold">Chuyên đề</th>
                        <th className="py-2.5 px-4 font-semibold">Trạng thái</th>
                        <th className="py-2.5 pl-4 text-right font-semibold">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1A1A1A]/8">
                      {filteredDict.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAF8F5]">
                          <td className="py-3 pr-4">
                            <div className="font-serif font-bold text-sm text-[#1A1A1A]">
                              {item.englishTerm}
                            </div>
                            {item.frenchTerm && (
                              <div className="text-[11px] italic text-[#204a87]">
                                {item.frenchTerm}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 text-[#1A1A1A]/80">
                            {item.vietnameseTerm}
                          </td>
                          <td className="py-3 px-4 text-[#8e7454]">
                            {item.category}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={
                                item.isPublished
                                  ? "text-emerald-700 font-semibold"
                                  : "text-amber-700 font-medium"
                              }
                            >
                              {item.isPublished ? "Đã xuất bản" : "Bản nháp"}
                            </span>
                          </td>
                          <td className="py-3 pl-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setDictForm({
                                    id: item.id,
                                    englishTerm: item.englishTerm,
                                    vietnameseTerm: item.vietnameseTerm,
                                    frenchTerm: item.frenchTerm,
                                    phoneticIpa: item.phoneticIpa,
                                    frenchIpa: item.frenchIpa,
                                    partOfSpeech: item.partOfSpeech,
                                    category: item.category,
                                    vietnameseExplanation:
                                      item.vietnameseExplanation,
                                    sampleSentenceEn: item.sampleSentenceEn,
                                    sampleSentenceFr: item.sampleSentenceFr,
                                    sampleSentenceVi: item.sampleSentenceVi,
                                    luxuryHospitalityTip:
                                      item.luxuryHospitalityTip,
                                    isEssentialFor5Star:
                                      item.isEssentialFor5Star,
                                    isPublished: item.isPublished,
                                  });
                                  setIsDictEditingExisting(true);
                                  setIsDictEditorOpen(true);
                                }}
                                className="p-1.5 rounded-lg hover:bg-[#E8E4DB] text-[#1A1A1A]"
                                title="Chỉnh sửa"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {confirmDeleteId === item.id ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    onClick={async () => {
                                      await deleteCustomDictionaryEntry(item.id);
                                      setConfirmDeleteId(null);
                                      showNotice("success", "Đã xóa thuật ngữ.");
                                    }}
                                    className="px-2 py-1 rounded bg-rose-700 text-white text-[11px] font-semibold"
                                  >
                                    Xác nhận xóa
                                  </button>
                                  <button
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2 py-1 rounded bg-[#E8E4DB] text-[11px]"
                                  >
                                    Hủy
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700"
                                  title="Xóa"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          {/* Sub-tab 1B: Custom 5-Star Phrases */}
          {contentSubTab === "phrases" && (
            <>
              {isPhraseEditorOpen && (
                <form
                  onSubmit={handlePhraseSubmit}
                  className="bg-[#FAF8F5] border border-[#1A1A1A]/12 rounded-xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                    <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                      {isPhraseEditingExisting
                        ? "Chỉnh sửa mẫu câu 5 sao"
                        : "Thêm mẫu câu giao tiếp 5 sao mới"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsPhraseEditorOpen(false)}
                      className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Bộ phận *
                      </label>
                      <select
                        value={phraseForm.category}
                        onChange={(e) => {
                          const cat = e.target.value as PhraseCategory;
                          const label =
                            PHRASEBOOK_CATEGORIES.find((c) => c.id === cat)
                              ?.label || "Specialty Café & Pâtisserie";
                          setPhraseForm({
                            ...phraseForm,
                            category: cat,
                            categoryLabel: label,
                          });
                        }}
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      >
                        {PHRASEBOOK_CATEGORIES.filter((c) => c.id !== "all").map(
                          (c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Nhãn hiển thị chuyên mục *
                      </label>
                      <input
                        required
                        maxLength={120}
                        value={phraseForm.categoryLabel}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            categoryLabel: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Cụm từ vàng chuẩn 5 sao (Tiếng Anh) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={phraseForm.goldPhrase}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            goldPhrase: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Chuẩn Palace (Tiếng Pháp) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={phraseForm.goldPhraseFr}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            goldPhraseFr: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Câu thông tục cần tránh (EN) *
                      </label>
                      <input
                        required
                        maxLength={400}
                        value={phraseForm.casualToAvoid}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            casualToAvoid: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Câu thông tục cần tránh (FR)
                      </label>
                      <input
                        maxLength={400}
                        value={phraseForm.casualToAvoidFr}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            casualToAvoidFr: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Phiên âm IPA Pháp
                      </label>
                      <input
                        maxLength={300}
                        value={phraseForm.ipaFr}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            ipaFr: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Dịch nghĩa Tiếng Việt *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={phraseForm.vietnameseMeaning}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            vietnameseMeaning: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Bối cảnh sử dụng *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={400}
                        value={phraseForm.contextUsage}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            contextUsage: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Nghi thức phục vụ *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={500}
                        value={phraseForm.etiquetteTip}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            etiquetteTip: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A]/10">
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={phraseForm.isPublished}
                        onChange={(e) =>
                          setPhraseForm({
                            ...phraseForm,
                            isPublished: e.target.checked,
                          })
                        }
                      />
                      <span>Xuất bản ngay cho học viên</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPhraseEditorOpen(false)}
                        className="px-4 py-2 rounded-lg text-xs text-[#1A1A1A]/70"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingForm}
                        className="px-5 py-2 rounded-lg bg-[#181614] hover:bg-[#A68966] text-[#F5F2ED] hover:text-[#181614] text-xs font-semibold transition"
                      >
                        {isSavingForm ? "Đang lưu..." : "Lưu Mẫu Câu"}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {filteredPhrases.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-[#1A1A1A]/15 rounded-xl">
                  <p className="text-sm font-serif font-bold text-[#1A1A1A]">
                    Chưa có mẫu câu tùy chỉnh nào trên đám mây
                  </p>
                  <p className="text-xs text-[#1A1A1A]/60 max-w-md mx-auto">
                    Sổ tay hiện có {allPhraseEntries.length} mẫu câu chuẩn 5 sao
                    (bao gồm Fine Dining & Specialty Café). Bạn có thể bổ sung
                    mẫu câu mới cho nhà hàng hoặc khách sạn tại đây.
                  </p>
                  <button
                    onClick={() => {
                      setPhraseForm(EMPTY_PHRASE_FORM);
                      setIsPhraseEditingExisting(false);
                      setIsPhraseEditorOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#A68966] text-[#181614] text-xs font-semibold"
                  >
                    Thêm mẫu câu 5 sao
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredPhrases.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-[#1A1A1A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="text-xs text-[#8e7454] font-medium">
                          {p.categoryLabel} ·{" "}
                          <span
                            className={
                              p.isPublished
                                ? "text-emerald-700 font-semibold"
                                : "text-amber-700"
                            }
                          >
                            {p.isPublished ? "Đã xuất bản" : "Bản nháp"}
                          </span>
                        </div>
                        <div className="text-sm font-serif font-bold text-[#1A1A1A]">
                          "{p.goldPhrase}"
                        </div>
                        <div className="text-xs italic text-[#204a87]">
                          "{p.goldPhraseFr}"
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setPhraseForm({
                              id: p.id,
                              category: p.category,
                              categoryLabel: p.categoryLabel,
                              goldPhrase: p.goldPhrase,
                              goldPhraseFr: p.goldPhraseFr,
                              ipaFr: p.ipaFr,
                              casualToAvoid: p.casualToAvoid,
                              casualToAvoidFr: p.casualToAvoidFr,
                              vietnameseMeaning: p.vietnameseMeaning,
                              contextUsage: p.contextUsage,
                              etiquetteTip: p.etiquetteTip,
                              isPublished: p.isPublished,
                            });
                            setIsPhraseEditingExisting(true);
                            setIsPhraseEditorOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-[#E8E4DB]"
                          title="Sửa"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {confirmDeleteId === p.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={async () => {
                                await deleteCustomPhraseEntry(p.id);
                                setConfirmDeleteId(null);
                                showNotice("success", "Đã xóa mẫu câu.");
                              }}
                              className="px-2 py-1 rounded bg-rose-700 text-white text-[11px] font-semibold"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded bg-[#E8E4DB] text-[11px]"
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(p.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700"
                            title="Xóa"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Sub-tab 1C: Custom Lessons */}
          {contentSubTab === "lessons" && (
            <>
              {isLessonEditorOpen && (
                <form
                  onSubmit={handleLessonSubmit}
                  className="bg-[#FAF8F5] border border-[#1A1A1A]/12 rounded-xl p-5 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                    <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                      {isLessonEditingExisting
                        ? "Chỉnh sửa bài học đám mây"
                        : "Biên soạn bài học mới (Nhập môn / Văn hóa / Nâng cao)"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsLessonEditorOpen(false)}
                      className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Phân hệ bài học *
                      </label>
                      <select
                        value={lessonForm.track}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            track: e.target.value as CustomLessonTrack,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      >
                        <option value="worker_foundation">
                          Nhập môn cho người mới vào nghề (New Workers)
                        </option>
                        <option value="traveler_culture">
                          Cẩm nang văn hóa cho du khách (Traveler Culture)
                        </option>
                        <option value="upskilling_module">
                          Chuyên đề nâng cao 5 sao (Executive Upskilling)
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Bộ phận / Chủ đề *
                      </label>
                      <input
                        required
                        maxLength={80}
                        value={lessonForm.department}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            department: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                        placeholder="e.g. Specialty Café & Fine Dining"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Tiêu đề Tiếng Việt *
                      </label>
                      <input
                        required
                        maxLength={200}
                        value={lessonForm.titleVi}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            titleVi: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Tiêu đề Tiếng Anh *
                      </label>
                      <input
                        required
                        maxLength={200}
                        value={lessonForm.titleEn}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            titleEn: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Tiêu đề Tiếng Pháp *
                      </label>
                      <input
                        required
                        maxLength={200}
                        value={lessonForm.titleFr}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            titleFr: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Tóm tắt mục tiêu bài học (Tiếng Việt) *
                    </label>
                    <input
                      required
                      maxLength={300}
                      value={lessonForm.subtitleVi}
                      onChange={(e) =>
                        setLessonForm({
                          ...lessonForm,
                          subtitleVi: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                      Nguyên tắc cốt lõi & Nội dung hướng dẫn *
                    </label>
                    <textarea
                      required
                      rows={3}
                      maxLength={1500}
                      value={lessonForm.corePrincipleVi}
                      onChange={(e) =>
                        setLessonForm({
                          ...lessonForm,
                          corePrincipleVi: e.target.value,
                        })
                      }
                      className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Mẫu câu trọng tâm (EN) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={500}
                        value={lessonForm.keyPhraseEn}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            keyPhraseEn: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Mẫu câu trọng tâm (FR) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={500}
                        value={lessonForm.keyPhraseFr}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            keyPhraseFr: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                        Nghĩa Tiếng Việt *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={500}
                        value={lessonForm.keyPhraseVi}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            keyPhraseVi: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-emerald-800 mb-1">
                        Hành vi nên làm (Do's) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={lessonForm.doGuidelineVi}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            doGuidelineVi: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-rose-800 mb-1">
                        Điều cần tránh (Don'ts) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        maxLength={600}
                        value={lessonForm.dontGuidelineVi}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            dontGuidelineVi: e.target.value,
                          })
                        }
                        className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A]/10">
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={lessonForm.isPublished}
                        onChange={(e) =>
                          setLessonForm({
                            ...lessonForm,
                            isPublished: e.target.checked,
                          })
                        }
                      />
                      <span>Xuất bản ngay cho học viên</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsLessonEditorOpen(false)}
                        className="px-4 py-2 rounded-lg text-xs text-[#1A1A1A]/70"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingForm}
                        className="px-5 py-2 rounded-lg bg-[#181614] hover:bg-[#A68966] text-[#F5F2ED] hover:text-[#181614] text-xs font-semibold transition"
                      >
                        {isSavingForm ? "Đang lưu..." : "Lưu Bài Học"}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {filteredLessons.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-[#1A1A1A]/15 rounded-xl">
                  <p className="text-sm font-serif font-bold text-[#1A1A1A]">
                    Chưa có bài học bổ sung nào trên đám mây
                  </p>
                  <p className="text-xs text-[#1A1A1A]/60 max-w-md mx-auto">
                    Tạo bài học mới cho nhân sự mới vào nghề, cẩm nang du khách
                    hoặc chuyên đề nâng cao để xuất bản trực tiếp vào mục Nhập
                    Môn & Giáo Trình.
                  </p>
                  <button
                    onClick={() => {
                      setLessonForm(EMPTY_LESSON_FORM);
                      setIsLessonEditingExisting(false);
                      setIsLessonEditorOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#A68966] text-[#181614] text-xs font-semibold"
                  >
                    Biên soạn bài học mới
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLessons.map((l) => (
                    <div
                      key={l.id}
                      className="p-4 rounded-xl border border-[#1A1A1A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-xs text-[#8e7454] font-medium">
                          {l.track === "worker_foundation"
                            ? "Nhập môn người mới"
                            : l.track === "traveler_culture"
                            ? "Văn hóa du khách"
                            : "Chuyên đề nâng cao"}{" "}
                          · {l.department} ·{" "}
                          <span
                            className={
                              l.isPublished
                                ? "text-emerald-700 font-semibold"
                                : "text-amber-700"
                            }
                          >
                            {l.isPublished ? "Đã xuất bản" : "Bản nháp"}
                          </span>
                        </div>
                        <div className="text-sm font-serif font-bold text-[#1A1A1A]">
                          {l.titleVi}
                        </div>
                        <div className="text-xs italic text-[#1A1A1A]/65">
                          {l.titleEn} · {l.titleFr}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setLessonForm({
                              id: l.id,
                              track: l.track,
                              department: l.department,
                              titleEn: l.titleEn,
                              titleFr: l.titleFr,
                              titleVi: l.titleVi,
                              subtitleVi: l.subtitleVi,
                              corePrincipleVi: l.corePrincipleVi,
                              keyPhraseEn: l.keyPhraseEn,
                              keyPhraseFr: l.keyPhraseFr,
                              keyPhraseVi: l.keyPhraseVi,
                              doGuidelineVi: l.doGuidelineVi,
                              dontGuidelineVi: l.dontGuidelineVi,
                              isPublished: l.isPublished,
                            });
                            setIsLessonEditingExisting(true);
                            setIsLessonEditorOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-[#E8E4DB]"
                          title="Sửa"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {confirmDeleteId === l.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={async () => {
                                await deleteCustomLessonEntry(l.id);
                                setConfirmDeleteId(null);
                                showNotice("success", "Đã xóa bài học.");
                              }}
                              className="px-2 py-1 rounded bg-rose-700 text-white text-[11px] font-semibold"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded bg-[#E8E4DB] text-[11px]"
                            >
                              Hủy
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(l.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700"
                            title="Xóa"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* PILLAR 2: TRAINEE LEARNING ANALYTICS & QUIZ OVERVIEW */}
      {/* ========================================================= */}
      {section === "analytics" && (
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A]/10 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">
                Phân Tích Tiến Độ Học Viên & Điểm Trắc Nghiệm
              </h2>
              <p className="text-xs text-[#1A1A1A]/60">
                Tổng hợp trực tiếp từ hồ sơ học tập đám mây của toàn bộ người
                dùng đã đăng nhập.
              </p>
            </div>
            <button
              onClick={() => void loadAnalytics()}
              disabled={analyticsLoading}
              className="px-3.5 py-1.5 rounded-lg bg-[#F5F2ED] hover:bg-[#E8E4DB] text-xs font-semibold text-[#1A1A1A] flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${analyticsLoading ? "animate-spin" : ""}`}
              />
              <span>Làm mới số liệu</span>
            </button>
          </div>

          {/* 4 Analytics KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-[#FAF8F5] border border-[#1A1A1A]/8 rounded-xl p-4">
              <div className="text-xs text-[#1A1A1A]/60">Hồ Sơ Học Viên</div>
              <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
                {analyticsStats.totalLearners}
              </div>
            </div>
            <div className="bg-[#FAF8F5] border border-[#1A1A1A]/8 rounded-xl p-4">
              <div className="text-xs text-[#1A1A1A]/60">
                Tổng Bài Học Đã Hoàn Thành
              </div>
              <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
                {analyticsStats.totalLessonsCompleted}
              </div>
            </div>
            <div className="bg-[#FAF8F5] border border-[#1A1A1A]/8 rounded-xl p-4">
              <div className="text-xs text-[#1A1A1A]/60">
                Tổng Lượt Nộp Bài Quiz
              </div>
              <div className="text-2xl font-serif font-bold text-[#1A1A1A] tabular-nums mt-1">
                {analyticsStats.totalQuizAttempts}
              </div>
            </div>
            <div className="bg-[#FAF8F5] border border-[#1A1A1A]/8 rounded-xl p-4">
              <div className="text-xs text-[#1A1A1A]/60">
                Điểm Quiz Trung Bình Toàn Trường
              </div>
              <div className="text-2xl font-serif font-bold text-[#8e7454] tabular-nums mt-1">
                {analyticsStats.avgBestScore}%
              </div>
            </div>
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
              <input
                type="text"
                value={analyticsSearch}
                onChange={(e) => setAnalyticsSearch(e.target.value)}
                placeholder="Tìm theo tên học viên, khách sạn hoặc bộ phận..."
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/12 rounded-lg pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-[#A68966]"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#1A1A1A]/60">Sắp xếp theo:</span>
              <select
                value={analyticsSortBy}
                onChange={(e) =>
                  setAnalyticsSortBy(
                    e.target.value as "lessons" | "quizAvg" | "bookmarks"
                  )
                }
                className="bg-[#F5F2ED] border border-[#1A1A1A]/12 rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                <option value="lessons">Số bài hoàn thành</option>
                <option value="quizAvg">Điểm trắc nghiệm cao nhất</option>
                <option value="bookmarks">Số từ vựng đã lưu</option>
              </select>
            </div>
          </div>

          {analyticsLoading ? (
            <div className="py-12 text-center text-xs text-[#1A1A1A]/60">
              Đang tải dữ liệu phân tích học tập...
            </div>
          ) : sortedAnalyticsRows.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#1A1A1A]/60 border border-dashed border-[#1A1A1A]/15 rounded-xl">
              Chưa có dữ liệu học viên khớp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/60">
                    <th className="py-2.5 pr-4 font-semibold">Học viên</th>
                    <th className="py-2.5 px-4 font-semibold">Đơn vị / Bộ phận</th>
                    <th className="py-2.5 px-3 text-right font-semibold">
                      Từ đã lưu
                    </th>
                    <th className="py-2.5 px-3 text-right font-semibold">
                      Bài hoàn thành
                    </th>
                    <th className="py-2.5 px-3 text-right font-semibold">
                      Quiz Nhập Môn
                    </th>
                    <th className="py-2.5 px-3 text-right font-semibold">
                      Quiz Giáo Trình
                    </th>
                    <th className="py-2.5 pl-3 text-right font-semibold">
                      Lượt làm Quiz
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]/8">
                  {sortedAnalyticsRows.map((row) => (
                    <tr key={row.uid} className="hover:bg-[#FAF8F5]">
                      <td className="py-3 pr-4 font-serif font-bold text-sm text-[#1A1A1A]">
                        {row.displayName}
                      </td>
                      <td className="py-3 px-4 text-[#1A1A1A]/75">
                        <div>{row.hotelProperty}</div>
                        <div className="text-[11px] text-[#8e7454]">
                          {row.department}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {row.bookmarks?.length || 0}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold">
                        {row.completedLessonsCount || 0}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {row.foundationQuizBestScore || 0}%
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        {row.coursebookQuizBestScore || 0}%
                      </td>
                      <td className="py-3 pl-3 text-right font-mono tabular-nums text-[#1A1A1A]/70">
                        {row.quizzesAttemptedCount || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* PILLAR 3: USER DIRECTORY & ACCOUNT ACCESS CONTROL */}
      {/* ========================================================= */}
      {section === "users" && (
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A]/10 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">
                Danh Bạ Tài Khoản & Kiểm Soát Quyền Truy Cập
              </h2>
              <p className="text-xs text-[#1A1A1A]/60">
                Quản lý danh sách người dùng đã đăng ký bằng Google và tạm khóa
                hoặc khôi phục quyền truy cập khi cần thiết.
              </p>
            </div>
            <button
              onClick={() => void loadDirectory()}
              disabled={directoryLoading}
              className="px-3.5 py-1.5 rounded-lg bg-[#F5F2ED] hover:bg-[#E8E4DB] text-xs font-semibold text-[#1A1A1A] flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${directoryLoading ? "animate-spin" : ""}`}
              />
              <span>Tải lại danh bạ</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Tìm theo tên, email Google hoặc đơn vị..."
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/12 rounded-lg pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-[#A68966]"
              />
            </div>

            <div className="flex items-center gap-1 bg-[#F5F2ED] p-1 rounded-lg border border-[#1A1A1A]/10 self-start sm:self-center">
              {(["all", "active", "suspended"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setUserStatusFilter(st)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                    userStatusFilter === st
                      ? "bg-[#181614] text-[#F5F2ED]"
                      : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
                  }`}
                >
                  {st === "all"
                    ? `Tất cả (${directoryUsers.length})`
                    : st === "active"
                    ? "Đang hoạt động"
                    : "Đang tạm ngưng"}
                </button>
              ))}
            </div>
          </div>

          {directoryLoading ? (
            <div className="py-12 text-center text-xs text-[#1A1A1A]/60">
              Đang tải danh bạ người dùng...
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#1A1A1A]/60 border border-dashed border-[#1A1A1A]/15 rounded-xl">
              Không tìm thấy người dùng nào phù hợp.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/60">
                    <th className="py-2.5 pr-4 font-semibold">Họ tên & Email</th>
                    <th className="py-2.5 px-4 font-semibold">Đơn vị & Vai trò</th>
                    <th className="py-2.5 px-4 font-semibold">Phân quyền</th>
                    <th className="py-2.5 px-4 font-semibold">Hoạt động gần nhất</th>
                    <th className="py-2.5 px-4 font-semibold">Trạng thái</th>
                    <th className="py-2.5 pl-4 text-right font-semibold">
                      Kiểm soát truy cập
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]/8">
                  {filteredUsers.map((u) => {
                    const isProtectedAdmin =
                      u.accountRole === "admin" ||
                      u.email.toLowerCase() === ADMIN_EMAIL;

                    return (
                      <tr key={u.uid} className="hover:bg-[#FAF8F5]">
                        <td className="py-3 pr-4">
                          <div className="font-serif font-bold text-sm text-[#1A1A1A]">
                            {u.displayName}
                          </div>
                          <div className="font-mono text-[11px] text-[#1A1A1A]/65">
                            {u.email}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1A1A1A]/80">
                          <div>{u.hotelProperty}</div>
                          <div className="text-[11px] text-[#8e7454]">
                            {u.department} · {u.roleTitle}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={
                              isProtectedAdmin
                                ? "font-semibold text-[#8e7454]"
                                : "text-[#1A1A1A]/75"
                            }
                          >
                            {isProtectedAdmin
                              ? "Quản trị viên (Admin)"
                              : "Học viên (Learner)"}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums text-[11px] text-[#1A1A1A]/70">
                          {formatTimestamp(u.lastActiveAt)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={
                              u.status === "active"
                                ? "text-emerald-700 font-semibold"
                                : "text-rose-700 font-semibold"
                            }
                          >
                            {u.status === "active"
                              ? "Hoạt động"
                              : "Đã tạm khóa"}
                          </span>
                        </td>
                        <td className="py-3 pl-4 text-right">
                          {isProtectedAdmin ? (
                            <span className="text-[11px] text-[#1A1A1A]/45 italic">
                              Tài khoản quản trị gốc
                            </span>
                          ) : (
                            <button
                              onClick={() => void handleToggleUserStatus(u)}
                              disabled={statusUpdatingUid === u.uid}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1.5 cursor-pointer ${
                                u.status === "active"
                                  ? "bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200"
                                  : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200"
                              }`}
                            >
                              {u.status === "active" ? (
                                <>
                                  <UserX className="w-3.5 h-3.5" />
                                  <span>Tạm khóa</span>
                                </>
                              ) : (
                                <>
                                  <UserCheck className="w-3.5 h-3.5" />
                                  <span>Kích hoạt lại</span>
                                </>
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* PILLAR 4: GLOBAL ANNOUNCEMENTS */}
      {/* ========================================================= */}
      {section === "announcements" && (
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A]/10 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">
                Phát Sóng Thông Báo Học Viện Toàn Hệ Thống
              </h2>
              <p className="text-xs text-[#1A1A1A]/60">
                Thông báo đang bật sẽ xuất hiện ngay bên dưới thanh tiêu đề của
                tất cả học viên kèm nút điều hướng nhanh.
              </p>
            </div>
            <button
              onClick={() => {
                setAnnForm(EMPTY_ANNOUNCEMENT_FORM);
                setIsAnnEditingExisting(false);
                setIsAnnEditorOpen(true);
              }}
              className="px-4 py-2 rounded-lg bg-[#181614] hover:bg-[#2b2723] text-[#F5F2ED] text-xs font-semibold flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tạo Thông Báo Mới</span>
            </button>
          </div>

          {isAnnEditorOpen && (
            <form
              onSubmit={handleAnnSubmit}
              className="bg-[#FAF8F5] border border-[#1A1A1A]/12 rounded-xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                  {isAnnEditingExisting
                    ? "Chỉnh sửa thông báo"
                    : "Phát sóng thông báo mới tới học viên"}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAnnEditorOpen(false)}
                  className="p-1 text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                    Tiêu đề ngắn *
                  </label>
                  <input
                    required
                    maxLength={160}
                    value={annForm.title}
                    onChange={(e) =>
                      setAnnForm({ ...annForm, title: e.target.value })
                    }
                    placeholder="e.g. Chuyên đề Specialty Café mới"
                    className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                    Sắc thái thông báo
                  </label>
                  <select
                    value={annForm.tone}
                    onChange={(e) =>
                      setAnnForm({
                        ...annForm,
                        tone: e.target.value as AnnouncementTone,
                      })
                    }
                    className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                  >
                    <option value="curriculum">Học liệu mới (Curriculum)</option>
                    <option value="info">Thông tin chung (Info)</option>
                    <option value="urgent">Quan trọng / Khẩn (Urgent)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                    Mục đích điều hướng khi nhấn
                  </label>
                  <select
                    value={annForm.targetTab}
                    onChange={(e) =>
                      setAnnForm({
                        ...annForm,
                        targetTab: e.target.value as AnnouncementTargetTab,
                      })
                    }
                    className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                  >
                    <option value="dictionary">Từ Điển A–Z</option>
                    <option value="phrasebook">Sổ Tay Mẫu Câu 5 Sao</option>
                    <option value="foundation">Nhập Môn & Văn Hóa</option>
                    <option value="coursebook">Giáo Trình Nâng Cao</option>
                    <option value="reader">Đọc Sách Song Ngữ</option>
                    <option value="flashcards">Thẻ Lật Ghi Nhớ</option>
                    <option value="toc">Mục Lục 9 Chương</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1A1A] mb-1">
                  Nội dung thông báo *
                </label>
                <textarea
                  required
                  rows={2}
                  maxLength={600}
                  value={annForm.message}
                  onChange={(e) =>
                    setAnnForm({ ...annForm, message: e.target.value })
                  }
                  placeholder="e.g. Học viện vừa cập nhật chuyên đề Module 13: Nghệ thuật Barista, Pâtisserie Pháp & Michelin Gastronomy."
                  className="w-full bg-white border border-[#1A1A1A]/15 rounded-lg px-3 py-2 text-xs"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A]/10">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={annForm.isActive}
                    onChange={(e) =>
                      setAnnForm({ ...annForm, isActive: e.target.checked })
                    }
                  />
                  <span>Hiển thị ngay trên thanh thông báo học viên</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAnnEditorOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs text-[#1A1A1A]/70"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingForm}
                    className="px-5 py-2 rounded-lg bg-[#181614] hover:bg-[#A68966] text-[#F5F2ED] hover:text-[#181614] text-xs font-semibold transition"
                  >
                    {isSavingForm ? "Đang lưu..." : "Phát Thông Báo"}
                  </button>
                </div>
              </div>
            </form>
          )}

          {announcements.length === 0 ? (
            <div className="py-12 text-center space-y-3 border border-dashed border-[#1A1A1A]/15 rounded-xl">
              <p className="text-sm font-serif font-bold text-[#1A1A1A]">
                Chưa có bản tin thông báo nào
              </p>
              <p className="text-xs text-[#1A1A1A]/60 max-w-md mx-auto">
                Tạo thông báo để giới thiệu các chuyên đề mới (ví dụ: Specialty
                Café & Haute Gastronomy) hoặc lịch kiểm tra định kỳ cho toàn bộ
                học viên.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="p-4 rounded-xl border border-[#1A1A1A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="text-xs text-[#8e7454] font-medium">
                      {ann.tone === "urgent"
                        ? "Khẩn cấp"
                        : ann.tone === "curriculum"
                        ? "Học liệu mới"
                        : "Thông tin"}{" "}
                      · Điều hướng: {ann.targetTab} ·{" "}
                      <span
                        className={
                          ann.isActive
                            ? "text-emerald-700 font-semibold"
                            : "text-[#1A1A1A]/50"
                        }
                      >
                        {ann.isActive ? "Đang bật" : "Đã tắt"}
                      </span>
                    </div>
                    <div className="text-sm font-serif font-bold text-[#1A1A1A]">
                      {ann.title}
                    </div>
                    <div className="text-xs text-[#1A1A1A]/75">
                      {ann.message}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={async () => {
                        await saveAnnouncement(
                          {
                            id: ann.id,
                            title: ann.title,
                            message: ann.message,
                            tone: ann.tone,
                            targetTab: ann.targetTab,
                            isActive: !ann.isActive,
                          },
                          true
                        );
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#F5F2ED] hover:bg-[#E8E4DB] text-xs font-medium text-[#1A1A1A] flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{ann.isActive ? "Tạm ẩn" : "Bật hiển thị"}</span>
                    </button>
                    <button
                      onClick={() => {
                        setAnnForm({
                          id: ann.id,
                          title: ann.title,
                          message: ann.message,
                          tone: ann.tone,
                          targetTab: ann.targetTab,
                          isActive: ann.isActive,
                        });
                        setIsAnnEditingExisting(true);
                        setIsAnnEditorOpen(true);
                      }}
                      className="p-1.5 rounded-lg hover:bg-[#E8E4DB]"
                      title="Sửa"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    {confirmDeleteId === ann.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={async () => {
                            await deleteAnnouncement(ann.id);
                            setConfirmDeleteId(null);
                            showNotice("success", "Đã xóa thông báo.");
                          }}
                          className="px-2 py-1 rounded bg-rose-700 text-white text-[11px] font-semibold"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 rounded bg-[#E8E4DB] text-[11px]"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(ann.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700"
                        title="Xóa"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
