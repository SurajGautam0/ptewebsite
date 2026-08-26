import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronLeft, Sparkles, Trophy, Zap } from "lucide-react";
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
          <h1 className="text-2xl font-bold text-slate-800">Question Not Found</h1>
          <p className="mt-2 text-xs text-slate-500">The requested question ID could not be loaded.</p>
          <Link
            to="/practice/$skill/$type"
            params={{ skill: "speaking", type: "ra" }}
            className="mt-5 inline-block text-xs font-bold text-[#00B074] hover:underline"
          >
            &larr; Back to Question Bank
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
        <main className="mx-auto max-w-3xl px-4 py-8 space-y-4">
          <div className="flex items-center justify-between">
            <Link
              to="/practice/$skill/$type"
              params={{ skill: question.skill, type: question.type }}
              className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#00B074]"
            >
              <ChevronLeft className="size-4" />
              <span>Back to {TYPE_BY_ID[question.type].name} list</span>
            </Link>
            <span className="rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]">
              {question.title}
            </span>
          </div>

          <ScorePanel
            result={result}
            questionTitle={question.title}
            questionType={TYPE_BY_ID[question.type].name}
            onRetry={() => {
              setResult(null);
              setRun((n) => n + 1);
            }}
            nextHref={next ? `/play/${next.id}` : `/practice/${question.skill}/${question.type}`}
            nextLabel={next ? "Next Question" : "Back to Question Bank"}
          />
        </main>
      </AppShell>
    );
  }

  if (scoring) {
    return (
      <AppShell>
        <main className="mx-auto max-w-md px-4 py-24 text-center">
          <div className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#E6F7F1] text-[#00B074]">
            <Sparkles className="size-8 animate-spin" />
          </div>
          <h2 className="mt-6 text-2xl font-extrabold text-slate-800">
            SurajPTE AI Marking In Progress
          </h2>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">
            Comparing your speech recognition transcript, pronunciation phonemes, oral fluency, and content alignment against Pearson PTE 2026 rubrics...
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-[#00B074]">
            <span className="size-2 rounded-full bg-[#00B074] animate-ping" />
            <span>Calculating 10–90 scale score...</span>
          </div>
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

