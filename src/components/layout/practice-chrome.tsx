import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Headphones, Mic, PenLine } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { SkillTypeList } from "@/components/layout/site-chrome";
import { DEFAULT_TYPE, SKILLS } from "@/lib/pte/catalog";
import type { Skill } from "@/lib/pte/types";
import { cn } from "@/lib/utils";

const SKILL_ICONS: Record<Skill, typeof Mic> = {
  speaking: Mic,
  writing: PenLine,
  reading: BookOpen,
  listening: Headphones,
};

export function PracticeChrome({
  skill,
  typeId,
  children,
}: {
  skill: Skill;
  typeId?: string;
  children: ReactNode;
}) {
  return (
    <AppShell footer={false}>
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-start gap-4 px-2 py-4 sm:px-4">
        {/* SurajPTE Left Sidebar */}
        <aside className="sticky top-20 hidden w-[240px] shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:block">
          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              SurajPTE Question Bank
            </span>
            <span className="rounded bg-[#E6F7F1] px-1.5 py-0.5 text-[10px] font-bold text-[#00B074]">
              20 Types
            </span>
          </div>
          <div className="space-y-4">
            {SKILLS.map((s) => (
              <SkillTypeList key={s.id} skill={s.id} title={s.name} activeType={typeId} />
            ))}
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="min-w-0 flex-1">
          {/* Mobile Top Skill Switcher */}
          <div className="mb-3 flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs lg:hidden">
            {SKILLS.map((s) => {
              const Icon = SKILL_ICONS[s.id];
              const active = skill === s.id;
              return (
                <Link
                  key={s.id}
                  to="/practice/$skill/$type"
                  params={{ skill: s.id, type: DEFAULT_TYPE[s.id] }}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "bg-[#00B074] text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-50",
                  )}
                >
                  <Icon className="size-3.5" />
                  <span>{s.name}</span>
                </Link>
              );
            })}
          </div>

          {children}
        </div>
      </div>
    </AppShell>
  );
}

