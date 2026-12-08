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
        "mx-auto w-full max-w-[90rem] scroll-mt-24 px-5 py-10 sm:px-8 md:py-20 lg:py-28 lg:px-12",
        className,
      )}
    >
      {(eyebrow || title || intro) && (
        <header className="mb-6 grid gap-4 md:mb-10 md:gap-5 md:pt-5 lg:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)]">
          <div>
            {eyebrow && (
              <p className="mb-3 font-mono md:mb-5 text-sm uppercase tracking-[0.2em] text-red-400">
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
