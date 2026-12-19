import { PerformanceReport, PronunciationResult, UserStats, ChatMessage } from "../types";

const STORAGE_KEY = "luxury_hospitality_staff_stats_v1";

const DEFAULT_STATS: UserStats = {
  traineeName: "Elena Rostova",
  hotelProperty: "The Grand Belmond Palace",
  currentRole: "VIP Concierge & Frontline Ambassador",
  streakDays: 4,
  completedDrillsCount: 6,
  completedScenariosCount: 3,
  averagePronunciationScore: 92,
  averageEtiquetteScore: 94,
  drillHistory: {},
  scenarioLogs: {},
};

export function loadUserStats(): UserStats {
  if (typeof window === "undefined") return DEFAULT_STATS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    return { ...DEFAULT_STATS, ...JSON.parse(raw) };
  } catch (err) {
    console.error("Failed to parse user stats:", err);
    return DEFAULT_STATS;
  }
}

export function saveUserStats(stats: UserStats): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (err) {
    console.error("Failed to save user stats:", err);
  }
}

export function recordDrillResult(drillId: string, result: PronunciationResult): UserStats {
  const current = loadUserStats();
  const updatedHistory = { ...current.drillHistory, [drillId]: result };

  const allScores = Object.values(updatedHistory).map((r) => r.accuracyScore);
  const avg = Math.round(allScores.reduce((a, b) => a + b, 0) / (allScores.length || 1));

  const updated: UserStats = {
    ...current,
    drillHistory: updatedHistory,
    completedDrillsCount: Object.keys(updatedHistory).length,
    averagePronunciationScore: avg,
  };

  saveUserStats(updated);
  return updated;
}

export function recordScenarioLog(scenarioId: string, messages: ChatMessage[]): UserStats {
  const current = loadUserStats();
  const updatedLogs = { ...current.scenarioLogs, [scenarioId]: messages };

  const etiquetteScores: number[] = [];
  Object.values(updatedLogs).forEach((msgs) => {
    msgs.forEach((m) => {
      if (m.feedback?.etiquetteScore) {
        etiquetteScores.push(m.feedback.etiquetteScore);
      }
    });
  });

  const avgEtiquette = etiquetteScores.length
    ? Math.round(etiquetteScores.reduce((a, b) => a + b, 0) / etiquetteScores.length)
    : current.averageEtiquetteScore;

  const updated: UserStats = {
    ...current,
    scenarioLogs: updatedLogs,
    completedScenariosCount: Object.keys(updatedLogs).length,
    averageEtiquetteScore: avgEtiquette,
  };

  saveUserStats(updated);
  return updated;
}

const REPORT_STORAGE_KEY = "luxury_hospitality_saved_reports_v1";

export function loadSavedReports(): PerformanceReport[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REPORT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveReportToHistory(report: PerformanceReport): void {
  if (typeof window === "undefined") return;
  try {
    const list = loadSavedReports();
    list.unshift(report);
    localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(list.slice(0, 10)));
  } catch (e) {
    console.error("Failed to save report history:", e);
  }
}
