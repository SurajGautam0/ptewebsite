import { useMemo } from "react";
import { Check, ChevronDown, ChevronUp, GripVertical, HelpCircle } from "lucide-react";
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
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-6 text-center">
        <p className="text-sm font-medium text-slate-600">
          Audio prompt plays automatically. Listen carefully once.
        </p>
        {q.type === "wfd" ? (
          <div className="mt-4 text-left">
            <label className="text-xs font-semibold text-slate-500">
              Type the exact sentence you heard:
            </label>
            <textarea
              className="mt-1.5 min-h-28 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-base text-slate-800 outline-none focus:border-[#00B074] focus:ring-2 focus:ring-[#00B074]/20"
              value={textOf(answer)}
              disabled={disabled}
              onChange={(e) => onChange({ kind: "text", value: e.target.value })}
              placeholder="Type the sentence here..."
            />
          </div>
        ) : null}
      </div>
    );
  }
  if (q.type === "di") {
    return <ExamChart data={q.chart} />;
  }
  if (q.type === "rtl") {
    return (
      <PromptCard
        kicker="Lecture Topic"
        text={q.lectureTitle}
        hint="Take notes on key ideas and details while the lecture plays."
      />
    );
  }
  if (q.type === "sgd") {
    return (
      <PromptCard
        kicker="Group Discussion Topic"
        text={q.topic}
        hint="Three speakers will discuss this topic. Summarize all three viewpoints in your response."
      />
    );
  }
  if (q.type === "rts") {
    return <PromptCard kicker="Real-Life Situation" text={q.situation} />;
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
        rows={5}
        placeholder="Write a single summary sentence of 5–75 words that expresses the key point of the passage."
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
        placeholder="Write 200–300 words. Support your opinion with clear reasons and examples."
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
        placeholder="Write a 50–70 word summary of the spoken lecture."
      />
    );
  }
  if (q.type === "rwfib") {
    const list = listOf(answer, q.blanks.length);
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-lg">
        {q.segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {q.blanks[i] ? (
              <select
                className="mx-1 inline-block h-8 min-w-32 rounded-md border border-slate-300 bg-slate-50 px-2 text-sm font-medium text-slate-800 outline-none focus:border-[#00B074] focus:bg-white"
                value={list[i] ?? ""}
                disabled={disabled}
                onChange={(e) => {
                  const next = [...list];
                  next[i] = e.target.value;
                  onChange({ kind: "list", value: next });
                }}
              >
                <option value="">-- Select --</option>
                {q.blanks[i].options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : null}
          </span>
        ))}
      </div>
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
      <div className="rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-base">
        {q.segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < q.answers.length ? (
              <input
                className="mx-1 inline-block h-8 w-32 rounded-md border border-slate-300 bg-slate-50 px-2 text-sm font-medium text-slate-800 outline-none focus:border-[#00B074] focus:bg-white"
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
      </div>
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
      <div className="space-y-5">
        {q.passage ? <Passage text={q.passage} /> : null}
        <div className="rounded-lg bg-slate-50 p-3 text-sm font-bold text-slate-800">
          {q.prompt}
        </div>
        <ul className="space-y-2.5">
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
                    "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-all",
                    on
                      ? "border-[#00B074] bg-[#E6F7F1] text-slate-900 font-medium shadow-xs"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border transition-colors",
                      q.multiple ? "rounded-md" : "rounded-full",
                      on
                        ? "border-[#00B074] bg-[#00B074] text-white"
                        : "border-slate-300 bg-white",
                    )}
                  >
                    {on ? <Check className="size-3" /> : null}
                  </span>
                  <span>{opt}</span>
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
      <div className="space-y-3">
        <p className="text-xs text-slate-500 font-medium">
          Use the arrow buttons to arrange the paragraphs into their original chronological order:
        </p>
        <ol className="space-y-2.5">
          {ids.map((id, i) => (
            <li
              key={id}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xs hover:border-[#00B074]"
            >
              <div className="flex flex-col gap-0.5 shrink-0">
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                  onClick={() => move(i, -1)}
                  disabled={disabled || i === 0}
                  aria-label="Move up"
                >
                  <ChevronUp className="size-4" />
                </button>
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
                  onClick={() => move(i, 1)}
                  disabled={disabled || i === ids.length - 1}
                  aria-label="Move down"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>

              <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F1] text-xs font-bold text-[#00B074]">
                {i + 1}
              </div>

              <div className="flex-1 text-sm text-slate-800 leading-relaxed">
                {byId[id]?.text}
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (q.type === "hiw") {
    const clicked = new Set(answer.kind === "index" ? answer.value : []);
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-lg">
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
              "mr-1.5 rounded px-1 py-0.5 transition-colors",
              clicked.has(i)
                ? "bg-rose-100 font-bold text-rose-700 underline decoration-2 decoration-rose-500"
                : "hover:bg-slate-100 text-slate-800",
            )}
          >
            {w.text}
          </button>
        ))}
      </div>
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
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs">
      <p className="text-base leading-relaxed text-slate-800 sm:text-lg font-medium">
        {text}
      </p>
    </div>
  );
}

function PromptCard({ kicker, text, hint }: { kicker?: string; text: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs">
      {kicker ? (
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#00B074]">
          {kicker}
        </p>
      ) : null}
      <p className="text-base leading-relaxed text-slate-800 sm:text-lg font-medium">{text}</p>
      {hint ? <p className="mt-3 text-xs text-slate-500">{hint}</p> : null}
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
    <div className="grid gap-5 lg:grid-cols-2">
      {passage ? (
        <div className="max-h-[50vh] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-5 shadow-xs lg:max-h-none">
          <p className="text-sm leading-relaxed text-slate-700">{passage}</p>
        </div>
      ) : null}
      <div className={cn("space-y-2", !passage && "lg:col-span-2")}>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600">Your Response:</span>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 font-bold tabular-nums",
              ok
                ? "bg-[#E6F7F1] text-[#00B074]"
                : n > max
                  ? "bg-rose-100 text-rose-600"
                  : "bg-slate-100 text-slate-500",
            )}
          >
            {n} words · Target: {min}–{max} words
          </span>
        </div>
        <textarea
          rows={rows}
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 leading-relaxed outline-none focus:border-[#00B074] focus:ring-2 focus:ring-[#00B074]/20 shadow-xs"
        />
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
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-base">
        {segments.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < values.length ? (
              <button
                type="button"
                disabled={disabled}
                onClick={() => clear(i)}
                className={cn(
                  "mx-1 inline-flex h-8 min-w-24 items-center justify-center rounded-lg border px-3 text-xs font-bold transition-all",
                  values[i]
                    ? "border-[#00B074] bg-[#00B074] text-white shadow-xs"
                    : "border-dashed border-slate-300 bg-slate-50 text-slate-400 hover:border-[#00B074]",
                )}
              >
                {values[i] || "[ Blank ]"}
              </button>
            ) : null}
          </span>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Word Bank (Tap to fill gap):</p>
        <div className="flex flex-wrap gap-2">
          {remaining.map((w) => (
            <button
              key={w}
              type="button"
              disabled={disabled || empty < 0}
              onClick={() => empty >= 0 && place(w, empty)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-[#00B074] hover:text-[#00B074] active:scale-95 disabled:opacity-40"
            >
              {w}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}



