import { cn } from "@/lib/utils";

export function Progress({
  value,
  className,
  barClassName,
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-paper-3", className)}>
      <div
        className={cn("h-full rounded-full bg-primary transition-[width] duration-250 ease-out", barClassName)}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}
