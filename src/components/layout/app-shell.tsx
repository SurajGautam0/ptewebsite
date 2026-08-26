import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/layout/site-chrome";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  footer = true,
}: {
  children: ReactNode;
  dark?: boolean;
  footer?: boolean;
}) {
  return (
    <div className={cn("flex min-h-dvh flex-col bg-paper-2 text-fg")}>
      <SiteHeader />
      {children}
      {footer ? <SiteFooter /> : null}
    </div>
  );
}
