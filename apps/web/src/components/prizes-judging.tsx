import { SectionShell } from "@/components/section-shell";

export function PrizesJudging() {
  return (
    <SectionShell id="prizes" eyebrow="Prizes" title="Prize funding">
      <div className="grid items-center gap-6 rounded-2xl border border-white/12 bg-linear-to-br from-violet-950/45 to-black p-6 sm:p-10 md:grid-cols-2">
        <div>
          <p className="font-mono text-sm tracking-wider text-red-200 uppercase">Sponsorship goal</p>
          <p className="mt-2 text-6xl font-medium tracking-tight">€6,000</p>
        </div>
        <div>
          <p className="max-w-md leading-7 text-white/75">We’re seeking sponsors for both rankings. Individual awards depend on the funding we secure.</p>
          <a href="mailto:trading@tum-blockchain.com?subject=Trading%20Challenge%202027%20partnership%20inquiry"
            className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-red-300">
            Partner with us
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </div>
      </div>
    </SectionShell>
  );
}
