import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  Flame,
  GraduationCap,
  Headphones,
  Mic,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { ExamPlayer, type PlayerSubmit } from "@/components/exam/exam-player";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { buildMockQueue } from "@/lib/pte/bank";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
import { gradeSubmission } from "@/lib/pte/grade";
import { aggregateSkills, overallFromSkills } from "@/lib/pte/scoring";
import { usePteStore } from "@/lib/pte/store";
import { cn } from "@/lib/utils";
import type { Attempt, Skill } from "@/lib/pte/types";
import { uid } from "@/lib/utils";

export const Route = createFileRoute("/mock")({ component: MockTest });

const MOCK_PACKS = [
  {
    id: "mock-aug-2026",
    title: "August 2026 New Pattern AI Mock Test",
    badge: "Official 2026",
    badgeVariant: "new" as const,
    desc: "Includes all latest August 2026 tasks: Summarize Group Discussion (SGD) and Respond to a Situation (RTS). Full Pearson timing.",
    questions: 23,
    time: "~2 Hours",
    difficulty: "Official Real Exam Standard",
  },
  {
    id: "mock-a",
    title: "SurajPTE Scored Academic Mock Test A",
    badge: "High Hit Rate 🔥",
    badgeVariant: "hot" as const,
    desc: "Curated from highest frequency Pearson exam questions in Melbourne and Sydney centers over the past 30 days.",
    questions: 23,
    time: "~2 Hours",
    difficulty: "Medium / Advanced",
  },
  {
    id: "mock-b",
    title: "SurajPTE Scored Academic Mock Test B",
    badge: "Target 79+ / 90",
    badgeVariant: "vip" as const,
    desc: "Designed for candidates aiming for Superior English band (PTE 79+). Challenging Reading & Writing blanks.",
    questions: 23,
    time: "~2 Hours",
    difficulty: "Advanced",
  },
  {
    id: "mock-speaking",
    title: "Sectional Mock: Speaking & Writing Sprint",
    badge: "Sectional",
    badgeVariant: "real" as const,
    desc: "Intensive 45-minute sprint covering Read Aloud, Repeat Sentence, Describe Image, RTS, SGD, and Essay.",
    questions: 15,
    time: "45 Mins",
    difficulty: "All Levels",
  },
];

