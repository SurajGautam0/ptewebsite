import { Link } from "@tanstack/react-router";
import { Clock3, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatClock } from "@/lib/utils";
import type { QuestionTypeId, Skill } from "@/lib/pte/types";

export function ExamShell({
  typeName,
  itemLabel,
  status,
  remaining,
  total,
  onNext,
  nextLabel = "Next",
  nextDisabled,
  skill,
  typeId,
  children,
}: {
  typeName: string;
  itemLabel: string;
  status: string;
  remaining: number;
  total: number;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  skill: Skill;
  typeId: QuestionTypeId;
  children: React.ReactNode;
}) {
  const ratio = total > 0 ? remaining / total : 0;
  return (
    <div className="flex min-h-dvh flex-col bg-paper-3 text-fg">
      <header className="bg-exam text-on-ink">
        <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/practice/$skill/$type"
              params={{ skill, type: typeId }}
              className="grid size-9 place-items-center rounded-xs text-on-ink-muted hover:bg-exam-2 hover:text-on-ink"
              aria-label="Exit"
            >
              <X className="size-4" />
            </Link>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold leading-tight">{typeName}</p>
              <p className="text-xs text-on-ink-muted">{itemLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 font-mono text-sm tabular-nums sm:flex">
              <Clock3 className="size-3.5 text-on-ink-muted" />
              {formatClock(remaining)}
            </div>
            <Button variant="steel" size="sm" onClick={onNext} disabled={nextDisabled}>
              {nextLabel}
            </Button>
          </div>
        </div>
        <div className="h-1 bg-exam-2">
          <div
            className="exam-progress h-full bg-gold transition-[transform] duration-200"
            style={{ transform: `scaleX(${ratio})` }}
          />
        </div>
      </header>
      <div className="border-b border-line bg-paper px-3 py-2 sm:px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">{status}</p>
          <p className="font-mono text-sm tabular-nums text-fg sm:hidden">{formatClock(remaining)}</p>
        </div>
      </div>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-3 py-5 sm:px-4 sm:py-8">
        <div className="flex-1 rounded-md border border-line bg-paper p-4 shadow-[var(--shadow-border)] sm:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
