import { NewsletterDialog } from "./newsletter-dialog";
import Image from "next/image";
import { clubLinks, faqs, organizerName } from "@/lib/content";

export function FinalSections() {
  return (
    <>
      <section id="faq" className="market-section grid items-start gap-8 md:grid-cols-[2fr_3fr]">
        <h2 className="market-title max-w-[14ch]">Frequently asked questions</h2>
        <div className="border-t border-(--line)">
          {faqs.map((item) => (
            <details key={item.question} className="group border-b border-(--line)">
              <summary className="flex list-none items-center justify-between gap-5 py-5 text-lg font-medium tracking-tight transition-colors marker:content-none hover:text-(--steady) sm:text-xl">
                {item.question}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor"
                  className="shrink-0 text-(--steady) transition-transform group-open:rotate-45">
                  <path d="M1 10h18M10 1v18" strokeWidth="1.5" />
                </svg>
              </summary>
              <p className="max-w-[61ch] pb-6 leading-relaxed text-white/75">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="register" className="market-section grid items-center gap-y-7 md:grid-cols-[5fr_7fr]">
        <div className="md:pr-5">
          <p className="market-label mb-3">Trading Challenge 2027</p>
          <h2 className="market-title">Registration</h2>
          <p className="mt-5 max-w-[42ch] text-pretty leading-relaxed text-white/75 md:text-lg">
            Registration hasn’t opened yet. Sign up for email updates to hear when entries open.
          </p>
          <a href={clubLinks.newsletter} aria-haspopup="dialog" aria-controls="newsletter" className="market-action group mt-7">
            Get registration updates
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        </div>
        <div className="market-field border-y border-(--line)">
          <Image src="/point-bull.webp" alt="" width={1774} height={887} unoptimized
            className="market-drawing w-full mix-blend-screen" />
        </div>
      </section>

      <NewsletterDialog />

      <footer className="border-t border-(--line) bg-(--carbon)">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-(--gutter) py-6 text-sm text-white/70">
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