function MockTest() {
  const queue = useMemo(() => buildMockQueue(), []);
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const [selectedMock, setSelectedMock] = useState(MOCK_PACKS[0].id);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [busy, setBusy] = useState(false);
  const logMock = usePteStore((s) => s.logMock);
  const [doneAt, setDoneAt] = useState<number | null>(null);
  const startedAt = useMemo(() => Date.now(), [started]);

  const question = queue[idx];
  const finished = started && (doneAt != null || idx >= queue.length);

  const submit = async (payload: PlayerSubmit) => {
    if (!question || busy) return;
    setBusy(true);
    const scored = await gradeSubmission(question, payload);
    const attempt: Attempt = {
      id: uid(),
      qid: question.id,
      type: question.type,
      skill: question.skill,
      overall: scored.overall,
      traits: scored.traits,
      skills: scored.skills,
      at: Date.now(),
      mode: "mock",
    };
    const nextAttempts = [...attempts, attempt];
    setAttempts(nextAttempts);
    setBusy(false);
    if (idx + 1 >= queue.length) {
      const skills = aggregateSkills(nextAttempts);
      const overall = overallFromSkills(skills);
      const finishedAt = Date.now();
      setDoneAt(finishedAt);
      logMock({
        id: uid(),
        startedAt,
        finishedAt,
        overall,
        skills,
        attempts: nextAttempts,
      });
    } else {
      setIdx((i) => i + 1);
    }
  };

  if (!started) {
    return (
      <AppShell>
        <main className="mx-auto max-w-5xl px-4 py-10 space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#E6F7F1] px-2.5 py-0.5 text-xs font-bold text-[#00B074]">
                  SurajPTE Mock Test Center
                </span>
                <span className="text-xs font-medium text-slate-400">Pearson Simulation Engine</span>
              </div>
              <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
                PTE Academic Full Scored AI Mock Tests
              </h1>
              <p className="mt-1 text-sm text-slate-500 max-w-2xl">
                Experience exact Pearson test environment conditions with official timers, authentic question sequencing, and comprehensive 10–90 diagnostic score report.
              </p>
            </div>

            <Button
              size="lg"
              className="bg-[#00B074] hover:bg-[#009B66] text-white font-bold shadow-md"
              onClick={() => setStarted(true)}
            >
              <Play className="size-4 fill-white mr-1.5" />
              Begin Timed Test
            </Button>
          </div>

          {/* Available Mock Tests Cards */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">Choose a Mock Test</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {MOCK_PACKS.map((pack) => {
                const selected = selectedMock === pack.id;
                return (
                  <div
                    key={pack.id}
                    onClick={() => setSelectedMock(pack.id)}
                    className={cn(
                      "cursor-pointer rounded-xl border p-5 transition-all shadow-xs",
                      selected
                        ? "border-[#00B074] bg-[#E6F7F1]/50 ring-2 ring-[#00B074]/30"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={pack.badgeVariant}>{pack.badge}</Badge>
                      <span className="text-xs font-semibold text-slate-400">{pack.time}</span>
                    </div>

                    <h4 className="mt-3 text-base font-bold text-slate-900">{pack.title}</h4>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">{pack.desc}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <span className="font-semibold text-slate-600">
                        {pack.questions} Official Items
                      </span>
                      <span className="font-bold text-[#00B074]">
                        {selected ? "Selected ✓" : "Select & Start"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Exam Order Info */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Exam Part Structure &amp; Official Rules
            </h3>
            <div className="grid gap-4 sm:grid-cols-3 text-xs">
              <div className="rounded-lg bg-slate-50 p-4 border border-slate-100 space-y-1.5">
                <p className="font-bold text-[#00B074]">Part 1: Speaking &amp; Writing</p>
                <p className="text-slate-500 leading-relaxed">
                  Personal Intro, Read Aloud, Repeat Sentence, Describe Image, RTS, SGD, Summarize Written Text, and Essay.
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4 border border-slate-100 space-y-1.5">
                <p className="font-bold text-purple-600">Part 2: Reading</p>
                <p className="text-slate-500 leading-relaxed">
                  Reading &amp; Writing Fill in the Blanks, Multiple Choice, Re-order Paragraphs, and Reading Blanks.
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4 border border-slate-100 space-y-1.5">
                <p className="font-bold text-blue-600">Part 3: Listening</p>
                <p className="text-slate-500 leading-relaxed">
                  Summarize Spoken Text, Multiple Choice, Fill in the Blanks, Highlight Incorrect Words, and Write from Dictation.
                </p>
              </div>
            </div>
          </div>
        </main>
      </AppShell>
    );
  }

  if (busy) {
    return (
      <AppShell>
        <main className="mx-auto max-w-md px-4 py-24 text-center">
          <div className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#E6F7F1] text-[#00B074]">
            <Sparkles className="size-8 animate-spin" />
          </div>
          <h2 className="mt-6 text-2xl font-extrabold text-slate-800">
            Evaluating Question {idx + 1} of {queue.length}
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            Saving attempt and loading the next official test question...
          </p>
        </main>
      </AppShell>
    );
  }

  if (finished) {
    const skills = aggregateSkills(attempts);
    const overall = overallFromSkills(skills);
    return (
      <AppShell>
        <main className="mx-auto max-w-4xl px-4 py-10 space-y-8">
          {/* SurajPTE Official Mock Score Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-slate-800/90 border border-slate-700 shadow-inner">
                    <div className="text-center">
                      <p className="text-4xl font-black text-[#00B074] tabular-nums leading-none">
                        {overall || "—"}
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-400">/ 90</p>
                    </div>
                  </div>

                  <div>
                    <span className="rounded bg-[#00B074] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                      Official Mock Score Report
                    </span>
                    <h2 className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                      {overall >= 79
                        ? "Superior Band (79+ · IELTS 8.0+)"
                        : overall >= 65
                          ? "Proficient Band (65+ · IELTS 7.0)"
                          : "Competent Band (50+ · IELTS 6.0)"}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Completed on {new Date(doneAt ?? Date.now()).toLocaleDateString()} · {attempts.length} Items Evaluated
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button size="sm" className="bg-[#00B074] hover:bg-[#009B66] text-white" asChild>
                    <Link to="/scores">
                      <Sparkles className="size-4 mr-1" />
                      View All Reports
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* 4 Skills Progress Bars */}
            <div className="p-6 sm:p-8 space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Communicative Skills Breakdown
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {(Object.keys(skills) as Skill[]).map((k) => {
                  const score = skills[k] || 0;
                  return (
                    <div
                      key={k}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between text-sm font-bold capitalize">
                        <span className="text-slate-800">{k}</span>
                        <span className="tabular-nums text-[#00B074]">{score} / 90</span>
                      </div>
                      <Progress value={score ? ((score - 10) / 80) * 100 : 0} className="h-2" />
                    </div>
                  );
                })}
              </div>

              {/* Item-by-item results list */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Question-by-Question Marking Record
                </h3>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <ul className="divide-y divide-slate-100">
                    {attempts.map((a, i) => (
                      <li
                        key={a.id}
                        className="flex items-center justify-between p-3.5 text-xs hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-6 items-center justify-center rounded bg-slate-100 font-bold text-slate-600">
                            {i + 1}
                          </span>
                          <span className="font-bold text-slate-800">
                            {TYPE_BY_ID[a.type].name}
                          </span>
                          <span className="rounded bg-[#E6F7F1] px-1.5 py-0.5 text-[10px] font-bold text-[#00B074]">
                            {TYPE_BY_ID[a.type].shortName}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-sm text-[#00B074] tabular-nums">
                          {a.type === "intro" ? "Passed" : `${a.overall}/90`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <Button size="lg" className="bg-[#00B074] hover:bg-[#009B66] text-white" asChild>
                  <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                    Continue Practice
                  </Link>
                </Button>
                <Button size="lg" variant="outline" onClick={() => {
                  setStarted(false);
                  setIdx(0);
                  setAttempts([]);
                  setDoneAt(null);
                }}>
                  <RotateCcw className="size-4 mr-1" />
                  Retake Mock Test
                </Button>
              </div>
            </div>
          </div>
        </main>
      </AppShell>
    );
  }

  if (!question) return null;

  return (
    <ExamPlayer
      key={question.id}
      question={question}
      index={idx}
      total={queue.length}
      allowReplay={false}
      onSubmit={(p) => void submit(p)}
    />
  );
}

