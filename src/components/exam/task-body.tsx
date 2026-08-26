import { useMemo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ExamChart } from "@/components/exam/charts";
import { Button } from "@/components/ui/button";
import { cn, wordCount } from "@/lib/utils";
import type { Question } from "@/lib/pte/types";

export type TaskAnswer =
  | { kind: "text"; value: string }
  | { kind: "list"; value: string[] }
  | { kind: "index"; value: number[] };

export function TaskBody({
  question,
  answer,
  onChange,
  disabled,
}: {
  question: Question;
  answer: TaskAnswer;
  onChange: (a: TaskAnswer) => void;
  disabled?: boolean;
}) {
  const q = question;
  if (q.type === "intro") {
    return <PromptCard text={q.prompt} />;
  }
  if (q.type === "ra") {
    return <Passage text={q.text} />;
  }
  if (q.type === "rs" || q.type === "asq" || q.type === "wfd") {
    return (
      <p className="text-sm text-fg-muted">
        The audio plays automatically. You will hear it only once in exam conditions.
      </p>
    );
  }
  if (q.type === "di") {
    return <ExamChart data={q.chart} />;
  }
  if (q.type === "rtl") {
    return (
      <PromptCard
        kicker="Lecture"
        text={q.lectureTitle}
        hint="Take notes while the lecture plays. You cannot replay it in a mock test."
      />
    );
  }
  if (q.type === "sgd") {
    return (
      <PromptCard
        kicker="Discussion topic"
        text={q.topic}
        hint="Three speakers. Cover every viewpoint in your summary."
      />
    );
  }
  if (q.type === "rts") {
    return <PromptCard kicker="Situation" text={q.situation} />;
  }
  if (q.type === "swt") {
    return (
      <WriteBox
        passage={q.passage}
        value={textOf(answer)}
        onChange={(v) => onChange({ kind: "text", value: v })}
        min={q.minWords}
        max={q.maxWords}
        disabled={disabled}
        rows={4}
        placeholder="Write one sentence of 5–75 words."
      />
    );
  }
  if (q.type === "essay") {
    return (
      <WriteBox
        passage={q.prompt}
        value={textOf(answer)}
        onChange={(v) => onChange({ kind: "text", value: v })}
        min={q.minWords}
        max={q.maxWords}
        disabled={disabled}
        rows={12}
        placeholder="Write 200–300 words."
      />
    );
  }
  if (q.type === "sst") {
    return (
      <WriteBox
        value={textOf(answer)}
        onChange={(v) => onChange({ kind: "text", value: v })}
        min={q.minWords}
        max={q.maxWords}
        disabled={disabled}
        rows={8}
        placeholder="Write 50–70 words."
      />
    );
  }
  if (q.type === "rwfib") {
    const list = listOf(answer, q.blanks.length);
    return (
      <p className="font-display text-lg leading-relaxed text-fg">
        {q.segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {q.blanks[i] ? (
              <select
                className="mx-1 inline-block h-9 min-w-36 rounded-sm border border-line-strong bg-paper-2 px-2 text-base"
                value={list[i] ?? ""}
                disabled={disabled}
                onChange={(e) => {
                  const next = [...list];
                  next[i] = e.target.value;
                  onChange({ kind: "list", value: next });
                }}
              >
                <option value="">Select</option>
                {q.blanks[i].options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : null}
          </span>
        ))}
      </p>
    );
  }
  if (q.type === "rfib") {
    return (
      <DragBlanks
        segments={q.segments}
        bank={q.wordBank}
        values={listOf(answer, q.blanks.length)}
        onChange={(value) => onChange({ kind: "list", value })}
        disabled={disabled}
      />
    );
  }
  if (q.type === "lfib") {
    const list = listOf(answer, q.answers.length);
    return (
      <p className="text-base leading-relaxed text-fg">
        {q.segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < q.answers.length ? (
              <input
                className="mx-1 inline-block h-9 w-32 rounded-sm border border-line-strong bg-paper-2 px-2 text-sm"
                value={list[i] ?? ""}
                disabled={disabled}
                onChange={(e) => {
                  const next = [...list];
                  next[i] = e.target.value;
                  onChange({ kind: "list", value: next });
                }}
              />
            ) : null}
          </span>
        ))}
      </p>
    );
  }
  if (
    q.type === "rmcma" ||
    q.type === "rmcsa" ||
    q.type === "lmcma" ||
    q.type === "lmcsa" ||
    q.type === "hcs" ||
    q.type === "smw"
  ) {
    const selected = new Set(listOf(answer, 0));
    return (
      <div className="space-y-4">
        {q.passage ? <Passage text={q.passage} /> : null}
        <p className="font-medium text-fg">{q.prompt}</p>
        <ul className="space-y-2">
          {q.options.map((opt) => {
            const on = selected.has(opt);
            return (
              <li key={opt}>
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    if (q.multiple) {
                      const next = new Set(selected);
                      if (on) next.delete(opt);
                      else next.add(opt);
                      onChange({ kind: "list", value: [...next] });
                    } else {
                      onChange({ kind: "list", value: [opt] });
                    }
                  }}
                  className={cn(
                    "w-full rounded-md px-4 py-3 text-left text-sm leading-relaxed shadow-[var(--shadow-border)] transition-colors duration-150",
                    on ? "bg-navy text-on-ink" : "bg-paper-2 text-fg hover:bg-paper",
                  )}
                >
                  {opt}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
  if (q.type === "rop") {
    const order = listOf(answer, q.paragraphs.length);
    const ids = order.length === q.paragraphs.length ? order : q.paragraphs.map((p) => p.id);
    const byId = Object.fromEntries(q.paragraphs.map((p) => [p.id, p]));
    const move = (i: number, dir: -1 | 1) => {
      const j = i + dir;
      if (j < 0 || j >= ids.length) return;
      const next = [...ids];
      const tmp = next[i]!;
      next[i] = next[j]!;
      next[j] = tmp;
      onChange({ kind: "list", value: next });
    };
    return (
      <ol className="space-y-2">
        {ids.map((id, i) => (
          <li key={id} className="flex gap-2">
            <div className="flex flex-col">
              <button
                type="button"
                className="grid size-9 place-items-center rounded-sm text-fg-muted hover:bg-paper-3"
                onClick={() => move(i, -1)}
                disabled={disabled || i === 0}
                aria-label="Move up"
              >
                <ChevronUp className="size-4" />
              </button>
              <button
                type="button"
                className="grid size-9 place-items-center rounded-sm text-fg-muted hover:bg-paper-3"
                onClick={() => move(i, 1)}
                disabled={disabled || i === ids.length - 1}
                aria-label="Move down"
              >
                <ChevronDown className="size-4" />
              </button>
            </div>
            <div className="flex-1 rounded-md bg-paper-2 px-4 py-3 text-sm leading-relaxed shadow-[var(--shadow-border)]">
              <span className="mr-2 font-mono text-xs text-fg-subtle">{i + 1}</span>
              {byId[id]?.text}
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if (q.type === "hiw") {
    const clicked = new Set(answer.kind === "index" ? answer.value : []);
    return (
      <p className="font-display text-lg leading-8 text-fg">
        {q.words.map((w, i) => (
          <button
            key={`${w.text}-${i}`}
            type="button"
            disabled={disabled}
            onClick={() => {
              const next = new Set(clicked);
              if (next.has(i)) next.delete(i);
              else next.add(i);
              onChange({ kind: "index", value: [...next] });
            }}
            className={cn(
              "mr-1 rounded-sm px-0.5",
              clicked.has(i) ? "bg-record/15 text-record underline decoration-2" : "hover:bg-paper-3",
            )}
          >
            {w.text}
          </button>
        ))}
      </p>
    );
  }
  if (q.type === "wfd") {
    return (
      <textarea
        className="min-h-28 w-full rounded-md border border-line-strong bg-paper-2 p-3 text-base outline-none focus:ring-2 focus:ring-steel/50"
        value={textOf(answer)}
        disabled={disabled}
        onChange={(e) => onChange({ kind: "text", value: e.target.value })}
        placeholder="Type the sentence you hear."
      />
    );
  }
  return null;
}

function textOf(a: TaskAnswer) {
  return a.kind === "text" ? a.value : "";
}
function listOf(a: TaskAnswer, len: number) {
  if (a.kind !== "list") return Array.from({ length: len }, () => "");
  if (!len) return a.value;
  const next = Array.from({ length: len }, (_, i) => a.value[i] ?? "");
  return next;
}

function Passage({ text }: { text: string }) {
  return (
    <div className="rounded-lg bg-paper-2 px-5 py-4 shadow-[var(--shadow-border)]">
      <p className="font-display text-lg leading-relaxed text-fg">{text}</p>
    </div>
  );
}

function PromptCard({ kicker, text, hint }: { kicker?: string; text: string; hint?: string }) {
  return (
    <div className="rounded-lg bg-paper-2 px-5 py-4 shadow-[var(--shadow-border)]">
      {kicker ? <p className="mb-1 text-xs font-medium uppercase tracking-wider text-fg-subtle">{kicker}</p> : null}
      <p className="font-display text-lg leading-relaxed text-fg">{text}</p>
      {hint ? <p className="mt-3 text-sm text-fg-muted">{hint}</p> : null}
    </div>
  );
}

function WriteBox({
  passage,
  value,
  onChange,
  min,
  max,
  disabled,
  rows,
  placeholder,
}: {
  passage?: string;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max: number;
  disabled?: boolean;
  rows: number;
  placeholder: string;
}) {
  const n = wordCount(value);
  const ok = n >= min && n <= max;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {passage ? (
        <div className="max-h-[50vh] overflow-y-auto rounded-lg bg-paper-2 px-5 py-4 shadow-[var(--shadow-border)] lg:max-h-none">
          <p className="text-sm leading-relaxed text-fg">{passage}</p>
        </div>
      ) : (
        <div className="hidden lg:block" />
      )}
      <div>
        <textarea
          rows={rows}
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-line-strong bg-paper-2 p-3 text-base leading-relaxed outline-none focus:ring-2 focus:ring-steel/50"
        />
        <p className={cn("mt-2 text-xs tabular-nums", ok ? "text-ok" : "text-fg-muted")}>
          {n} words · target {min}–{max}
        </p>
      </div>
    </div>
  );
}

function DragBlanks({
  segments,
  bank,
  values,
  onChange,
  disabled,
}: {
  segments: string[];
  bank: string[];
  values: string[];
  onChange: (v: string[]) => void;
  disabled?: boolean;
}) {
  const used = new Set(values.filter(Boolean));
  const remaining = bank.filter((w) => !used.has(w));
  const place = (word: string, index: number) => {
    const next = [...values];
    next[index] = word;
    onChange(next);
  };
  const clear = (index: number) => {
    const next = [...values];
    next[index] = "";
    onChange(next);
  };
  const empty = useMemo(() => values.findIndex((v) => !v), [values]);
  return (
    <div className="space-y-5">
      <p className="text-base leading-relaxed text-fg">
        {segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < values.length ? (
              <button
                type="button"
                disabled={disabled}
                onClick={() => clear(i)}
                className={cn(
                  "mx-1 inline-flex h-8 min-w-24 items-center justify-center rounded-sm border px-2 text-sm",
                  values[i] ? "border-navy bg-navy text-on-ink" : "border-dashed border-line-strong bg-paper-2 text-fg-subtle",
                )}
              >
                {values[i] || "gap"}
              </button>
            ) : null}
          </span>
        ))}
      </p>
      <div className="flex flex-wrap gap-2">
        {remaining.map((w) => (
          <Button
            key={w}
            type="button"
            variant="paper"
            size="sm"
            disabled={disabled || empty < 0}
            onClick={() => empty >= 0 && place(w, empty)}
          >
            {w}
          </Button>
        ))}
      </div>
      <p className="text-xs text-fg-subtle">Tap a word to fill the next empty gap. Tap a filled gap to return the word.</p>
    </div>
  );
}
