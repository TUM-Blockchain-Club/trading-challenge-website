import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-[90rem] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-12",
        className,
      )}
    >
      {(eyebrow || title || intro) && (
        <header className="mb-10 grid gap-5 border-t border-white/12 pt-5 lg:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)]">
          <div>
            {eyebrow && (
              <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-red-400">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="max-w-3xl text-balance text-4xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            )}
          </div>
          {intro && (
            <p className="self-end text-pretty text-base leading-7 text-white/58 sm:text-lg">
              {intro}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
