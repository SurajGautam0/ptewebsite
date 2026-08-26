import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Headphones, Mic, PenLine, Search } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SkillTypeList } from "@/components/layout/site-chrome";
import { SKILLS } from "@/lib/pte/catalog";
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

  return (
    <AppShell>
      <section className="hero-wash">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="stagger-in">
            <p className="text-sm font-medium text-fg-muted">PTE Academic · August 2026 format</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-fg sm:text-5xl">
              Practice PTE Academic with AI Scorings{" "}
              <span className="text-gold">for FREE</span>
            </h1>
            <p className="mt-4 text-base text-fg-muted">
              Join test takers practising every scored question type — including Respond to a Situation
              and Summarize Group Discussion.
            </p>
            <Button size="lg" className="mt-7" asChild>
              <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                Practice Now
              </Link>
            </Button>
          </div>
          <div className="rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">Your profile</p>
            <p className="mt-1 text-5xl font-bold tabular-nums text-fg">{overall || "—"}</p>
            <p className="text-sm text-fg-muted">Overall estimate · {attempts.length} scored attempts</p>
            <ul className="mt-5 space-y-3">
              {(Object.keys(skills) as Skill[]).map((k) => {
                const Icon = ICONS[k];
                return (
                  <li key={k}>
                    <div className="mb-1 flex justify-between text-sm capitalize">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon className="size-3.5 text-primary" />
                        {k}
                      </span>
                      <span className="tabular-nums text-fg-muted">{skills[k] || "—"}</span>
                    </div>
                    <Progress value={skills[k] ? ((skills[k] - 10) / 80) * 100 : 0} />
                  </li>
                );
              })}
            </ul>
            <Button variant="outline" className="mt-5 w-full" asChild>
              <Link to="/scores">Open score report</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="relative mb-6">
          <p className="section-watermark absolute -top-8 left-0">ONE</p>
          <h2 className="relative pt-6 text-2xl font-bold text-fg">PTE AI Practice Platform</h2>
        </div>
        <div className="grid gap-6 rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-border)] sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <SkillTypeList key={s.id} skill={s.id} title={s.name} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14">
        <div className="relative mb-6">
          <p className="section-watermark absolute -top-8 left-0">TWO</p>
          <h2 className="relative pt-6 text-2xl font-bold text-fg">Study tools</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Link
            to="/mock"
            className="rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-border)] hover:border-primary"
          >
            <p className="font-bold text-fg">Mock Tests</p>
            <p className="mt-1 text-sm text-fg-muted">Full Academic order with official timers.</p>
          </Link>
          <Link
            to="/scores"
            className="rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-border)] hover:border-primary"
          >
            <p className="font-bold text-fg">AI Score Report</p>
            <p className="mt-1 text-sm text-fg-muted">Speaking, writing, reading and listening on the 10–90 scale.</p>
          </Link>
          <Link
            to="/practice/$skill/$type"
            params={{ skill: "speaking", type: "ra" }}
            className="rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-border)] hover:border-primary"
          >
            <p className="inline-flex items-center gap-2 font-bold text-fg">
              <Search className="size-4 text-primary" />
              Question bank
            </p>
            <p className="mt-1 text-sm text-fg-muted">
              {ALL_QUESTIONS.length} items across every scored type.
            </p>
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
