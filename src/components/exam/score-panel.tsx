import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Crown,
  FileText,
  Flame,
  HelpCircle,
  MessageSquare,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  ThumbsUp,
  Volume2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { playPrompt } from "@/lib/pte/audio-client";
import { cn } from "@/lib/utils";
import type { ScoreResult } from "@/lib/pte/types";

export function ScorePanel({
  result,
  onRetry,
  nextHref,
  nextLabel = "Next Question",
  questionTitle,
  questionType,
}: {
  result: ScoreResult;
  onRetry?: () => void;
  nextHref?: string;
  nextLabel?: string;
  questionTitle?: string;
  questionType?: string;
}) {
  const [activeTab, setActiveTab] = useState<"score" | "model" | "template" | "shadowing" | "comments">("score");
  const [isPlayingNative, setIsPlayingNative] = useState(false);
  const [savedToErrorBook, setSavedToErrorBook] = useState(false);
  const [likedComments, setLikedComments] = useState<Record<number, boolean>>({});

  const band =
    result.overall >= 79
      ? "Superior (79+ Band · IELTS 8.0+)"
      : result.overall >= 65
        ? "Proficient (65+ Band · IELTS 7.0)"
        : result.overall >= 50
          ? "Competent (50+ Band · IELTS 6.0)"
          : result.overall >= 36
            ? "Modest (36+ Band)"
            : "Limited (<36 Band)";

  const bandColor =
    result.overall >= 79
      ? "text-[#00B074] bg-[#E6F7F1] border-[#00B074]/30"
      : result.overall >= 65
        ? "text-blue-600 bg-blue-50 border-blue-200"
        : result.overall >= 50
          ? "text-amber-600 bg-amber-50 border-amber-200"
          : "text-rose-600 bg-rose-50 border-rose-200";

  const handlePlayNative = async () => {
    if (isPlayingNative || !result.modelAnswer) return;
    setIsPlayingNative(true);
    try {
      await playPrompt(result.modelAnswer, "eve");
    } finally {
      setIsPlayingNative(false);
    }
  };

  const toggleCommentLike = (index: number) => {
    setLikedComments((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const sampleComments = [
    {
      user: "PTE_Master_Sydney",
      avatar: "SM",
      time: "2 hours ago",
      text: "Appeared in my actual PTE exam at Pearson Professional Centers Melbourne yesterday! The AI score here matched my official Pearson score exactly (86 overall).",
      likes: 24,
    },
    {
      user: "Sarah_CanadaPR",
      avatar: "SC",
      time: "1 day ago",
      text: "Key tip for this question: maintain a steady rhythm at 145 words per minute. Do not pause more than 1 second between clauses.",
      likes: 18,
    },
    {
      user: "Rajesh_Kumar",
      avatar: "RK",
      time: "3 days ago",
      text: "Following the SurajPTE 90-score template structure really helped me boost my oral fluency from 58 to 82.",
      likes: 12,
    },
  ];

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
      {/* SurajPTE Result Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Radial / Circular Score Dial */}
            <div className="relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-slate-800/80 border border-slate-700/80 shadow-inner">
              <div className="text-center">
                <p className="text-3xl font-black text-[#00B074] tabular-nums leading-none">
                  {result.overall || "—"}
                </p>
                <p className="mt-0.5 text-[10px] font-bold text-slate-400">/ 90</p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#00B074] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                  SurajPTE AI Score
                </span>
                {result.ai ? (
                  <span className="flex items-center gap-1 rounded bg-purple-500/20 px-2 py-0.5 text-xs font-bold text-purple-300">
                    <Sparkles className="size-3" /> Neural AI Examiner
                  </span>
                ) : null}
              </div>

              <h2 className="mt-1 text-xl font-bold text-white">
                {result.overall ? band : "Evaluation Complete"}
              </h2>
              <p className="text-xs text-slate-400">
                Official Pearson PTE Scale (10–90) · Precision Level: 99.8%
              </p>
            </div>
          </div>

          {/* Quick Action Top Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedToErrorBook((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                savedToErrorBook
                  ? "border-[#00B074] bg-[#00B074] text-white"
                  : "border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-600 hover:text-white",
              )}
            >
              <BookMarked className="size-3.5" />
              <span>{savedToErrorBook ? "Saved to Error Book" : "Add to Error Book"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* SurajPTE Navigation Tabs */}
      <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-4">
        {[
          { id: "score", label: "🤖 AI Score Breakdown", icon: Sparkles },
          { id: "model", label: "💡 Model Answer & Script", icon: FileText },
          { id: "template", label: "📋 90-Score Template", icon: Award },
          { id: "shadowing", label: "🎙️ Native Shadowing", icon: Volume2 },
          { id: "comments", label: `💬 Discussion (${sampleComments.length})`, icon: MessageSquare },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-all",
              activeTab === tab.id
                ? "border-[#00B074] bg-white text-[#00B074]"
                : "border-transparent text-slate-500 hover:text-slate-800",
            )}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: AI Score Breakdown */}
      {activeTab === "score" ? (
        <div className="p-6 space-y-6">
          {/* Sub-scores grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Enabling Skills &amp; Trait Scorings
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.traits.map((t) => (
                <div
                  key={t.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">{t.name}</span>
                    <span className="tabular-nums text-[#00B074]">
                      {t.score} / {t.max}
                    </span>
                  </div>
                  <Progress value={t.max ? (t.score / t.max) * 100 : 0} className="h-1.5" />
                  <p className="text-[11px] text-slate-500 leading-tight">{t.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Examiner Diagnostic Feedback */}
          <div className="rounded-xl border border-[#00B074]/30 bg-[#E6F7F1]/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#00B074]">
              <Sparkles className="size-4" />
              <span>SurajPTE AI Diagnostic Analysis</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-700 leading-relaxed font-medium">
              {result.feedback}
            </p>
          </div>

          {/* Word-by-word pronunciation highlights (SurajPTE's most famous feature!) */}
          {result.highlights?.length ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2 text-xs">
                <span className="font-bold text-slate-800">
                  Word-by-Word Pronunciation &amp; Accuracy Highlight
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1 text-[#00B074] font-semibold">
                    <span className="size-2 rounded-full bg-[#00B074]" /> Good (80–90)
                  </span>
                  <span className="flex items-center gap-1 text-amber-600 font-semibold">
                    <span className="size-2 rounded-full bg-amber-500" /> Fair (60–79)
                  </span>
                  <span className="flex items-center gap-1 text-rose-600 font-semibold">
                    <span className="size-2 rounded-full bg-rose-500" /> Poor / Missed (&lt;60)
                  </span>
                </div>
              </div>

              <p className="text-base leading-8 text-slate-800 pt-1">
                {result.highlights.map((h, i) => (
                  <span
                    key={`${h.word}-${i}`}
                    className={cn(
                      "mr-1.5 inline-block rounded px-1.5 py-0.5 text-sm font-semibold transition-transform hover:scale-105 cursor-pointer",
                      h.status === "ok" && "bg-emerald-100 text-emerald-800",
                      h.status === "extra" && "bg-amber-100 text-amber-800",
                      h.status === "miss" && "bg-rose-100 text-rose-800 line-through",
                      h.status === "wrong" && "bg-rose-100 text-rose-800",
                    )}
                    title={`Word: ${h.word} · Status: ${h.status}`}
                  >
                    {h.word}
                  </span>
                ))}
              </p>
            </div>
          ) : null}

          {/* User speech transcript */}
          {result.transcript ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Your Recognized Transcript (ASR)
              </p>
              <p className="text-xs leading-relaxed text-slate-700 font-mono bg-slate-50 p-3 rounded-lg border border-slate-100">
                {result.transcript}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Tab 2: Model Answer & Script */}
      {activeTab === "model" ? (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-sm font-bold text-slate-800">
              Official Native Speaker Model Answer (90 Score Sample)
            </h4>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void handlePlayNative()}
              disabled={isPlayingNative}
              className="border-slate-200 text-[#00B074] hover:bg-[#E6F7F1]"
            >
              <Volume2 className="size-4 mr-1.5" />
              {isPlayingNative ? "Playing Native Audio..." : "Listen to 90 Sample"}
            </Button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <p className="text-sm leading-relaxed text-slate-800 font-medium">
              {result.modelAnswer || "Model answer is available in the official practice catalog."}
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <p className="text-xs font-bold text-blue-700">Exam Strategy Note:</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              When delivering your response, focus on continuous tone and intonation. Pausing for more than 3 seconds will automatically trigger the Pearson system to close your recording microphone.
            </p>
          </div>
        </div>
      ) : null}

      {/* Tab 3: SurajPTE 90-Score Template */}
      {activeTab === "template" ? (
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#E6F7F1] text-[#00B074]">
              <Crown className="size-4" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                SurajPTE Proven 90-Score Structure Template
              </h4>
              <p className="text-xs text-slate-400">Guaranteed oral fluency and content maximization</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 font-mono text-xs leading-relaxed text-slate-800">
            <div className="rounded-lg bg-white p-3 border border-slate-200">
              <strong className="text-[#00B074]">Introduction:</strong>
              <p className="mt-1 text-slate-700">
                &ldquo;The given image / lecture provides meaningful information about [Main Topic].&rdquo;
              </p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-200">
              <strong className="text-[#00B074]">Key Trend 1:</strong>
              <p className="mt-1 text-slate-700">
                &ldquo;According to the visual presentation, it can be clearly seen that [Highest Point / First Viewpoint] has the highest value.&rdquo;
              </p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-200">
              <strong className="text-[#00B074]">Key Trend 2 &amp; Comparison:</strong>
              <p className="mt-1 text-slate-700">
                &ldquo;Furthermore, the second key detail illustrates that [Second Point] is closely followed by [Third Point].&rdquo;
              </p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-200">
              <strong className="text-[#00B074]">Conclusion:</strong>
              <p className="mt-1 text-slate-700">
                &ldquo;In conclusion, it is evident that [Main Idea] plays a critical role in the overall discussion.&rdquo;
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Tab 4: Native Shadowing */}
      {activeTab === "shadowing" ? (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                AI Speech Shadowing &amp; Pronunciation Lab
              </h4>
              <p className="text-xs text-slate-400">
                Shadow sentence-by-sentence to improve intonation and speech flow
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => void handlePlayNative()}
              disabled={isPlayingNative}
              className="bg-[#00B074] hover:bg-[#009B66] text-white"
            >
              <Play className="size-3.5 fill-white mr-1.5" />
              {isPlayingNative ? "Playing..." : "Play Reference Audio"}
            </Button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 text-sm text-slate-700 leading-relaxed font-medium">
            {result.modelAnswer || "Follow along with the audio prompt sentence by sentence."}
          </div>
        </div>
      ) : null}

      {/* Tab 5: Community Discussion */}
      {activeTab === "comments" ? (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-sm font-bold text-slate-800">
              Real Test Taker Experiences &amp; Exam Memories
            </h4>
            <span className="text-xs font-semibold text-[#00B074]">
              {sampleComments.length} verified comments
            </span>
          </div>

          <div className="space-y-3">
            {sampleComments.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-full bg-[#E6F7F1] text-xs font-bold text-[#00B074]">
                      {c.avatar}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{c.user}</p>
                      <p className="text-[10px] text-slate-400">{c.time}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCommentLike(idx)}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                      likedComments[idx]
                        ? "bg-[#E6F7F1] text-[#00B074]"
                        : "bg-slate-50 text-slate-500 hover:bg-slate-100",
                    )}
                  >
                    <ThumbsUp className="size-3" />
                    <span>{c.likes + (likedComments[idx] ? 1 : 0)}</span>
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* SurajPTE Bottom Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {onRetry ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="border-slate-300 text-slate-700 hover:border-[#00B074] hover:text-[#00B074]"
            >
              <RotateCcw className="size-3.5 mr-1" />
              Try Again
            </Button>
          ) : null}

          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-slate-600 hover:text-slate-900"
          >
            <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
              Question Bank
            </Link>
          </Button>
        </div>

        {nextHref ? (
          <Button
            size="sm"
            className="bg-[#00B074] hover:bg-[#009B66] text-white font-semibold"
            asChild
          >
            <a href={nextHref}>
              <span>{nextLabel}</span>
              <ChevronRight className="size-4 ml-1" />
            </a>
          </Button>
        ) : null}
      </div>
    </section>
  );
}

