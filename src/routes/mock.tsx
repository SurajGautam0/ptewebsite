import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ExamPlayer, type PlayerSubmit } from "@/components/exam/exam-player";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { buildMockQueue } from "@/lib/pte/bank";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
import { gradeSubmission } from "@/lib/pte/grade";
import { aggregateSkills, overallFromSkills } from "@/lib/pte/scoring";
import { usePteStore } from "@/lib/pte/store";
import type { Attempt, Skill } from "@/lib/pte/types";
import { uid } from "@/lib/utils";

export const Route = createFileRoute("/mock")({ component: MockTest });

function MockTest() {
  const queue = useMemo(() => buildMockQueue(), []);
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(false);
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
        <main className="mx-auto max-w-2xl px-4 py-14">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Timed mock</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Academic mock test</h1>
          <p className="mt-4 text-fg-muted leading-relaxed">
            {queue.length} items in official order: Speaking and Writing, then Reading, then Listening. Audio plays
            once unless you are in practice. You cannot go back. Scores appear only at the end, on the 10–90 scale.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-fg-muted">
            <li>Part 1 — Speaking and Writing, including SGD and RTS</li>
            <li>Part 2 — Reading (dropdown, drag, reorder, MCQ)</li>
            <li>Part 3 — Listening through Write from Dictation</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => setStarted(true)}>
              Begin test
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/">Cancel</Link>
            </Button>
          </div>
        </main>
      </AppShell>
    );
  }

  if (busy) {
    return (
      <AppShell>
        <main className="mx-auto max-w-lg px-4 py-24 text-center">
          <p className="text-3xl font-bold">Saving this item</p>
          <p className="mt-3 text-fg-muted">The next question starts automatically.</p>
        </main>
      </AppShell>
    );
  }

  if (finished) {
    const skills = aggregateSkills(attempts);
    const overall = overallFromSkills(skills);
    return (
      <AppShell>
        <main className="mx-auto max-w-3xl px-4 py-12">
          <p className="text-xs uppercase tracking-wider text-fg-subtle">Score report</p>
          <h1 className="mt-1 text-4xl font-bold">Mock complete</h1>
          <p className="mt-6 text-6xl font-bold tabular-nums tracking-tight">{overall || "—"}</p>
          <p className="text-fg-muted">Overall · PTE Academic 10–90</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {(Object.keys(skills) as Skill[]).map((k) => (
              <li key={k} className="rounded-md border border-line bg-paper p-4 shadow-[var(--shadow-border)]">
                <div className="mb-2 flex justify-between capitalize">
                  <span className="font-medium">{k}</span>
                  <span className="tabular-nums">{skills[k] || "—"}</span>
                </div>
                <Progress value={skills[k] ? ((skills[k] - 10) / 80) * 100 : 0} />
              </li>
            ))}
          </ul>
          <ol className="mt-8 divide-y divide-line rounded-md border border-line bg-paper shadow-[var(--shadow-border)]">
            {attempts.map((a, i) => (
              <li key={a.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span className="text-fg-muted">
                  {i + 1}. {TYPE_BY_ID[a.type].shortName}
                </span>
                <span className="tabular-nums font-medium">{a.type === "intro" ? "—" : a.overall}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex gap-3">
            <Button asChild>
              <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                Practice
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/scores">All reports</Link>
            </Button>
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
