import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { ScoreResult } from "@/lib/pte/types";
import { cn } from "@/lib/utils";

export function ScorePanel({
  result,
  onRetry,
  nextHref,
  nextLabel = "Next question",
}: {
  result: ScoreResult;
  onRetry?: () => void;
  nextHref?: string;
  nextLabel?: string;
}) {
  const band =
    result.overall >= 79
      ? "Distinguished"
      : result.overall >= 65
        ? "Proficient"
        : result.overall >= 50
          ? "Competent"
          : result.overall >= 36
            ? "Modest"
            : "Limited";
  return (
    <section className="rounded-md border border-line bg-paper p-5 shadow-[var(--shadow-border)] sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">AI Score</p>
          <p className="text-5xl font-bold tabular-nums tracking-tight text-fg">
            {result.overall || "—"}
          </p>
          <p className="mt-1 text-sm text-fg-muted">{result.overall ? band : "Not scored"} · 10–90 scale</p>
        </div>
        {result.ai ? (
          <span className="rounded-full bg-ok/12 px-3 py-1 text-xs font-medium text-ok">AI examiner</span>
        ) : result.overall ? (
          <span className="rounded-full bg-paper-3 px-3 py-1 text-xs font-medium text-fg-muted">Instant mark</span>
        ) : null}
      </div>
      <ul className="mt-6 space-y-3">
        {result.traits.map((t) => (
          <li key={t.name}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium">{t.name}</span>
              <span className="tabular-nums text-fg-muted">
                {t.score}/{t.max}
              </span>
            </div>
            <Progress value={t.max ? (t.score / t.max) * 100 : 0} />
            <p className="mt-1 text-xs text-fg-subtle">{t.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-fg">{result.feedback}</p>
      {result.highlights?.length ? (
        <p className="mt-4 text-sm leading-7">
          {result.highlights.map((h, i) => (
            <span
              key={`${h.word}-${i}`}
              className={cn(
                "mr-1 rounded-sm px-0.5",
                h.status === "ok" && "bg-ok/12 text-ok",
                h.status === "miss" && "bg-record/10 text-record line-through",
                h.status === "extra" && "bg-warn/12 text-warn",
                h.status === "wrong" && "bg-record/10 text-record",
              )}
            >
              {h.word}
            </span>
          ))}
        </p>
      ) : null}
      {result.transcript ? (
        <div className="mt-4 rounded-md bg-paper px-3 py-2 text-sm text-fg-muted">
          <p className="text-xs uppercase tracking-wider text-fg-subtle">Your response</p>
          <p className="mt-1 whitespace-pre-wrap">{result.transcript}</p>
        </div>
      ) : null}
      {result.modelAnswer ? (
        <div className="mt-3 rounded-md bg-paper px-3 py-2 text-sm text-fg-muted">
          <p className="text-xs uppercase tracking-wider text-fg-subtle">Model / accepted</p>
          <p className="mt-1">{result.modelAnswer}</p>
        </div>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        {onRetry ? (
          <Button variant="outline" onClick={onRetry}>
            Try again
          </Button>
        ) : null}
        {nextHref ? (
          <Button asChild>
            <a href={nextHref}>{nextLabel}</a>
          </Button>
        ) : null}
        <Button variant="ghost" asChild>
          <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
            Practice
          </Link>
        </Button>
      </div>
    </section>
  );
}
