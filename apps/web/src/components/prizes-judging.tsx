import { clubLinks } from "@/lib/content";
import { Trophy } from "./trophy";

export function PrizesJudging() {
  return (
    <section id="prizes" className="market-section grid items-center gap-8 md:grid-cols-2 md:gap-0">
      <div className="md:pr-(--gutter)">
        <h2 className="market-label">Prize funding · Sponsorship goal</h2>
        <p className="mt-4 text-[clamp(4rem,8vw,7rem)] leading-none font-[550] tracking-[-.045em]">€6,000</p>
        <p className="mt-5 max-w-[43ch] text-pretty leading-relaxed text-white/75 md:text-lg">
          We’re seeking sponsors for prizes across both rankings. Individual awards depend on the funding we secure.
        </p>
        <a href={clubLinks.partnership} className="market-action mt-7">
          Partner with us
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
          </svg>
        </a>
      </div>
      <Trophy />
    </section>
  );
}
