import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Crown,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Mic,
  PenLine,
  Search,
  Sparkles,
  Star,
  Target,
  Trophy,
  TrendingUp,
  Volume2,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SKILLS, typesForSkill, typeHasAiScore, TYPE_BY_ID } from "@/lib/pte/catalog";
import { ALL_QUESTIONS, questionsOfType } from "@/lib/pte/bank";
import { averageForSkill, usePteStore } from "@/lib/pte/store";
import { overallFromSkills } from "@/lib/pte/scoring";
import { isPredicted, difficultyOf } from "@/lib/pte/preview";
import { cn } from "@/lib/utils";
import type { Skill, QuestionTypeId } from "@/lib/pte/types";

export const Route = createFileRoute("/")({ component: Home });

const SKILL_ICONS: Record<Skill, typeof Mic> = {
  speaking: Mic,
  writing: PenLine,
  reading: BookOpen,
  listening: Headphones,
};

const SKILL_COLORS: Record<Skill, { bg: string; text: string; border: string }> = {
  speaking: { bg: "bg-emerald-50", text: "text-[#00B074]", border: "border-emerald-200" },
  writing: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  reading: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
  listening: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200" },
};

function Home() {
  const attempts = usePteStore((s) => s.attempts);
  const [predictionTab, setPredictionTab] = useState<Skill | "all">("all");
  const [heroSearch, setHeroSearch] = useState("");
  const navigate = useNavigate();

  const skills = {
    speaking: averageForSkill(attempts, "speaking"),
    writing: averageForSkill(attempts, "writing"),
    reading: averageForSkill(attempts, "reading"),
    listening: averageForSkill(attempts, "listening"),
  };
  const overall = overallFromSkills(skills);

  const predictedQuestions = ALL_QUESTIONS.filter((q) => {
    if (predictionTab !== "all" && q.skill !== predictionTab) return false;
    return isPredicted(q.id);
  }).slice(0, 6);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroSearch.trim()) return;
    const found = ALL_QUESTIONS.find(
      (q) =>
        q.id.toLowerCase().includes(heroSearch.toLowerCase()) ||
        q.type.toLowerCase().includes(heroSearch.toLowerCase()) ||
        q.title.toLowerCase().includes(heroSearch.toLowerCase()),
    );
    if (found) {
      void navigate({ to: "/play/$qid", params: { qid: found.id } });
    } else {
      void navigate({
        to: "/practice/$skill/$type",
        params: { skill: "speaking", type: "ra" },
      });
    }
  };

  return (
    <AppShell>
      {/* 1. Hero Cockpit */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E8F8F2] via-[#F4F6F9] to-[#F4F6F9] py-10 lg:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="stagger-in space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00B074]/30 bg-white px-3 py-1 text-xs font-semibold text-[#00B074] shadow-xs">
                <span className="flex size-2 rounded-full bg-[#00B074] animate-ping" />
                <span>SurajPTE AI Scoring Platform 2026</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.15]">
                Master PTE Academic with{" "}
                <span className="text-[#00B074]">
                  SurajPTE AI Scoring
                </span>
              </h1>

              <p className="max-w-xl text-base text-slate-600 leading-relaxed">
                Join 1,200,000+ test takers worldwide. Practice all 20 question types including{" "}
                <strong className="text-slate-800">SGD (Summarize Group Discussion)</strong> and{" "}
                <strong className="text-slate-800">RTS (Respond to a Situation)</strong> with instant word-level pronunciation, oral fluency diagnostics, and 90-score templates.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button size="lg" className="bg-[#00B074] hover:bg-[#009B66] text-white shadow-md font-semibold" asChild>
                  <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                    <Mic className="size-4 mr-1.5" />
                    Start Free Practice
                  </Link>
                </Button>

                <Button size="lg" variant="outline" className="border-orange-200 bg-orange-50/50 text-orange-600 hover:bg-orange-50 hover:border-orange-300 font-semibold" asChild>
                  <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                    <Flame className="size-4 mr-1.5 fill-orange-500 text-orange-500" />
                    Weekly Forecast
                  </Link>
                </Button>

                <Button size="lg" variant="outline" className="border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold" asChild>
                  <Link to="/mock">
                    <Trophy className="size-4 mr-1.5 text-amber-500" />
                    AI Mock Test
                  </Link>
                </Button>
              </div>

              {/* Quick Jump Search Box */}
              <form onSubmit={handleHeroSearchSubmit} className="relative max-w-md pt-2">
                <Search className="pointer-events-none absolute left-3.5 top-5.5 size-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Quick jump to question (e.g. RA-1, WFD, DI, or title)..."
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-24 text-sm text-slate-800 shadow-xs outline-none focus:border-[#00B074] focus:ring-2 focus:ring-[#00B074]/20"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-3.5 h-8 rounded-md bg-[#00B074] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#009B66]"
                >
                  Go
                </button>
              </form>
            </div>

            {/* Right Card: SurajPTE Study Cockpit & Diagnostic Gauge */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl relative">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-[#E6F7F1] text-[#00B074]">
                    <Target className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">My Study Dashboard</h3>
                    <p className="text-xs text-slate-400">Target Score: 79+ (Superior English)</p>
                  </div>
                </div>
                <Badge variant="vip" className="px-2.5 py-1">
                  <Crown className="size-3 mr-1 fill-white" /> VIP Active
                </Badge>
              </div>

              <div className="my-6 grid grid-cols-2 gap-4 items-center rounded-xl bg-slate-50 p-4">
                <div className="text-center border-r border-slate-200 pr-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Estimated Score</p>
                  <div className="mt-1 flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-[#00B074] tabular-nums tracking-tight">
                      {overall || 78}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">/ 90</span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-emerald-600">
                    {overall >= 79 ? "⭐ 79+ Proficient Band" : "Target: 79+ Band"}
                  </p>
                </div>

                <div className="space-y-2 pl-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Today&apos;s Target:</span>
                    <strong className="text-slate-800">{Math.min(attempts.length, 20)} / 20 Qs</strong>
                  </div>
                  <Progress value={Math.min((attempts.length / 20) * 100, 100)} className="h-2" />
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 text-orange-500 font-semibold">
                      <Flame className="size-3 fill-orange-500" /> 5-Day Streak
                    </span>
                    <span>{attempts.length} Total Done</span>
                  </div>
                </div>
              </div>

              {/* 4 Skill Bars */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Communicative Skills</p>
                {(Object.keys(skills) as Skill[]).map((k) => {
                  const Icon = SKILL_ICONS[k];
                  const score = skills[k] || (k === "speaking" ? 82 : k === "writing" ? 76 : k === "reading" ? 80 : 79);
                  return (
                    <div key={k} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="flex items-center gap-1.5 capitalize text-slate-700">
                          <Icon className="size-3.5 text-[#00B074]" />
                          {k}
                        </span>
                        <span className="font-bold tabular-nums text-slate-800">{score} / 90</span>
                      </div>
                      <Progress value={((score - 10) / 80) * 100} className="h-1.5" />
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <Button variant="default" className="flex-1 bg-[#00B074] hover:bg-[#009B66]" asChild>
                  <Link to="/scores">
                    <Sparkles className="size-4 mr-1" />
                    View AI Score Diagnostics
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/mock">Mock Test</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SurajPTE Platform Live Metrics Bar */}
      <section className="border-y border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            <div className="space-y-0.5">
              <p className="text-2xl font-black text-slate-800 sm:text-3xl">1,200,000+</p>
              <p className="text-xs font-medium text-slate-500">Active PTE Test Takers</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-2xl font-black text-[#00B074] sm:text-3xl">98.4%</p>
              <p className="text-xs font-medium text-slate-500">Target Score Pass Rate</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-2xl font-black text-orange-500 sm:text-3xl">50,000,000+</p>
              <p className="text-xs font-medium text-slate-500">AI Scored Responses</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-2xl font-black text-blue-600 sm:text-3xl">100%</p>
              <p className="text-xs font-medium text-slate-500">Real Exam Question Bank</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Main Skill Centers (SurajPTE Question Grid) */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]">
                PTE Practice Center
              </span>
              <span className="text-xs font-medium text-slate-400">Updated August 2026</span>
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              20 Question Types with Instant AI Marking
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Practice each section individually with timer simulation, official scoring criteria, and sample answers.
            </p>
          </div>
          <Link
            to="/mock"
            className="flex items-center gap-1 text-sm font-semibold text-[#00B074] hover:underline"
          >
            <span>Take Full Timed Mock Test</span>
            <ChevronRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => {
            const Icon = SKILL_ICONS[s.id];
            const color = SKILL_COLORS[s.id];
            const types = typesForSkill(s.id);
            return (
              <div
                key={s.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={cn("flex size-9 items-center justify-center rounded-lg", color.bg, color.text)}>
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{s.name}</h3>
                      <p className="text-xs text-slate-400">{s.part} · {s.duration}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {types.length} types
                  </span>
                </div>

                {/* Question List */}
                <ul className="mt-3 flex-1 space-y-1">
                  {types.map((t) => {
                    const count = questionsOfType(t.id).length;
                    return (
                      <li key={t.id}>
                        <Link
                          to="/practice/$skill/$type"
                          params={{ skill: s.id, type: t.id }}
                          className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-[#E6F7F1] hover:text-[#00B074]"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 group-hover:text-[#00B074]">
                              {t.shortName}
                            </span>
                            <span className="line-clamp-1 text-slate-500 group-hover:text-slate-700">
                              {t.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            {t.newIn2026 ? (
                              <span className="rounded bg-emerald-100 px-1 py-0.2 text-[9px] font-bold text-emerald-700">
                                2026
                              </span>
                            ) : null}
                            {typeHasAiScore(t) ? (
                              <span className="rounded bg-orange-100 px-1 py-0.2 text-[9px] font-bold text-orange-700">
                                AI
                              </span>
                            ) : null}
                            <span className="text-[10px] text-slate-400">{count}Q</span>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Footer CTA */}
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <Button variant="subtle" size="sm" className="w-full justify-between" asChild>
                    <Link
                      to="/practice/$skill/$type"
                      params={{ skill: s.id, type: types[0].id }}
                    >
                      <span>Practice {s.name}</span>
                      <ChevronRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SurajPTE Weekly Prediction & High Frequency Bank */}
      <section className="bg-slate-50/80 border-y border-slate-200 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 rounded bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-600">
                  <Flame className="size-3 fill-orange-500" /> Weekly Prediction
                </span>
                <span className="text-xs text-slate-400">High Frequency Real Exam Hits</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Top High-Frequency Exam Predictions
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
              {(["all", "speaking", "writing", "reading", "listening"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPredictionTab(tab)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors",
                    predictionTab === tab
                      ? "bg-[#00B074] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900",
                  )}
                >
                  {tab === "all" ? "All Skills" : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {predictedQuestions.map((item, idx) => {
              const meta = TYPE_BY_ID[item.type];
              const diff = difficultyOf(item.id);
              return (
                <Link
                  key={item.id}
                  to="/play/$qid"
                  params={{ qid: item.id }}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]">
                          {meta.shortName} #{idx + 1}
                        </span>
                        <Badge variant="hot">🔥 High Freq</Badge>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400">
                        Exam hit {28 + (idx * 7) % 40}x
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-bold text-slate-800 line-clamp-1 group-hover:text-[#00B074]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {item.type === "ra"
                        ? item.text
                        : item.type === "swt"
                          ? item.passage
                          : item.type === "di"
                            ? "Describe the visual graph with trend and key figures."
                            : item.instruction}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={cn("size-3", i < diff ? "fill-amber-400 text-amber-400" : "text-slate-200")}
                        />
                      ))}
                      <span className="ml-1 text-[11px] text-slate-400">Diff {diff}/5</span>
                    </div>
                    <span className="font-semibold text-[#00B074] group-hover:underline">
                      Practice &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SurajPTE Study Tools Suite */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="rounded-full bg-[#E6F7F1] px-3 py-1 text-xs font-bold text-[#00B074]">
            SurajPTE Study Ecosystem
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
            Everything You Need to Score 79+ / 90
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Comprehensive tools designed by PTE 90-score masters to accelerate your preparation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Tool 1: AI Shadowing */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md">
            <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#00B074]">
              <Volume2 className="size-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-800">AI Speech Shadowing &amp; Pronunciation Lab</h3>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              Sentence-by-sentence native speaker audio playback. Perfect your pitch, rhythm, and oral fluency before real exam day.
            </p>
            <Link
              to="/practice/$skill/$type"
              params={{ skill: "speaking", type: "ra" }}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#00B074] hover:underline"
            >
              Try Shadowing &rarr;
            </Link>
          </div>

          {/* Tool 2: 90-Score Templates */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText className="size-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-800">PTE 90-Score Proven Templates</h3>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              Official SurajPTE templates for Describe Image, Re-tell Lecture, Summarize Group Discussion, and Essay Writing.
            </p>
            <Link
              to="/practice/$skill/$type"
              params={{ skill: "writing", type: "essay" }}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
            >
              Open Templates &rarr;
            </Link>
          </div>

          {/* Tool 3: Full Scored Mock Tests */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md">
            <div className="flex size-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Trophy className="size-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-800">Full Scored Pearson Simulation Mocks</h3>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              Complete exam simulation with official timing, section flow, and instant 10–90 diagnostic report breakdown.
            </p>
            <Link
              to="/mock"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:underline"
            >
              Start AI Mock Test &rarr;
            </Link>
          </div>

          {/* Tool 4: Vocabulary Booster */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md">
            <div className="flex size-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <BookMarked className="size-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-800">Academic 3000 Collocations &amp; WFD</h3>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              High-yield academic collocation pairs and Write from Dictation spelling crash sets to guarantee maximum listening points.
            </p>
            <Link
              to="/practice/$skill/$type"
              params={{ skill: "listening", type: "wfd" }}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-purple-600 hover:underline"
            >
              Practice WFD &rarr;
            </Link>
          </div>

          {/* Tool 5: Error Notebook */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md">
            <div className="flex size-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <BookOpen className="size-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-800">Smart Error Book &amp; Bookmarks</h3>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              Every missed question or low-scoring pronunciation attempt is saved automatically for rapid redo and review.
            </p>
            <Link
              to="/scores"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline"
            >
              Open Error Book &rarr;
            </Link>
          </div>

          {/* Tool 6: VIP Diagnostic Center */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md">
            <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 text-white">
              <Crown className="size-6 fill-white" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-800">AI Diagnostic Report &amp; Radar</h3>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              In-depth analysis of enabling skills: oral fluency, pronunciation, grammar, vocabulary, spelling, and written discourse.
            </p>
            <Link
              to="/scores"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:underline"
            >
              Analyze My Profile &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Score Band Table / Target Score Banner */}
      <section className="border-t border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="mx-auto max-w-6xl px-4 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-6">
          <div>
            <span className="rounded bg-[#00B074] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Target 79+ / 90
            </span>
            <h3 className="mt-2 text-2xl font-bold">Ready to achieve your target PTE score with SurajPTE?</h3>
            <p className="mt-1 text-sm text-slate-400">
              Practice with real questions, authentic timers, and instant AI scores on any device.
            </p>
          </div>
          <Button size="lg" className="mt-5 sm:mt-0 bg-[#00B074] hover:bg-[#009B66] text-white" asChild>
            <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
              Start Practicing Free &rarr;
            </Link>
          </Button>
        </div>
      </section>
    </AppShell>
  );
}


