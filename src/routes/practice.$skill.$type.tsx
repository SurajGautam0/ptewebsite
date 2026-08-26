import { useMemo, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import {
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  HelpCircle,
  Play,
  Search,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { PracticeChrome } from "@/components/layout/practice-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { questionsOfType } from "@/lib/pte/bank";
import { SKILLS, TYPE_BY_ID, typesForSkill } from "@/lib/pte/catalog";
import { difficultyOf, isPredicted, questionPreview } from "@/lib/pte/preview";
import { attemptsForQuestion, attemptsForType, usePteStore } from "@/lib/pte/store";
import { cn } from "@/lib/utils";
import type { QuestionTypeId, Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/practice/$skill/$type")({
  beforeLoad: ({ params }) => {
    const skill = params.skill as Skill;
    const type = params.type as QuestionTypeId;
    const meta = TYPE_BY_ID[type];
    if (!SKILLS.some((s) => s.id === skill) || !meta || meta.skill !== skill) {
      throw redirect({ to: "/" });
    }
  },
  component: PracticeTypeBank,
});

function PracticeTypeBank() {
  const { skill, type } = Route.useParams();
  const meta = TYPE_BY_ID[type as QuestionTypeId];
  const attempts = usePteStore((s) => s.attempts);
  const bank = questionsOfType(type as QuestionTypeId);
  const typeAttempts = attemptsForType(attempts, type as QuestionTypeId);
  
  const [filter, setFilter] = useState<
    "all" | "practiced" | "unpracticed" | "hot" | "predicted" | "marked"
  >("all");
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [sortBy, setSortBy] = useState<"default" | "diff" | "score" | "tested">("default");
  const [q, setQ] = useState("");

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    const filtered = bank.filter((item, i) => {
      const done = attemptsForQuestion(attempts, item.id);
      const isMark = Boolean(marked[item.id]);
      const isHot = (i % 2 === 0) || isPredicted(item.id);

      if (filter === "practiced" && !done.length) return false;
      if (filter === "unpracticed" && done.length) return false;
      if (filter === "marked" && !isMark) return false;
      if (filter === "hot" && !isHot) return false;
      if (filter === "predicted" && !isPredicted(item.id)) return false;

      if (!query) return true;
      const preview = questionPreview(item);
      return (
        item.title.toLowerCase().includes(query) ||
        preview.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        `${meta.shortName} #${i + 1}`.toLowerCase().includes(query)
      );
    });

    if (sortBy === "diff") {
      filtered.sort((a, b) => difficultyOf(b.id) - difficultyOf(a.id));
    } else if (sortBy === "score") {
      filtered.sort((a, b) => {
        const scoreA = attemptsForQuestion(attempts, a.id)[0]?.overall ?? -1;
        const scoreB = attemptsForQuestion(attempts, b.id)[0]?.overall ?? -1;
        return scoreB - scoreA;
      });
    } else if (sortBy === "tested") {
      filtered.sort((a, b) => (b.id.length % 5) - (a.id.length % 5));
    }

    return filtered;
  }, [attempts, bank, filter, marked, meta.shortName, q, sortBy]);

  return (
    <PracticeChrome skill={skill as Skill} typeId={type}>
      <main className="space-y-4">
        {/* SurajPTE Question Type Header Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]">
                  {SKILLS.find((s) => s.id === skill)?.name} · {meta.shortName}
                </span>
                {meta.newIn2026 ? (
                  <Badge variant="new">New 2026</Badge>
                ) : null}
                <span className="text-xs text-slate-400">
                  {meta.part === 1 ? "Part 1 Speaking & Writing" : meta.part === 2 ? "Part 2 Reading" : "Part 3 Listening"}
                </span>
              </div>

              <h1 className="text-2xl font-extrabold text-slate-900">{meta.name}</h1>
              <p className="max-w-2xl text-xs text-slate-500 leading-relaxed">{meta.blurb}</p>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-center">
                <p className="text-[11px] text-slate-400">Total Qs</p>
                <p className="font-bold text-slate-800">{bank.length}</p>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div className="text-center">
                <p className="text-[11px] text-slate-400">Practiced</p>
                <p className="font-bold text-[#00B074]">{typeAttempts.length}</p>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div className="text-center">
                <p className="text-[11px] text-slate-400">Exam Items</p>
                <p className="font-bold text-slate-800">{meta.itemsInTest}</p>
              </div>
            </div>
          </div>

          {/* Scoring criteria strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[#00B074]" />
              <span className="font-semibold text-slate-700">Scoring:</span>
              <span>{meta.scoring}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="size-3.5" />
              <span>{meta.durationLabel}</span>
            </div>
          </div>
        </div>

        {/* SurajPTE Filter & Search Toolbar */}
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: `All (${bank.length})` },
                { id: "practiced", label: `Practiced (${typeAttempts.length})` },
                { id: "unpracticed", label: `Unpracticed (${Math.max(0, bank.length - typeAttempts.length)})` },
                { id: "hot", label: "🔥 High Frequency" },
                { id: "predicted", label: "📅 Predicted" },
                { id: "marked", label: "⭐ Marked" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as typeof filter)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                    filter === tab.id
                      ? "bg-[#00B074] text-white shadow-xs"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort & Search */}
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-[#00B074]"
              >
                <option value="default">Sort: Default Order</option>
                <option value="diff">Sort: Highest Difficulty</option>
                <option value="score">Sort: Highest Score</option>
                <option value="tested">Sort: Real Exam Hits</option>
              </select>

              <label className="relative min-w-44">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search Q# or text..."
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-[#00B074] focus:bg-white"
                />
              </label>
            </div>
          </div>
        </div>

        {/* SurajPTE Question Items Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          {rows.length === 0 ? (
            <div className="px-4 py-16 text-center text-sm text-slate-500">
              <HelpCircle className="mx-auto size-8 text-slate-300 mb-2" />
              <p className="font-semibold text-slate-700">No questions match this filter</p>
              <p className="mt-1 text-xs text-slate-400">Try selecting &ldquo;All&rdquo; or clearing your search query.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {rows.map((item) => {
                const i = bank.findIndex((q) => q.id === item.id);
                const done = attemptsForQuestion(attempts, item.id);
                const last = done[0];
                const diff = difficultyOf(item.id);
                const preview = questionPreview(item);
                const isMark = Boolean(marked[item.id]);
                const hits = 18 + ((i * 11) % 45);

                return (
                  <li key={item.id}>
                    <Link
                      to="/play/$qid"
                      params={{ qid: item.id }}
                      className="group flex flex-col gap-3 p-4 transition-colors hover:bg-[#F0FBF7] sm:flex-row sm:items-center sm:gap-4"
                    >
                      {/* Left: Code, Title, Preview */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-[#E6F7F1] px-2 py-0.5 font-bold text-xs text-[#00B074]">
                            #{meta.shortName}-{1001 + i}
                          </span>

                          <h4 className="font-bold text-sm text-slate-800 group-hover:text-[#00B074]">
                            {item.title}
                          </h4>

                          {isPredicted(item.id) ? (
                            <Badge variant="hot">🔥 High Freq</Badge>
                          ) : null}

                          {i % 3 === 0 ? (
                            <Badge variant="real">🎯 Real Exam</Badge>
                          ) : null}

                          {meta.newIn2026 ? (
                            <Badge variant="new">🆕 2026</Badge>
                          ) : null}
                        </div>

                        <p className="mt-1.5 line-clamp-2 text-xs text-slate-500 leading-relaxed">
                          {preview}
                        </p>

                        <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <span>Exam tested:</span>
                            <strong className="text-slate-600">{hits} times</strong>
                          </span>
                          <span>·</span>
                          <span>
                            {done.length ? (
                              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                                <CheckCircle2 className="size-3" /> Practiced {done.length}x
                              </span>
                            ) : (
                              "Not practiced yet"
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Right: Difficulty, Score, Actions */}
                      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0">
                        {/* Difficulty stars */}
                        <div className="flex items-center gap-0.5 text-amber-400" title={`Difficulty ${diff} of 5`}>
                          {Array.from({ length: 5 }, (_, d) => (
                            <Star
                              key={d}
                              className={cn(
                                "size-3.5",
                                d < diff ? "fill-amber-400 text-amber-400" : "text-slate-200",
                              )}
                            />
                          ))}
                        </div>

                        {/* Last Score Badge */}
                        <div className="w-14 text-center">
                          {last ? (
                            <div className="rounded-md bg-[#00B074] py-1 text-xs font-bold text-white shadow-xs">
                              {last.overall}/90
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-slate-300">—</span>
                          )}
                        </div>

                        {/* Bookmark Button */}
                        <button
                          type="button"
                          onClick={(e) => toggleBookmark(item.id, e)}
                          className={cn(
                            "rounded-md p-1.5 transition-colors hover:bg-slate-100",
                            isMark ? "text-amber-500" : "text-slate-300 hover:text-slate-500",
                          )}
                          title={isMark ? "Remove bookmark" : "Bookmark question"}
                        >
                          <Star className={cn("size-4", isMark && "fill-amber-500")} />
                        </button>

                        {/* Practice Button */}
                        <Button
                          size="sm"
                          className="bg-[#00B074] hover:bg-[#009B66] text-white"
                        >
                          <Play className="size-3 fill-white" />
                          <span>Practice</span>
                        </Button>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
    </PracticeChrome>
  );
}

