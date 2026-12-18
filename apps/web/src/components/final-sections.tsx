import Image from "next/image";
import { SectionShell } from "@/components/section-shell";
import { clubLinks, faqs, organizerName } from "@/lib/content";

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

      <section id="register" className="mx-auto max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-12">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Registration</h2>
            <p className="mt-4 max-w-xl text-pretty leading-7 text-white/75">
              Registration hasn’t opened yet. Join the {organizerName} newsletter for event updates. You’ll still need to register here when entries open.
            </p>
          </div>
          <a href={clubLinks.newsletter} className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-red-200">
            Join the newsletter
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-(--carbon)">
        <div className="mx-auto flex max-w-[86rem] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-6 text-sm text-white/70 sm:px-8 lg:px-12">
          <a href={clubLinks.website} className="inline-flex min-h-11 items-center gap-3 hover:text-white">
            <Image src="/brand/tbc-mark-white.png" alt="" width={40} height={40} className="size-10 object-contain" />
            © {new Date().getFullYear()} {organizerName}
          </a>
          <div className="flex items-center gap-6">
            <a href={clubLinks.imprint} className="inline-flex min-h-11 items-center hover:text-white">Imprint</a>
            <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-white">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
