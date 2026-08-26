import { useMemo, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { PracticeChrome } from "@/components/layout/practice-chrome";
import { Badge } from "@/components/ui/badge";
import { questionsOfType } from "@/lib/pte/bank";
import { SKILLS, TYPE_BY_ID, typesForSkill } from "@/lib/pte/catalog";
import { difficultyOf, isPredicted, questionPreview } from "@/lib/pte/preview";
import { attemptsForQuestion, attemptsForType, usePteStore } from "@/lib/pte/store";
import type { QuestionTypeId, Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/practice/$skill/$type")({
  beforeLoad: ({ params }) => {
    const skill = params.skill as Skill;
    const type = params.type as QuestionTypeId;
    const meta = TYPE_BY_ID[type];
    if (!SKILLS.some((s) => s.id === skill) || !meta || meta.skill !== skill) {
      throw redirect({ to: "/" });
    }
  },
  component: PracticeTypeBank,
});

function PracticeTypeBank() {
  const { skill, type } = Route.useParams();
  const meta = TYPE_BY_ID[type as QuestionTypeId];
  const attempts = usePteStore((s) => s.attempts);
  const bank = questionsOfType(type as QuestionTypeId);
  const typeAttempts = attemptsForType(attempts, type as QuestionTypeId);
  const [filter, setFilter] = useState<"all" | "practiced" | "unpracticed">("all");
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return bank.filter((item, i) => {
      const done = attemptsForQuestion(attempts, item.id);
      if (filter === "practiced" && !done.length) return false;
      if (filter === "unpracticed" && done.length) return false;
      if (!query) return true;
      const preview = questionPreview(item);
      return (
        item.title.toLowerCase().includes(query) ||
        preview.toLowerCase().includes(query) ||
        `${meta.shortName} #${i + 1}`.toLowerCase().includes(query)
      );
    });
  }, [attempts, bank, filter, meta.shortName, q]);

  return (
    <PracticeChrome skill={skill as Skill} typeId={type}>
      <main className="px-4 py-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
              {SKILLS.find((s) => s.id === skill)?.name} · {typesForSkill(skill as Skill).length} types
            </p>
            <h1 className="mt-1 text-2xl font-bold text-fg">{meta.name}</h1>
            <p className="mt-1 max-w-2xl text-sm text-fg-muted">{meta.blurb}</p>
          </div>
          <p className="text-sm text-fg-subtle">
            {typeAttempts.length} attempt{typeAttempts.length === 1 ? "" : "s"} · {bank.length} questions
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-line pb-3">
          {(["all", "practiced", "unpracticed"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={
                filter === key
                  ? "rounded-xs bg-primary px-3 py-2 text-sm font-semibold text-primary-fg"
                  : "rounded-xs px-3 py-2 text-sm text-fg-muted hover:bg-paper"
              }
            >
              {key === "all" ? "All" : key === "practiced" ? "Practiced" : "Unpracticed"}
            </button>
          ))}
          <label className="relative ml-auto min-w-44 flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search questions"
              className="h-10 w-full rounded-xs border border-line-strong bg-paper pl-9 pr-3 text-sm text-fg outline-none focus:border-primary"
            />
          </label>
        </div>

        <ul className="divide-y divide-line rounded-md border border-line bg-paper">
          {rows.length === 0 ? (
            <li className="px-4 py-10 text-center text-sm text-fg-muted">No questions in this filter.</li>
          ) : (
            rows.map((item) => {
              const i = bank.findIndex((q) => q.id === item.id);
              const done = attemptsForQuestion(attempts, item.id);
              const last = done[0];
              const diff = difficultyOf(item.id);
              const preview = questionPreview(item);
              return (
                <li key={item.id}>
                  <Link
                    to="/play/$qid"
                    params={{ qid: item.id }}
                    className="flex flex-col gap-2 px-4 py-3 hover:bg-paper-2 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-primary">
                          {meta.shortName} #{i + 1}
                        </span>
                        {isPredicted(item.id) ? <Badge variant="warn">Predicted</Badge> : null}
                        {meta.newIn2026 ? <Badge variant="new">New</Badge> : null}
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-fg-muted">{preview}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-4 text-xs text-fg-subtle">
                      <span>{done.length ? `${done.length} practiced` : "Not practiced"}</span>
                      <span className="inline-flex gap-0.5" aria-label={`Difficulty ${diff} of 5`}>
                        {Array.from({ length: 5 }, (_, d) => (
                          <span
                            key={d}
                            className={d < diff ? "size-2 rounded-full bg-warn" : "size-2 rounded-full bg-paper-3"}
                          />
                        ))}
                      </span>
                      <span className="w-10 text-right tabular-nums font-semibold text-fg">
                        {last ? last.overall : "—"}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })
          )}
        </ul>
      </main>
    </PracticeChrome>
  );
}
