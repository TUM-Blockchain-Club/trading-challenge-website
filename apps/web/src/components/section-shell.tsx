import type { ReactNode } from "react";

export function SectionShell({ id, title, children }: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-[90rem] scroll-mt-8 px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <h2 className="mb-7 max-w-4xl border-t border-white/15 pt-5 text-balance text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
