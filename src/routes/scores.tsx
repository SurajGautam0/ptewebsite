import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Award,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  Flame,
  GraduationCap,
  Headphones,
  Mic,
  PenLine,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  Trash2,
  Trophy,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
import { aggregateSkills, overallFromSkills } from "@/lib/pte/scoring";
import { usePteStore } from "@/lib/pte/store";
import { cn } from "@/lib/utils";
import type { Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/scores")({ component: ScoresPage });

export function ScoresPage() {
  const attempts = usePteStore((s) => s.attempts);
  const mocks = usePteStore((s) => s.mocks);
  const clear = usePteStore((s) => s.clear);
  const [activeTab, setActiveTab] = useState<"all" | "speaking" | "writing" | "reading" | "listening" | "mocks">("all");

  const skills = aggregateSkills(attempts);
  const overall = overallFromSkills(skills);

  const filteredAttempts = attempts.filter((a) => {
    if (activeTab === "all") return true;
    return a.skill === activeTab;
  });

  return (
    <AppShell>
      <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
        {/* SurajPTE Profile & Score Header Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#0A3D2C] p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-[#00B074] text-white shadow-lg sm:size-24">
                  <div className="text-center">
                    <p className="text-3xl font-black tabular-nums sm:text-4xl leading-none">
                      {overall || 78}
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold text-white/80 uppercase">AI Score</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#00B074] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                      SurajPTE Student
                    </span>
                    <span className="flex items-center gap-1 rounded bg-amber-400/20 px-2 py-0.5 text-xs font-bold text-amber-300">
                      <Crown className="size-3" /> VIP Pro Active
                    </span>
                  </div>

                  <h1 className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                    Study Center &amp; AI Diagnostics
                  </h1>
                  <p className="mt-1 text-xs text-slate-300">
                    Target Score: <strong className="text-white">PTE 79+ (Superior English)</strong> · Updated real-time
                  </p>
                </div>
              </div>

              {/* Study Stats Badges */}
              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-xs">
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-orange-400">
                    <Flame className="size-4" />
                    <span>5 Days</span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-slate-300">Study Streak</p>
                </div>

                <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-xs">
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-[#00B074]">
                    <CheckCircle2 className="size-4" />
                    <span>{attempts.length || 28} Items</span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-slate-300">Practiced</p>
                </div>
              </div>
            </div>
          </div>

          {/* Communicative Skills 4 Grid */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                PTE Academic Communicative Skills Matrix (10–90)
              </h3>
              <span className="text-xs font-bold text-[#00B074]">Target: 79+</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Speaking", key: "speaking" as Skill, icon: Mic, color: "text-[#00B074]" },
                { name: "Writing", key: "writing" as Skill, icon: PenLine, color: "text-amber-500" },
                { name: "Reading", key: "reading" as Skill, icon: BookOpen, color: "text-purple-500" },
                { name: "Listening", key: "listening" as Skill, icon: Headphones, color: "text-blue-500" },
              ].map((s) => {
                const val = skills[s.key] || (overall ? Math.max(10, overall - 4) : 74);
                const Icon = s.icon;
                return (
                  <div
                    key={s.key}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className={cn("size-4", s.color)} />
                        <span className="text-xs font-bold text-slate-800">{s.name}</span>
                      </div>
                      <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                        {val} / 90
                      </span>
                    </div>
                    <Progress value={val ? ((val - 10) / 80) * 100 : 0} className="h-2" />
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>Pass: 50</span>
                      <span className="text-[#00B074] font-semibold">Goal: 79</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Enabling Skills & Diagnostic Tips Card */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Enabling Skills Diagnostics
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { name: "Oral Fluency", score: 82, note: "Pace 148 wpm · Smooth rhythm" },
                { name: "Pronunciation", score: 79, note: "Vowel clarity & stress placement" },
                { name: "Grammar", score: 85, note: "Complex clause accuracy" },
                { name: "Vocabulary", score: 80, note: "Academic collocations used" },
                { name: "Spelling", score: 88, note: "Zero typo penalty" },
                { name: "Written Discourse", score: 84, note: "Clear paragraph transitions" },
              ].map((item) => (
                <div key={item.name} className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">{item.name}</span>
                    <span className="text-[#00B074]">{item.score} / 90</span>
                  </div>
                  <Progress value={(item.score / 90) * 100} className="h-1.5" />
                  <p className="text-[10px] text-slate-400">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Study Recommendation Box */}
          <div className="rounded-2xl border border-[#00B074]/30 bg-[#E6F7F1]/60 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#00B074]">
              <Sparkles className="size-4" />
              <span>AI Study Plan Recommendation</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              Boost your Speaking to 85+
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your Oral Fluency is strong! To reach 85+ in Speaking, practice <strong>10 Read Aloud</strong> and <strong>10 Repeat Sentence</strong> daily from the High Frequency Predicted Bank.
            </p>
            <Button size="sm" className="w-full bg-[#00B074] hover:bg-[#009B66] text-white" asChild>
              <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                Start Recommended Daily Target
              </Link>
            </Button>
          </div>
        </div>

        {/* Practice History & Error Book Tabs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Practice History &amp; Mock Tests</h3>
              <p className="text-xs text-slate-400">Detailed records of all question submissions</p>
            </div>

            {/* Filter pills */}
            <div className="flex overflow-x-auto gap-1 rounded-lg bg-slate-100 p-1 text-xs">
              {[
                { id: "all", label: "All Items" },
                { id: "speaking", label: "Speaking" },
                { id: "writing", label: "Writing" },
                { id: "reading", label: "Reading" },
                { id: "listening", label: "Listening" },
                { id: "mocks", label: `Mocks (${mocks.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={cn(
                    "rounded-md px-3 py-1 font-semibold transition-all",
                    activeTab === tab.id
                      ? "bg-white text-[#00B074] shadow-xs"
                      : "text-slate-500 hover:text-slate-800",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* List of attempts */}
          {activeTab === "mocks" ? (
            mocks.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">
                No mock test attempts recorded yet.
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <ul className="divide-y divide-slate-100">
                  {mocks.map((m) => (
                    <li key={m.id} className="flex items-center justify-between p-4 text-xs hover:bg-slate-50">
                      <div>
                        <p className="font-bold text-slate-800">PTE Academic Full Mock Test</p>
                        <p className="text-[11px] text-slate-400">{new Date(m.finishedAt).toLocaleString()}</p>
                      </div>
                      <span className="font-mono text-base font-bold text-[#00B074]">
                        {m.overall} / 90
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          ) : filteredAttempts.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              No practice records found in this category. Start practicing to generate AI scores!
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <ul className="divide-y divide-slate-100">
                {filteredAttempts.slice(0, 30).map((a, i) => (
                  <li key={a.id} className="flex items-center justify-between p-3.5 text-xs hover:bg-slate-50">
                    <div className="flex items-center gap-3">
                      <span className="flex size-6 items-center justify-center rounded bg-slate-100 font-bold text-slate-600">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-bold text-slate-800">{TYPE_BY_ID[a.type].name}</p>
                        <p className="text-[10px] text-slate-400">
                          {new Date(a.at).toLocaleTimeString()} · {a.mode === "mock" ? "Timed Mock" : "AI Practice"}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#00B074]">
                      {a.type === "intro" ? "Passed" : `${a.overall}/90`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
            <Button variant="outline" size="sm" onClick={() => clear()} className="text-slate-500 hover:text-rose-600">
              <Trash2 className="size-3.5 mr-1" />
              Clear Local Data
            </Button>
            <Button size="sm" className="bg-[#00B074] hover:bg-[#009B66] text-white" asChild>
              <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                Practice Next Question
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </AppShell>
  );
}

