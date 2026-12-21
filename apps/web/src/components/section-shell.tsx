import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionShell({ id, eyebrow, title, aside, children, className }: SectionShellProps) {
  return (
    <section id={id} className={cn("market-section", className)}>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-9">
        <div>
          {eyebrow && <p className="market-label mb-3">{eyebrow}</p>}
          <h2 className="market-title">{title}</h2>
        </div>
        {aside}
      </header>
      {children}
    </section>
  );
}
