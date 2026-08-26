import { Link } from "@tanstack/react-router";
import { Sparkles, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#009663] to-[#00B074] shadow-sm text-white", className)}>
      <svg viewBox="0 0 32 32" className="size-5.5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Modern S & Sparkle Monogram */}
        <path d="M10 9.5C10 7.8 11.5 6.5 13.5 6.5H19C21.2 6.5 23 8.3 23 10.5C23 12.8 21.2 14.5 19 14.5H13C10.8 14.5 9 16.2 9 18.5C9 20.8 10.8 22.5 13 22.5H18.5C20.5 22.5 22 21.2 22 19.5" />
        <circle cx="22" cy="7" r="1.5" className="fill-amber-300 stroke-none" />
      </svg>
    </div>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <BrandMark />
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Suraj<span className="text-[#00B074]">PTE</span>
          </span>
          <span className="rounded bg-[#E6F7F1] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00B074]">
            AI Pro
          </span>
        </div>
        {!compact ? (
          <span className="mt-0.5 text-[11px] font-medium text-slate-400">
            Official PTE AI Practice Platform
          </span>
        ) : null}
      </div>
    </Link>
  );
}


