import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ExamPlayer, type PlayerSubmit } from "@/components/exam/exam-player";
import { ScorePanel } from "@/components/exam/score-panel";
import { AppShell } from "@/components/layout/app-shell";
import { nextInType, QUESTION_BY_ID, questionsOfType } from "@/lib/pte/bank";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
import { gradeSubmission } from "@/lib/pte/grade";
import { usePteStore } from "@/lib/pte/store";
import type { ScoreResult } from "@/lib/pte/types";
import { uid } from "@/lib/utils";

export const Route = createFileRoute("/play/$qid")({
  component: PlayQuestion,
});

function PlayQuestion() {
  const { qid } = Route.useParams();
  const question = QUESTION_BY_ID[qid];
  const logAttempt = usePteStore((s) => s.logAttempt);
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [run, setRun] = useState(0);
  const [scoring, setScoring] = useState(false);

  const bank = useMemo(() => (question ? questionsOfType(question.type) : []), [question]);
  const index = bank.findIndex((q) => q.id === qid);
  const next = question ? nextInType(question.id) : undefined;

  if (!question) {
    return (
      <AppShell>
        <main className="mx-auto max-w-lg px-4 py-20 text-center">
          <h1 className="text-3xl font-bold">Question not found</h1>
          <Link to="/" className="mt-4 inline-block text-primary">
            Back to home
          </Link>
        </main>
      </AppShell>
    );
  }

  const submit = async (payload: PlayerSubmit) => {
    setScoring(true);
    const scored = await gradeSubmission(question, payload);
    setResult(scored);
    setScoring(false);
    if (question.type !== "intro") {
      logAttempt({
        id: uid(),
        qid: question.id,
        type: question.type,
        skill: question.skill,
        overall: scored.overall,
        traits: scored.traits,
        skills: scored.skills,
        at: Date.now(),
        mode: "practice",
      });
    }
  };

  if (result) {
    return (
      <AppShell>
        <main className="mx-auto max-w-3xl px-4 py-10">
          <p className="text-xs uppercase tracking-wider text-fg-subtle">{TYPE_BY_ID[question.type].name}</p>
          <h1 className="mt-1 text-3xl font-bold">Score report</h1>
          <div className="mt-6">
            <ScorePanel
              result={result}
              onRetry={() => {
                setResult(null);
                setRun((n) => n + 1);
              }}
              nextHref={next ? `/play/${next.id}` : `/practice/${question.skill}/${question.type}`}
              nextLabel={next ? "Next question" : "Back to question list"}
            />
          </div>
        </main>
      </AppShell>
    );
  }

  if (scoring) {
    return (
      <AppShell>
        <main className="mx-auto max-w-lg px-4 py-24 text-center">
          <p className="text-3xl font-bold">Marking your response</p>
          <p className="mt-3 text-fg-muted">Comparing against the August 2026 scoring traits.</p>
        </main>
      </AppShell>
    );
  }

  return (
    <ExamPlayer
      key={`${question.id}-${run}`}
      question={question}
      index={index < 0 ? 0 : index}
      total={bank.length || 1}
      allowReplay
      onSubmit={(p) => void submit(p)}
    />
  );
}
