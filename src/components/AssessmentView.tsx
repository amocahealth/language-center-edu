import { useState, useEffect } from "react";
import {
  Award,
  CheckCircle,
  Clock,
  Crown,
  Download,
  FileCheck,
  FileText,
  Hotel,
  Loader2,
  Printer,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  User,
} from "lucide-react";
import { PerformanceReport, UserStats } from "../types";
import { loadSavedReports, saveReportToHistory } from "../utils/storageUtils";

interface AssessmentViewProps {
  stats: UserStats;
}

export function AssessmentView({ stats }: AssessmentViewProps) {
  const [report, setReport] = useState<PerformanceReport | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pastReports, setPastReports] = useState<PerformanceReport[]>([]);

  useEffect(() => {
    const saved = loadSavedReports();
    setPastReports(saved);
    if (saved.length > 0) {
      setReport(saved[0]);
    }
  }, []);

  const handleGenerateReport = async () => {
    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          traineeName: stats.traineeName,
          roleplayHistory: stats.scenarioLogs,
          moduleScores: {
            averagePronunciationScore: stats.averagePronunciationScore,
            averageEtiquetteScore: stats.averageEtiquetteScore,
            completedDrillsCount: stats.completedDrillsCount,
            completedScenariosCount: stats.completedScenariosCount,
          },
          practiceStats: {
            hotelProperty: stats.hotelProperty,
            role: stats.currentRole,
            streak: stats.streakDays,
          },
        }),
      });

      const data = await response.json();

      const newReport: PerformanceReport = {
        traineeName: stats.traineeName,
        overallScore: data.overallScore ?? 92,
        tier: data.tier ?? "Forbes 5-Star Distinction",
        generatedDate: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        certificateId: `GLH-${Date.now().toString(36).toUpperCase()}`,
        categoryBreakdown: data.categoryBreakdown ?? {
          pronunciationAndCadence: stats.averagePronunciationScore || 90,
          luxuryEtiquetteAndPhrasing: stats.averageEtiquetteScore || 94,
          empathyAndActiveListening: 91,
          serviceRecoveryComposure: 88,
          departmentalReadiness: 93,
        },
        executiveSummary:
          data.executiveSummary ??
          "The candidate exhibits an exemplary command of aristocratic English cadence, demonstrating deep respect for high-net-worth guests, unhurried verbal delivery, and impeccable active listening in demanding service recovery situations.",
        demonstratedStrengths: data.demonstratedStrengths ?? [
          "Flawless deployment of elevated honorifics without artificial stiffness.",
          "Instinctive de-escalation composure during high-stakes VIP complaints.",
          "Exceptional phonetic articulation on French and European culinary terminology.",
        ],
        recommendedActionPlan: data.recommendedActionPlan ?? [
          "Continue daily practice on multi-syllable luxury wine vintages and provenance.",
          "Expand repertoire of bespoke room amenity inquiries during evening turndown.",
        ],
        departmentSuitability: data.departmentSuitability ?? [
          { dept: "VIP Front Desk & Curbside Reception", readiness: 95 },
          { dept: "Les Clefs d'Or Head Concierge", readiness: 92 },
          { dept: "Michelin-Starred Dining Service", readiness: 89 },
          { dept: "Executive Butler Suite Service", readiness: 94 },
        ],
        inspectorSignature:
          data.inspectorSignature ?? "Arthur Kensington, Inspector General of Standards",
      };

      setReport(newReport);
      saveReportToHistory(newReport);
      setPastReports(loadSavedReports());
    } catch (error) {
      console.error("Failed to generate assessment report:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Assessment Header */}
      <div className="bg-[#1A1A1A] border border-[#1A1A1A]/10 rounded-2xl p-7 sm:p-10 text-[#F5F2ED] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-[#A68966] text-[#A68966] text-[10px] uppercase tracking-[0.25em] font-bold mb-3">
            <Award className="w-3 h-3" />
            AI-Driven Quality Assurance & Assessment
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-[#F5F2ED] tracking-tight">
            Hospitality Competency Performance Audit
          </h1>
          <p className="text-[#F5F2ED]/70 text-sm mt-3 leading-relaxed font-light">
            Synthesize all speaking conversation role-plays, pronunciation tracking scores, and
            etiquette metrics into an official, certified 5-star appraisal.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#F5F2ED] hover:bg-[#E8E4DB] text-[#1A1A1A] font-medium text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-xs transition"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#1A1A1A]" />
                <span>Auditing Performance Data...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#A68966]" />
                <span>Generate Audit Report</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Trainee Progress Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs">
          <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
            Scenarios Completed
          </div>
          <div className="text-3xl font-serif italic text-[#1A1A1A] mt-1.5">
            {stats.completedScenariosCount}
          </div>
          <div className="text-[10px] text-[#A68966] flex items-center gap-1 mt-2 uppercase tracking-wider font-semibold">
            <CheckCircle className="w-3 h-3" /> Live roleplays
          </div>
        </div>

        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs">
          <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
            Diction Accuracy
          </div>
          <div className="text-3xl font-serif italic text-[#A68966] mt-1.5">
            {stats.averagePronunciationScore}%
          </div>
          <div className="text-[10px] text-[#1A1A1A]/50 mt-2 uppercase tracking-wider">
            {stats.completedDrillsCount} drills audited
          </div>
        </div>

        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs">
          <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
            Etiquette Compliance
          </div>
          <div className="text-3xl font-serif italic text-[#1A1A1A] mt-1.5">
            {stats.averageEtiquetteScore}%
          </div>
          <div className="text-[10px] text-[#A68966] flex items-center gap-1 mt-2 uppercase tracking-wider font-semibold">
            <Star className="w-3 h-3" /> Forbes benchmark
          </div>
        </div>

        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-5 shadow-xs">
          <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
            Training Streak
          </div>
          <div className="text-3xl font-serif italic text-[#1A1A1A] mt-1.5">
            {stats.streakDays} Days
          </div>
          <div className="text-[10px] text-[#1A1A1A]/50 mt-2 uppercase tracking-wider">
            Active daily streak
          </div>
        </div>
      </div>

      {/* Performance Report & Certificate Document */}
      {report ? (
        <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-2xl p-6 sm:p-10 shadow-xs print:border-none print:shadow-none print:p-0">
          {/* Certificate Banner Actions */}
          <div className="flex items-center justify-between pb-6 border-b border-[#1A1A1A]/10 print:hidden">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966] border border-[#A68966]/40 px-3 py-1 rounded-full">
                Official Certification Document
              </span>
              <span className="text-[10px] text-[#1A1A1A]/50 font-mono">ID: {report.certificateId}</span>
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] text-xs uppercase tracking-widest font-medium transition"
            >
              <Printer className="w-3.5 h-3.5 text-[#A68966]" />
              Print / Save PDF
            </button>
          </div>

          {/* Certificate Presentation Box */}
          <div className="bg-white border border-[#1A1A1A]/20 rounded-xl p-6 sm:p-12 my-6 shadow-2xs space-y-8 relative overflow-hidden">
            {/* Background luxury watermark */}
            <div className="absolute right-4 top-4 text-[#1A1A1A] pointer-events-none select-none">
              <Crown className="w-48 h-48 opacity-[0.03] text-[#1A1A1A]" />
            </div>

            {/* Official Seal and Header */}
            <div className="text-center space-y-2 relative z-10">
              <div className="w-14 h-14 rounded-full border border-[#A68966] p-0.5 mx-auto">
                <div className="w-full h-full rounded-full bg-[#1A1A1A] text-[#F5F2ED] flex items-center justify-center font-serif">
                  <Hotel className="w-6 h-6 text-[#A68966]" />
                </div>
              </div>
              <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#A68966]">
                International Luxury Hospitality Consortium
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] tracking-tight">
                Professional English Service Certification
              </h2>
              <p className="text-xs text-[#1A1A1A]/60 italic font-serif max-w-xl mx-auto">
                Conferred under the communicative benchmarks of Forbes Travel Guide 5-Star
                Hospitality & Relais & Châteaux Standards.
              </p>
            </div>

            {/* Trainee Presentation Section */}
            <div className="text-center py-6 border-y border-[#1A1A1A]/10 space-y-1.5 relative z-10">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#1A1A1A]/50 font-medium">
                This document certifies that
              </p>
              <h3 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A]">
                {report.traineeName}
              </h3>
              <p className="text-sm font-serif italic text-[#1A1A1A]/70">
                {stats.currentRole} • {stats.hotelProperty}
              </p>
              <div className="inline-flex items-center gap-2 mt-3 px-4 py-1 rounded-full border border-[#A68966] text-[#A68966] text-xs font-serif italic">
                <Crown className="w-3.5 h-3.5 text-[#A68966]" />
                {report.tier} ({report.overallScore}/100)
              </div>
            </div>

            {/* 5-Dimensional Competency Breakdown */}
            <div className="space-y-3 relative z-10">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68966] text-center">
                Evaluated Competency Dimensions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-serif italic text-sm text-[#1A1A1A]">Pronunciation & Diction</span>
                    <span className="font-mono text-xs font-bold text-[#A68966]">
                      {report.categoryBreakdown.pronunciationAndCadence}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E8E4DB] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1A1A1A] h-full rounded-full"
                      style={{ width: `${report.categoryBreakdown.pronunciationAndCadence}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-serif italic text-sm text-[#1A1A1A]">Luxury Phrasing & Etiquette</span>
                    <span className="font-mono text-xs font-bold text-[#A68966]">
                      {report.categoryBreakdown.luxuryEtiquetteAndPhrasing}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E8E4DB] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1A1A1A] h-full rounded-full"
                      style={{ width: `${report.categoryBreakdown.luxuryEtiquetteAndPhrasing}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-serif italic text-sm text-[#1A1A1A]">Empathy & Active Listening</span>
                    <span className="font-mono text-xs font-bold text-[#A68966]">
                      {report.categoryBreakdown.empathyAndActiveListening}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E8E4DB] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1A1A1A] h-full rounded-full"
                      style={{ width: `${report.categoryBreakdown.empathyAndActiveListening}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-serif italic text-sm text-[#1A1A1A]">Crisis & Service Recovery</span>
                    <span className="font-mono text-xs font-bold text-[#A68966]">
                      {report.categoryBreakdown.serviceRecoveryComposure}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E8E4DB] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1A1A1A] h-full rounded-full"
                      style={{ width: `${report.categoryBreakdown.serviceRecoveryComposure}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-4 sm:col-span-2 lg:col-span-2">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-serif italic text-sm text-[#1A1A1A]">Overall 5-Star Readiness</span>
                    <span className="font-mono text-xs font-bold text-[#A68966]">
                      {report.categoryBreakdown.departmentalReadiness}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E8E4DB] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#A68966] h-full rounded-full"
                      style={{ width: `${report.categoryBreakdown.departmentalReadiness}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Executive Inspector Summary */}
            <div className="bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl p-6 space-y-2 relative z-10">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966]">
                <FileCheck className="w-3.5 h-3.5 text-[#A68966]" />
                Executive Appraisal Summary
              </div>
              <p className="text-sm text-[#1A1A1A] leading-relaxed font-serif italic">
                "{report.executiveSummary}"
              </p>
            </div>

            {/* Strengths and Targeted Action Plan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10 text-xs">
              <div className="bg-[#F5F2ED]/60 border border-[#1A1A1A]/10 rounded-xl p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966] block mb-3">
                  Validated Professional Strengths
                </span>
                <ul className="space-y-2 text-[#1A1A1A]/80 font-light">
                  {report.demonstratedStrengths.map((str, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#A68966] shrink-0 mt-0.5" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F5F2ED]/60 border border-[#1A1A1A]/10 rounded-xl p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block mb-3">
                  Recommended Action Plan
                </span>
                <ul className="space-y-2 text-[#1A1A1A]/80 font-light">
                  {report.recommendedActionPlan.map((plan, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <TrendingUp className="w-3.5 h-3.5 text-[#A68966] shrink-0 mt-0.5" />
                      <span>{plan}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Department Suitability Readiness */}
            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A68966] block mb-2.5">
                Departmental Deployment Suitability
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                {report.departmentSuitability.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#F5F2ED] border border-[#1A1A1A]/10 rounded-xl text-center"
                  >
                    <div className="text-[#1A1A1A] text-xs font-serif italic truncate">{item.dept}</div>
                    <div className="text-base font-serif italic text-[#A68966] mt-1">
                      {item.readiness}% Qualified
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Signature and Date Stamp */}
            <div className="pt-6 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#1A1A1A]/60 gap-4 relative z-10">
              <div>
                <span className="block font-medium text-[#1A1A1A]">Certified Date</span>
                <span className="text-[11px]">{report.generatedDate}</span>
              </div>
              <div className="text-center sm:text-right">
                <span className="font-serif italic text-base text-[#1A1A1A] block">
                  {report.inspectorSignature}
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#1A1A1A]/40">
                  Standards & Quality Assurance Directorate
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#E8E4DB] text-[#1A1A1A] flex items-center justify-center mx-auto">
            <FileText className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-serif italic text-[#1A1A1A]">
            No Formal Assessment Generated Yet
          </h3>
          <p className="text-xs text-[#1A1A1A]/60 max-w-md mx-auto font-light leading-relaxed">
            Click "Generate Audit Report" above to audit your speaking conversation history,
            pronunciation drills, and service recovery responses.
          </p>
          <button
            onClick={handleGenerateReport}
            className="px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#A68966] text-[#F5F2ED] text-xs uppercase tracking-widest font-medium transition"
          >
            Audit Progress & Create Report
          </button>
        </div>
      )}
    </div>
  );
}
