import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-10", className)} aria-hidden>
      <circle cx="20" cy="20" r="20" className="fill-primary" />
      <path
        d="M12 18.5c0-4.2 3.4-7 8-7s8 2.8 8 7c0 1.1-.2 2.1-.6 3l1.8 1.2c.4.3.5.9.2 1.3l-1.4 1.7c-.3.4-.9.5-1.3.2l-1.2-.8c-1.4 1.6-3.3 2.5-5.5 2.5s-4.1-.9-5.5-2.5l-1.2.8c-.4.3-1 .2-1.3-.2L11 24c-.3-.4-.2-1 .2-1.3l1.8-1.2c-.4-.9-.6-1.9-.6-3z"
        className="fill-primary-fg"
      />
      <circle cx="16.4" cy="18.2" r="1.15" className="fill-primary" />
      <circle cx="23.6" cy="18.2" r="1.15" className="fill-primary" />
      <path d="M17.4 22.1c.8.7 1.7 1 2.6 1s1.8-.3 2.6-1" className="stroke-primary" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path
        d="M10 17.2c0-3.4 2-5.6 4.6-6.2M30 17.2c0-3.4-2-5.6-4.6-6.2"
        className="stroke-primary-fg"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="10" cy="17.4" r="2.1" className="fill-primary-fg" />
      <circle cx="30" cy="17.4" r="2.1" className="fill-primary-fg" />
    </svg>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <BrandMark />
      <span className="leading-tight">
        <span className="block text-lg font-bold tracking-tight text-fg">Meridian</span>
        {!compact ? (
          <span className="block text-xs font-medium text-fg-subtle">PTE is made easy</span>
        ) : null}
      </span>
    </Link>
  );
}
