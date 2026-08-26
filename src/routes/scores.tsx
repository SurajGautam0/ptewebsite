import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
import { aggregateSkills, overallFromSkills } from "@/lib/pte/scoring";
import { usePteStore } from "@/lib/pte/store";
import type { Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/scores")({ component: ScoresPage });

function ScoresPage() {
  const attempts = usePteStore((s) => s.attempts);
  const mocks = usePteStore((s) => s.mocks);
  const clear = usePteStore((s) => s.clear);
  const skills = aggregateSkills(attempts);
  const overall = overallFromSkills(skills);

  return (
    <AppShell>
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-4xl tracking-tight">Score report</h1>
        <p className="mt-2 text-fg-muted">Stored on this device. Same 10–90 communicative skills as the official report.</p>
        <p className="mt-8 font-display text-6xl tabular-nums">{overall || "—"}</p>
        <p className="text-sm text-fg-muted">Overall estimate</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {(Object.keys(skills) as Skill[]).map((k) => (
            <li key={k} className="rounded-lg bg-paper-2 p-4 shadow-[var(--shadow-border)]">
              <div className="mb-2 flex justify-between capitalize">
                <span className="font-medium">{k}</span>
                <span className="tabular-nums">{skills[k] || "—"}</span>
              </div>
              <Progress value={skills[k] ? ((skills[k] - 10) / 80) * 100 : 0} />
            </li>
          ))}
        </ul>
        <h2 className="mt-12 font-display text-2xl">Mock tests</h2>
        {mocks.length === 0 ? (
          <p className="mt-2 text-sm text-fg-muted">No mock tests yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line rounded-lg bg-paper-2 shadow-[var(--shadow-border)]">
            {mocks.map((m) => (
              <li key={m.id} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-fg-muted">{new Date(m.finishedAt).toLocaleString()}</span>
                <span className="tabular-nums font-medium">{m.overall}</span>
              </li>
            ))}
          </ul>
        )}
        <h2 className="mt-12 font-display text-2xl">Recent items</h2>
        {attempts.length === 0 ? (
          <p className="mt-2 text-sm text-fg-muted">Practice a question to fill this list.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line rounded-lg bg-paper-2 shadow-[var(--shadow-border)]">
            {attempts.slice(0, 30).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span className="text-fg-muted">
                  {TYPE_BY_ID[a.type].name}
                  <span className="ml-2 text-xs uppercase">{a.mode}</span>
                </span>
                <span className="tabular-nums font-medium">{a.type === "intro" ? "—" : a.overall}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/">Practice</Link>
          </Button>
          <Button variant="outline" onClick={() => clear()}>
            Clear local history
          </Button>
        </div>
      </main>
    </AppShell>
  );
}
