import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BarChart3, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  const nav = dark
    ? "inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-on-ink-muted hover:text-on-ink"
    : "inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-fg-muted hover:text-fg";
  return (
    <div className={cn("min-h-dvh", dark ? "bg-ink text-on-ink" : "bg-paper text-fg")}>
      <header
        className={cn(
          "sticky top-0 z-30 border-b",
          dark ? "border-line-ink bg-ink/90 backdrop-blur-sm" : "border-line bg-paper/90 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span
              className={cn(
                "grid size-8 place-items-center rounded-sm font-display text-sm font-semibold",
                dark ? "bg-paper text-ink" : "bg-ink text-paper",
              )}
            >
              M
            </span>
            <span className="font-display text-lg tracking-tight">
              Meridian <span className={dark ? "text-steel-2" : "text-steel"}>PTE</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            <Link to="/" className={nav}>
              <BookOpen className="size-4" />
              Practice
            </Link>
            <Link to="/scores" className={nav}>
              <BarChart3 className="size-4" />
              Scores
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
