import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { questionsOfType } from "@/lib/pte/bank";
import { SKILLS, typesForSkill } from "@/lib/pte/catalog";
import { attemptsForType, usePteStore } from "@/lib/pte/store";
import type { Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/practice/$skill")({
  beforeLoad: ({ params }) => {
    const skill = params.skill as Skill;
    if (!SKILLS.some((s) => s.id === skill)) throw redirect({ to: "/" });
  },
  component: PracticeSkill,
});

function PracticeSkill() {
  const { skill } = Route.useParams();
  const meta = SKILLS.find((s) => s.id === skill)!;
  const types = typesForSkill(skill as Skill);
  const attempts = usePteStore((s) => s.attempts);

  return (
    <AppShell>
      <main className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-steel">{meta.part}</p>
        <h1 className="mt-2 font-display text-4xl tracking-tight">{meta.name}</h1>
        <p className="mt-3 max-w-2xl text-fg-muted">{meta.blurb}</p>
        <div className="mt-8 grid gap-3">
          {types.map((t) => {
            const bank = questionsOfType(t.id);
            const done = attemptsForType(attempts, t.id);
            const avg = done.length
              ? Math.round(done.reduce((s, a) => s + a.overall, 0) / done.length)
              : 0;
            const first = bank[0];
            return (
              <article
                key={t.id}
                className="grid gap-4 rounded-xl bg-paper-2 p-5 shadow-[var(--shadow-border)] sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-xl">{t.name}</h2>
                    {t.newIn2026 ? <Badge variant="new">2026</Badge> : null}
                    {!t.scored ? <Badge variant="muted">Unscored</Badge> : null}
                  </div>
                  <p className="mt-1 text-sm text-fg-muted">{t.blurb}</p>
                  <p className="mt-2 text-xs text-fg-subtle">
                    {t.itemsInTest} in the real test · {t.durationLabel} · {t.scoring}
                  </p>
                  {done.length ? (
                    <div className="mt-3 max-w-xs">
                      <div className="mb-1 flex justify-between text-xs text-fg-muted">
                        <span>
                          {done.length} attempt{done.length === 1 ? "" : "s"}
                        </span>
                        <span className="tabular-nums">avg {avg}</span>
                      </div>
                      <Progress value={((avg - 10) / 80) * 100} />
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  {first ? (
                    <Button asChild>
                      <Link to="/play/$qid" params={{ qid: first.id }}>
                        Practice
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  ) : null}
                  <p className="text-xs text-fg-subtle">{bank.length} questions in this bank</p>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </AppShell>
  );
}
