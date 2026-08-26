import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Headphones, Mic, PenLine, BookOpen } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SKILLS, QUESTION_TYPES } from "@/lib/pte/catalog";
import { ALL_QUESTIONS } from "@/lib/pte/bank";
import { averageForSkill, usePteStore } from "@/lib/pte/store";
import { overallFromSkills } from "@/lib/pte/scoring";
import type { Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/")({ component: Home });

const ICONS: Record<Skill, typeof Mic> = {
  speaking: Mic,
  writing: PenLine,
  reading: BookOpen,
  listening: Headphones,
};

function Home() {
  const attempts = usePteStore((s) => s.attempts);
  const skills = {
    speaking: averageForSkill(attempts, "speaking"),
    writing: averageForSkill(attempts, "writing"),
    reading: averageForSkill(attempts, "reading"),
    listening: averageForSkill(attempts, "listening"),
  };
  const overall = overallFromSkills(skills);
  const newTypes = QUESTION_TYPES.filter((t) => t.newIn2026);

  return (
    <AppShell dark>
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:pt-16">
        <div className="stagger-in max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-steel-2">PTE Academic · August 2026</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight text-on-ink sm:text-6xl">
            Practice the real test, not a lookalike.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-on-ink-muted sm:text-lg">
            Every scored question type in the current Academic format — including Respond to a Situation and
            Summarize Group Discussion — with official timers, one-take audio, and instant marking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="steel" size="lg" asChild>
              <Link to="/mock">
                Start mock test
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-line-ink text-on-ink hover:bg-ink-3"
              asChild
            >
              <Link to="/practice/$skill" params={{ skill: "speaking" }}>
                Browse question types
              </Link>
            </Button>
          </div>
        </div>

        <section className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => {
            const Icon = ICONS[s.id];
            const n = ALL_QUESTIONS.filter((q) => q.skill === s.id).length;
            return (
              <Link
                key={s.id}
                to="/practice/$skill"
                params={{ skill: s.id }}
                className="group rounded-xl bg-ink-2 p-5 shadow-[0_0_0_1px_rgba(237,234,228,0.08)] transition-[background-color,transform] duration-200 hover:bg-ink-3"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-md bg-ink-3 text-steel-2">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-xs text-on-ink-muted">{s.part}</span>
                </div>
                <h2 className="mt-6 font-display text-2xl text-on-ink">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-on-ink-muted">{s.blurb}</p>
                <p className="mt-4 text-xs uppercase tracking-wider text-steel-2">
                  {s.types} types · {n} items · {s.duration}
                </p>
              </Link>
            );
          })}
        </section>

        <section className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl bg-ink-2 p-6 shadow-[0_0_0_1px_rgba(237,234,228,0.08)]">
            <p className="text-xs font-medium uppercase tracking-wider text-steel-2">New in this format</p>
            <h2 className="mt-2 font-display text-2xl text-on-ink">Added 7 August 2025, live in 2026</h2>
            <ul className="mt-5 space-y-4">
              {newTypes.map((t) => (
                <li key={t.id} className="border-t border-line-ink pt-4">
                  <p className="font-medium text-on-ink">{t.name}</p>
                  <p className="mt-1 text-sm text-on-ink-muted">{t.blurb}</p>
                  <p className="mt-1 text-xs text-steel-2">
                    {t.itemsInTest} per test · {t.durationLabel}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-paper p-6 text-fg">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-subtle">Your profile</p>
            <p className="mt-2 font-display text-5xl tabular-nums tracking-tight">{overall || "—"}</p>
            <p className="text-sm text-fg-muted">Overall estimate · {attempts.length} scored attempts</p>
            <ul className="mt-6 space-y-3">
              {(Object.keys(skills) as Skill[]).map((k) => (
                <li key={k}>
                  <div className="mb-1 flex justify-between text-sm capitalize">
                    <span>{k}</span>
                    <span className="tabular-nums text-fg-muted">{skills[k] || "—"}</span>
                  </div>
                  <Progress value={skills[k] ? ((skills[k] - 10) / 80) * 100 : 0} />
                </li>
              ))}
            </ul>
            <Button className="mt-6 w-full" variant="outline" asChild>
              <Link to="/scores">Open score report</Link>
            </Button>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
