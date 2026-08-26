import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <svg viewBox="0 0 44 44" className="size-9" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        {/* ApeUni Emerald Badge background */}
        <rect width="44" height="44" rx="11" className="fill-[#00B074]" />
        
        {/* Headphone Arch */}
        <path
          d="M9 22C9 14.82 14.82 9 22 9C29.18 9 35 14.82 35 22"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        
        {/* Headphone Earcups */}
        <rect x="7" y="19" width="4.5" height="9" rx="2.25" fill="#FFFFFF" />
        <rect x="32.5" y="19" width="4.5" height="9" rx="2.25" fill="#FFFFFF" />
        
        {/* Ape / Monkey Face Contour */}
        <path
          d="M13 23.5C13 18.5 17 14.5 22 14.5C27 14.5 31 18.5 31 23.5C31 29 27 33 22 33C17 33 13 29 13 23.5Z"
          fill="#FFFFFF"
        />
        
        {/* Monkey Face inner heart/mask */}
        <path
          d="M15 25C15 20.5 18 17.5 22 19.5C26 17.5 29 20.5 29 25C29 29.5 25.5 31.8 22 31.8C18.5 31.8 15 29.5 15 25Z"
          fill="#00B074"
        />
        
        {/* Expressive Eyes */}
        <circle cx="19" cy="24" r="1.6" fill="#FFFFFF" />
        <circle cx="25" cy="24" r="1.6" fill="#FFFFFF" />
        
        {/* Cute Nose / Smile */}
        <path
          d="M20.5 27.5C21 28.2 23 28.2 23.5 27.5"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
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
          <span className="text-xl font-extrabold tracking-tight text-slate-800">
            APE<span className="text-[#00B074]">Uni</span>
          </span>
          <span className="rounded bg-[#00B074]/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00B074]">
            PTE AI
          </span>
        </div>
        {!compact ? (
          <span className="mt-0.5 text-[11px] font-medium text-slate-400">
            AI Practice Platform
          </span>
        ) : null}
      </div>
    </Link>
  );
}

