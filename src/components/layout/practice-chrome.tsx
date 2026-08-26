import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { SkillTypeList } from "@/components/layout/site-chrome";
import { DEFAULT_TYPE, SKILLS } from "@/lib/pte/catalog";
import type { Skill } from "@/lib/pte/types";
import { cn } from "@/lib/utils";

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
      <div className="mx-auto flex w-full max-w-6xl flex-1">
        <aside className="hidden w-[232px] shrink-0 border-r border-line bg-paper py-4 lg:block">
          <div className="space-y-5 px-3">
            {SKILLS.map((s) => (
              <SkillTypeList key={s.id} skill={s.id} title={s.name} activeType={typeId} />
            ))}
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="flex gap-1 overflow-x-auto border-b border-line bg-paper px-3 py-2 lg:hidden">
            {SKILLS.map((s) => (
              <Link
                key={s.id}
                to="/practice/$skill/$type"
                params={{ skill: s.id, type: DEFAULT_TYPE[s.id] }}
                className={cn(
                  "shrink-0 rounded-xs px-3 py-2 text-sm",
                  skill === s.id ? "bg-hero font-semibold text-primary" : "text-fg-muted",
                )}
              >
                {s.name}
              </Link>
            ))}
          </div>
          {children}
        </div>
      </div>
    </AppShell>
  );
}
