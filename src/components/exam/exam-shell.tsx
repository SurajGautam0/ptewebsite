import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Clock3, Flame, HelpCircle, RotateCcw, Sparkles, Star, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatClock } from "@/lib/utils";
import type { QuestionTypeId, Skill } from "@/lib/pte/types";

export function ExamShell({
  typeName,
  itemLabel,
  status,
  remaining,
  total,
  onNext,
  nextLabel = "Next",
  nextDisabled,
  skill,
  typeId,
  examMode = false,
  onToggleExamMode,
  children,
}: {
  typeName: string;
  itemLabel: string;
  status: string;
  remaining: number;
  total: number;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  skill: Skill;
  typeId: QuestionTypeId;
  examMode?: boolean;
  onToggleExamMode?: () => void;
  children: React.ReactNode;
}) {
  const ratio = total > 0 ? remaining / total : 0;
  const isRecording = status.toLowerCase().includes("recording");
  const isPrep = status.toLowerCase().includes("prep") || status.toLowerCase().includes("start");

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4F6F9] text-slate-800">
      {/* SurajPTE Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-xs">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              to="/practice/$skill/$type"
              params={{ skill, type: typeId }}
              className="flex size-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Exit Practice"
            >
              <X className="size-4" />
            </Link>

            <div className="flex items-center gap-2">
              <span className="rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]">
                SurajPTE
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">
                  {typeName}
                </p>
                <p className="text-[11px] font-medium text-slate-400">{itemLabel}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Mode toggle */}
            {onToggleExamMode ? (
              <button
                type="button"
                onClick={onToggleExamMode}
                className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-white sm:flex"
              >
                <span className={examMode ? "font-bold text-orange-600" : "font-bold text-[#00B074]"}>
                  {examMode ? "Exam Mode (Strict)" : "Practice Mode (AI)"}
                </span>
              </button>
            ) : null}

            {/* Timer */}
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-slate-700 sm:text-sm">
              <Clock3 className={remaining <= 5 ? "size-3.5 text-rose-500 animate-pulse" : "size-3.5 text-slate-400"} />
              <span className={remaining <= 5 ? "text-rose-600 font-bold" : ""}>
                {formatClock(remaining)}
              </span>
            </div>

            <Button
              size="sm"
              className="bg-[#00B074] hover:bg-[#009B66] text-white font-semibold"
              onClick={onNext}
              disabled={nextDisabled}
            >
              {nextLabel}
            </Button>
          </div>
        </div>

        {/* Dynamic SurajPTE Timer Progress Line */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="exam-progress h-full transition-[transform] duration-200 ease-linear"
            style={{
              transform: `scaleX(${ratio})`,
              backgroundColor: isRecording ? "#EF4444" : isPrep ? "#00B074" : "#FF9800",
            }}
          />
        </div>
      </header>

      {/* Subheader Status Indicator */}
      <div className="border-b border-slate-200 bg-white px-3 py-2 text-xs sm:px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isRecording ? (
              <span className="flex items-center gap-1.5 font-bold text-rose-600">
                <span className="size-2 rounded-full bg-rose-600 animate-ping" />
                Recording in progress — Speak clearly into the microphone
              </span>
            ) : isPrep ? (
              <span className="font-semibold text-[#00B074] flex items-center gap-1.5">
                <Clock3 className="size-3.5" />
                Preparation time: Recording will begin automatically
              </span>
            ) : (
              <span className="font-semibold text-slate-600">{status}</span>
            )}
          </div>
          <p className="font-mono text-xs tabular-nums text-slate-500 sm:hidden">
            {formatClock(remaining)}
          </p>
        </div>
      </div>

      {/* Question Content Container */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-3 py-4 sm:px-4 sm:py-6">
        <div className="flex-1 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          {children}
        </div>
      </main>
    </div>
  );
}

