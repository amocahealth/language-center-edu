import React, { Component, ReactNode } from "react";
import { AlertTriangle, LogOut, RotateCcw } from "lucide-react";
import { signOut } from "firebase/auth";
import {
  auth,
  FIREBASE_PROJECT_ID,
  FIRESTORE_DATABASE_ID,
  FirestoreErrorInfo,
} from "../lib/firebase";

interface FirestoreErrorBoundaryProps {
  children: ReactNode;
}

interface FirestoreErrorBoundaryState {
  hasError: boolean;
  rawMessage: string;
  parsedInfo: FirestoreErrorInfo | null;
}

export class FirestoreErrorBoundary extends Component<
  FirestoreErrorBoundaryProps,
  FirestoreErrorBoundaryState
> {
  public state: FirestoreErrorBoundaryState = {
    hasError: false,
    rawMessage: "",
    parsedInfo: null,
  };

  static getDerivedStateFromError(error: unknown): FirestoreErrorBoundaryState {
    const rawMessage = error instanceof Error ? error.message : String(error);
    let parsedInfo: FirestoreErrorInfo | null = null;
    try {
      const candidate = JSON.parse(rawMessage);
      if (candidate && typeof candidate === "object" && "operationType" in candidate) {
        parsedInfo = candidate as FirestoreErrorInfo;
      }
    } catch {
      parsedInfo = null;
    }
    return {
      hasError: true,
      rawMessage,
      parsedInfo,
    };
  }

  handleRetry = () => {
    this.setState({ hasError: false, rawMessage: "", parsedInfo: null });
  };

  handleSignOutAndReset = async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore sign-out error
    }
    this.setState({ hasError: false, rawMessage: "", parsedInfo: null });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const displayError = this.state.parsedInfo?.error || this.state.rawMessage;
    const isQuotaExceeded =
      displayError.includes("Quota exceeded") ||
      displayError.includes("Free daily");

    const upgradeUrl = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data?openUpgradeDialog=true`;

    return (
      <div className="min-h-screen bg-[#181614] text-[#F5F2ED] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#221F1C] border border-[#A68966]/40 rounded-2xl p-8 space-y-5">
          <div className="flex items-center gap-3 text-[#CBB292]">
            <AlertTriangle className="w-6 h-6 text-[#A68966] shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#A68966] font-semibold">
                {isQuotaExceeded ? "Cloud Database Quota Notice" : "Cloud Sync Notice"}
              </div>
              <h2 className="text-xl font-serif font-bold text-[#F5F2ED]">
                {isQuotaExceeded
                  ? "Hạn mức dữ liệu đám mây trong ngày đã tạm đầy"
                  : "Không thể hoàn tất đồng bộ dữ liệu"}
              </h2>
            </div>
          </div>

          <p className="text-sm text-[#F5F2ED]/80 leading-relaxed">
            {isQuotaExceeded
              ? "Hạn mức miễn phí hàng ngày của Firestore sẽ tự động đặt lại vào nửa đêm giờ Pacific (PT). Bạn có thể xem chi tiết hạn mức gói Spark Enterprise hoặc nâng cấp dự án nếu cần."
              : "Phiên làm việc gặp gián đoạn quyền truy cập hoặc kết nối cơ sở dữ liệu. Vui lòng thử tải lại hoặc đăng nhập lại tài khoản Google."}
          </p>

          <div className="bg-[#181614] border border-[#F5F2ED]/10 rounded-xl p-3.5 text-xs font-mono text-[#F5F2ED]/70 break-words">
            {displayError}
          </div>

          {isQuotaExceeded && (
            <div className="text-xs text-[#CBB292] space-y-1">
              <a
                href={upgradeUrl}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-white block"
              >
                Mở bảng điều khiển nâng cấp Firestore của dự án
              </a>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#F5F2ED]/10">
            <button
              onClick={this.handleSignOutAndReset}
              className="px-4 py-2 rounded-xl border border-[#F5F2ED]/20 text-xs font-medium text-[#F5F2ED]/80 hover:text-white hover:bg-white/5 transition flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng xuất</span>
            </button>
            <button
              onClick={this.handleRetry}
              className="px-5 py-2 rounded-xl bg-[#A68966] hover:bg-[#8e7454] text-[#181614] text-xs font-semibold transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Thử lại</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
