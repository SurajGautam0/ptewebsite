import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLockup } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { SKILLS, typesForSkill, typeHasAiScore } from "@/lib/pte/catalog";
import { cn } from "@/lib/utils";
import type { Skill } from "@/lib/pte/types";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <BrandLockup />
        <nav className="hidden items-center gap-1 text-sm text-fg-muted lg:flex">
          <Link to="/" className="rounded-xs px-3 py-2 hover:text-fg">
            Home
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-xs px-3 py-2 hover:text-fg"
              onClick={() => setMegaOpen((v) => !v)}
            >
              PTE Practice
              <ChevronDown className="size-3.5" />
            </button>
            {megaOpen ? <PracticeMega onPick={() => setMegaOpen(false)} /> : null}
          </div>
          <Link to="/mock" className="rounded-xs px-3 py-2 hover:text-fg">
            Mock Tests
          </Link>
          <Link to="/scores" className="rounded-xs px-3 py-2 hover:text-fg">
            Score Report
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button size="sm" className="hidden sm:inline-flex" asChild>
            <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
              Practice Now
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xs text-fg lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div className="border-t border-line bg-paper px-4 py-3 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 text-sm">
            <Link to="/" className="rounded-xs px-2 py-2.5 text-fg-muted hover:bg-paper-2 hover:text-fg" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/mock" className="rounded-xs px-2 py-2.5 text-fg-muted hover:bg-paper-2 hover:text-fg" onClick={() => setMenuOpen(false)}>
              Mock Tests
            </Link>
            <Link to="/scores" className="rounded-xs px-2 py-2.5 text-fg-muted hover:bg-paper-2 hover:text-fg" onClick={() => setMenuOpen(false)}>
              Score Report
            </Link>
            <p className="px-2 pt-2 text-xs font-semibold uppercase tracking-wide text-fg-subtle">
              Question types
            </p>
            {SKILLS.map((s) => (
              <div key={s.id} className="px-2 py-1">
                <p className="text-xs font-bold text-primary">{s.name}</p>
                <div className="mt-1 flex flex-col">
                  {typesForSkill(s.id).map((t) => (
                    <Link
                      key={t.id}
                      to="/practice/$skill/$type"
                      params={{ skill: s.id, type: t.id }}
                      className="py-1.5 text-fg-muted hover:text-fg"
                      onClick={() => setMenuOpen(false)}
                    >
                      {t.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function PracticeMega({ onPick }: { onPick: () => void }) {
  return (
    <div className="absolute left-0 top-full z-50 w-full max-w-4xl rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-card)]">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s) => (
          <SkillTypeList key={s.id} skill={s.id} title={s.name} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}

export function SkillTypeList({
  skill,
  title,
  onPick,
  activeType,
}: {
  skill: Skill;
  title: string;
  onPick?: () => void;
  activeType?: string;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-bold text-fg">{title}</p>
      <ul className="space-y-0.5">
        {typesForSkill(skill).map((t) => (
          <li key={t.id}>
            <Link
              to="/practice/$skill/$type"
              params={{ skill, type: t.id }}
              onClick={onPick}
              className={cn(
                "flex items-baseline justify-between gap-2 rounded-xs px-1.5 py-1.5 text-sm leading-snug text-fg-muted hover:bg-paper-2 hover:text-fg",
                activeType === t.id && "bg-hero text-primary",
              )}
            >
              <span>{t.name}</span>
              {typeHasAiScore(t) ? (
                <span className="shrink-0 text-xs font-semibold text-ai">AI Score</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s) => (
          <SkillTypeList key={s.id} skill={s.id} title={`PTE ${s.name}`} />
        ))}
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-fg-subtle">
        Meridian PTE · Academic 2026 practice · timers, audio, and instant marking
      </div>
    </footer>
  );
}
