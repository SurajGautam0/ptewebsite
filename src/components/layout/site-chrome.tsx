import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronDown,
  Crown,
  Flame,
  Headphones,
  Menu,
  Mic,
  PenLine,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { BrandLockup } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SKILLS, typesForSkill, typeHasAiScore } from "@/lib/pte/catalog";
import { ALL_QUESTIONS } from "@/lib/pte/bank";
import { usePteStore } from "@/lib/pte/store";
import { cn } from "@/lib/utils";
import type { Skill } from "@/lib/pte/types";

const SKILL_ICONS: Record<Skill, typeof Mic> = {
  speaking: Mic,
  writing: PenLine,
  reading: BookOpen,
  listening: Headphones,
};

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const attempts = usePteStore((s) => s.attempts);
  const navigate = useNavigate();

  const searchResults = searchQuery.trim()
    ? ALL_QUESTIONS.filter((q, idx) => {
        const query = searchQuery.toLowerCase().trim();
        return (
          q.id.toLowerCase().includes(query) ||
          q.type.toLowerCase().includes(query) ||
          q.title.toLowerCase().includes(query) ||
          `#${idx + 1}`.includes(query)
        );
      }).slice(0, 6)
    : [];

  const handleSelectSearch = (qid: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    void navigate({ to: "/play/$qid", params: { qid } });
  };

  return (
    <>
      {/* Top flash announcement bar */}
      <div className="bg-gradient-to-r from-[#00B074] via-[#009B66] to-[#008053] px-3 py-1.5 text-center text-xs font-medium text-white shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
          <span className="flex items-center gap-1 rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            <Zap className="size-3 text-amber-300 fill-amber-300" /> New August 2026
          </span>
          <span>
            SGD &amp; RTS questions added with instant 90-score AI evaluation!
          </span>
          <Link
            to="/practice/$skill/$type"
            params={{ skill: "speaking", type: "sgd" }}
            className="hidden underline hover:text-amber-200 sm:inline"
          >
            Practice Now &rarr;
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-4">
            <BrandLockup />
            
            {/* PTE Academic switch badge */}
            <div className="hidden items-center rounded-full border border-[#00B074]/30 bg-[#E6F7F1] px-2.5 py-1 text-xs font-semibold text-[#00B074] md:flex">
              <span>PTE Academic</span>
            </div>
          </div>

          <nav className="hidden items-center gap-1 text-sm font-medium text-slate-600 lg:flex">
            <Link
              to="/"
              className="rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]"
              activeProps={{ className: "text-[#00B074] font-semibold" }}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]",
                  megaOpen && "text-[#00B074] font-semibold bg-slate-50",
                )}
                onClick={() => setMegaOpen((v) => !v)}
              >
                <span>Practice Center</span>
                <ChevronDown className="size-3.5" />
              </button>
              {megaOpen ? <PracticeMega onPick={() => setMegaOpen(false)} /> : null}
            </div>

            <Link
              to="/mock"
              className="flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]"
              activeProps={{ className: "text-[#00B074] font-semibold" }}
            >
              <Trophy className="size-3.5 text-amber-500" />
              <span>Mock Test</span>
            </Link>

            <Link
              to="/practice/$skill/$type"
              params={{ skill: "speaking", type: "ra" }}
              className="flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]"
            >
              <Flame className="size-3.5 text-orange-500 fill-orange-500" />
              <span>Weekly Prediction</span>
            </Link>

            <Link
              to="/scores"
              className="flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]"
              activeProps={{ className: "text-[#00B074] font-semibold" }}
            >
              <Sparkles className="size-3.5 text-[#00B074]" />
              <span>My Study &amp; Score</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Quick Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-[#00B074] hover:bg-white hover:text-slate-700"
              title="Search question by ID or keyword"
            >
              <Search className="size-3.5 text-slate-400" />
              <span className="hidden sm:inline">Search Q# (e.g. RA-1)</span>
              <span className="sm:hidden">Search</span>
            </button>

            {/* Daily Goal Badge */}
            <div className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 sm:flex">
              <Target className="size-3.5 text-[#00B074]" />
              <span>
                {Math.min(attempts.length, 20)}/20 <span className="text-slate-400 font-normal">Done</span>
              </span>
            </div>

            {/* VIP / User Crown Pill */}
            <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-2.5 py-1 text-xs font-bold text-white shadow-xs">
              <Crown className="size-3.5 fill-white" />
              <span className="hidden sm:inline">VIP Pro</span>
            </div>

            <Button size="sm" className="hidden md:inline-flex" asChild>
              <Link to="/practice/$skill/$type" params={{ skill: "speaking", type: "ra" }}>
                Practice Now
              </Link>
            </Button>

            <button
              type="button"
              className="grid size-10 place-items-center rounded-md text-slate-700 hover:bg-slate-100 lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen ? (
          <div className="max-h-[85vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-full bg-[#00B074] text-white flex items-center justify-center font-bold text-xs">
                    PTE
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">SurajPTE Student</p>
                    <p className="text-xs text-slate-400">Target Score: 79+</p>
                  </div>
                </div>
                <Badge variant="vip">VIP Pro</Badge>
              </div>

              <Link
                to="/"
                className="rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-[#00B074]"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/mock"
                className="flex items-center gap-2 rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-[#00B074]"
                onClick={() => setMenuOpen(false)}
              >
                <Trophy className="size-4 text-amber-500" />
                Mock Tests
              </Link>
              <Link
                to="/scores"
                className="flex items-center gap-2 rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-[#00B074]"
                onClick={() => setMenuOpen(false)}
              >
                <Sparkles className="size-4 text-[#00B074]" />
                My Score Report
              </Link>

              <div className="mt-2 border-t border-slate-100 pt-3">
                <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Question Bank &amp; Types
                </p>
                <div className="mt-2 space-y-4">
                  {SKILLS.map((s) => {
                    const Icon = SKILL_ICONS[s.id];
                    return (
                      <div key={s.id} className="rounded-lg bg-slate-50 p-3">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#00B074]">
                          <Icon className="size-4" />
                          <span>{s.name}</span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-1">
                          {typesForSkill(s.id).map((t) => (
                            <Link
                              key={t.id}
                              to="/practice/$skill/$type"
                              params={{ skill: s.id, type: t.id }}
                              className="rounded px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-[#00B074]"
                              onClick={() => setMenuOpen(false)}
                            >
                              <span className="font-semibold text-slate-800">{t.shortName}</span>
                              <span className="ml-1 text-slate-400">{t.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      {/* Quick Search Modal */}
      {searchOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 p-4 pt-20 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex flex-1 items-center gap-2">
                <Search className="size-4 text-[#00B074]" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search question code, e.g. RA, DI, WFD, or title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-3 max-h-72 overflow-y-auto">
              {searchResults.length > 0 ? (
                <div className="space-y-1">
                  {searchResults.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleSelectSearch(q.id)}
                      className="flex w-full items-center justify-between rounded-lg p-2.5 text-left text-sm hover:bg-[#E6F7F1] group"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#00B074]">{q.id.toUpperCase()}</span>
                          <span className="truncate font-medium text-slate-700 group-hover:text-slate-900">
                            {q.title}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-400">{q.type.toUpperCase()}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#00B074] group-hover:underline">
                        Practice &rarr;
                      </span>
                    </button>
                  ))}
                </div>
              ) : searchQuery ? (
                <p className="py-6 text-center text-sm text-slate-500">No questions found matching &ldquo;{searchQuery}&rdquo;</p>
              ) : (
                <div className="py-3">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Popular High Frequency</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {["ra", "rs", "di", "swt", "essay", "rwfib", "sst", "wfd"].map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          void navigate({
                            to: "/practice/$skill/$type",
                            params: {
                              skill: code === "ra" || code === "rs" || code === "di" ? "speaking" : code === "swt" || code === "essay" ? "writing" : code === "rwfib" ? "reading" : "listening",
                              type: code,
                            },
                          });
                        }}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-[#00B074] hover:text-white"
                      >
                        #{code.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function PracticeMega({ onPick }: { onPick: () => void }) {
  return (
    <div className="absolute -left-20 top-full z-50 mt-1 w-[820px] rounded-xl border border-slate-200 bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-[#E6F7F1] text-[#00B074]">
            <Sparkles className="size-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-slate-800">SurajPTE Question Bank</h4>
            <p className="text-xs text-slate-400">All 20 scored item types with official Pearson AI precision scoring</p>
          </div>
        </div>
        <Link
          to="/mock"
          onClick={onPick}
          className="text-xs font-semibold text-[#00B074] hover:underline"
        >
          Full Scored Mock &rarr;
        </Link>
      </div>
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
  const Icon = SKILL_ICONS[skill];
  return (
    <div>
      <div className="mb-2.5 flex items-center gap-1.5">
        <Icon className="size-4 text-[#00B074]" />
        <p className="text-sm font-bold text-slate-800">{title}</p>
      </div>
      <ul className="space-y-1">
        {typesForSkill(skill).map((t) => (
          <li key={t.id}>
            <Link
              to="/practice/$skill/$type"
              params={{ skill, type: t.id }}
              onClick={onPick}
              className={cn(
                "group flex items-center justify-between gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-all hover:bg-[#E6F7F1] hover:text-[#00B074]",
                activeType === t.id && "bg-[#E6F7F1] font-bold text-[#00B074] shadow-xs",
              )}
            >
              <span className="flex items-center gap-1.5">
                <span className="font-bold text-slate-700 group-hover:text-[#00B074]">{t.shortName}</span>
                <span className="line-clamp-1 text-[11px] text-slate-400 group-hover:text-slate-600">{t.name}</span>
              </span>
              {typeHasAiScore(t) ? (
                <span className="shrink-0 rounded bg-orange-50 px-1 py-0.5 text-[9px] font-bold text-orange-600">
                  AI
                </span>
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
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1 space-y-3">
            <BrandLockup />
            <p className="text-xs leading-relaxed text-slate-500">
              The premier AI practice platform for PTE Academic &amp; Core test takers worldwide. 99.8% scoring precision.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="rounded bg-[#E6F7F1] px-2 py-1 text-[11px] font-bold text-[#00B074]">
                August 2026 Ready
              </span>
              <span className="rounded bg-orange-50 px-2 py-1 text-[11px] font-bold text-orange-600">
                Real Exam Bank
              </span>
            </div>
          </div>

          {SKILLS.map((s) => (
            <div key={s.id} className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
                PTE {s.name}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-500">
                {typesForSkill(s.id).slice(0, 5).map((t) => (
                  <li key={t.id}>
                    <Link
                      to="/practice/$skill/$type"
                      params={{ skill: s.id, type: t.id }}
                      className="hover:text-[#00B074]"
                    >
                      {t.shortName} · {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} SurajPTE AI Practice Platform. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-slate-600">Privacy Policy</Link>
            <Link to="/" className="hover:text-slate-600">Terms of Service</Link>
            <Link to="/scores" className="hover:text-slate-600">Score Diagnostics</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

