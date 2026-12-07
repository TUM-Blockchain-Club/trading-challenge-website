import Image from "next/image";
import { clubLinks } from "@/lib/content";

export function FinalSections() {
  return <>
    <section id="register" className="mx-auto w-full max-w-[90rem] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="rounded-3xl bg-red-700 p-7 sm:p-12">
        <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Registration</h2>
        <p className="mt-4 max-w-xl text-lg">The opening date, entry rules and eligible markets will be announced here.</p>
      </div>
    </section>
    <footer className="border-t border-white/12">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-6 px-5 py-8 sm:px-8 lg:px-12">
        <a href={clubLinks.website} aria-label="TUM Blockchain Club website">
          <Image src="/brand/tbc-wordmark.svg" alt="TUM Blockchain Club" width={220} height={55} className="h-auto w-48" />
        </a>
        <a href={clubLinks.imprint} className="text-white/70 hover:text-white">Imprint</a>
      </div>
    </footer>
  </>;
}
