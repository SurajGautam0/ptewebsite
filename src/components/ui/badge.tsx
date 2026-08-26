import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary-light text-primary border border-primary/20",
        primary: "bg-primary-light text-primary border border-primary/20",
        steel: "bg-paper-3 text-fg-muted",
        new: "bg-emerald-50 text-emerald-600 border border-emerald-200",
        muted: "bg-paper-3 text-fg-muted",
        ink: "bg-ink text-white",
        warn: "bg-amber-50 text-amber-600 border border-amber-200",
        hot: "bg-orange-50 text-orange-600 border border-orange-200",
        real: "bg-blue-50 text-blue-600 border border-blue-200",
        ai: "bg-purple-50 text-purple-600 border border-purple-200",
        vip: "bg-gradient-to-r from-amber-400 to-orange-400 text-white font-bold shadow-xs",
        score: "bg-primary text-white font-bold tabular-nums",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
