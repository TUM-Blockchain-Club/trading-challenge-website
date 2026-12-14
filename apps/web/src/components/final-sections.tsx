import Image from "next/image";
import { FooterWordmark } from "@/components/footer-wordmark";
import { SectionShell } from "@/components/section-shell";
import { clubLinks, faqs, navigation } from "@/lib/content";

export function FinalSections() {
  return (
    <>
      <SectionShell id="faq" title="Frequently asked questions">
        {faqs.map((item) => (
          <details key={item.question} className="group border-b border-white/12">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-medium tracking-tight transition-colors marker:content-none hover:text-violet-200 sm:text-xl">
              {item.question}
              <span className="text-2xl font-light text-violet-200 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="max-w-2xl pb-6 leading-7 text-white/70">{item.answer}</p>
          </details>
        ))}
      </SectionShell>

      <section id="register" className="mx-auto w-full max-w-[86rem] px-5 pt-6 pb-16 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-red-300/25 bg-linear-to-br from-[#681420] via-[#371021] to-[#231140] p-6 sm:p-12">
          <div className="data-grid absolute inset-0 opacity-35" aria-hidden="true" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-5xl">Registration isn’t open yet</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/80">
                The opening date is still to come. Save March 1–21 for online trading and April 3 for the Munich finale.
              </p>
            </div>
            <a href="/trading-challenge-2027.ics" download className="inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-violet-200">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <rect x="2" y="4" width="16" height="14" rx="3" /><path d="M6 2v4m8-4v4M2 9h16m-8 2v5m-2.5-2.5h5" />
              </svg>
              Save dates (.ics)
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-(--carbon)">
        <div className="mx-auto flex max-w-[86rem] flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8 lg:px-12">
          <a href={clubLinks.website} target="_blank" rel="noreferrer" aria-label="Open the TUM Blockchain Club website">
            <Image src="/brand/tbc-wordmark.svg" alt="TUM Blockchain Club" width={220} height={55} className="h-auto w-44" />
          </a>
          <div className="flex w-full flex-wrap justify-between gap-x-2 gap-y-1 sm:w-auto sm:gap-x-5">
            {navigation.map(item => (
              <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-sm text-white/75 transition hover:text-white">{item.label}</a>
            ))}
            <a href={clubLinks.imprint} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm text-white/75 transition hover:text-white">Imprint</a>
          </div>
          <p className="text-sm text-white/65">© {new Date().getFullYear()} TUM Blockchain Club</p>
        </div>
        <FooterWordmark />
      </footer>
    </>
  );
}
