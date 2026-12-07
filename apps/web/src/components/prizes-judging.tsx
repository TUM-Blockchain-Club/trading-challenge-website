import { SectionShell } from "@/components/section-shell";

export function PrizesJudging() {
  return (
    <SectionShell id="prizes" eyebrow="Prizes" title="Prizes for both rankings.">
      <div className="grid gap-8 rounded-3xl border border-white/12 bg-gradient-to-br from-violet-950/45 to-black p-8 sm:p-12 md:grid-cols-2">
        <div>
          <p className="font-mono text-sm text-red-300">Sponsor funding sought</p>
          <p className="mt-4 text-6xl font-medium tracking-tight">€6,000</p>
        </div>
        <div>
          <h3 className="mb-4 text-xl">Prize funding</h3>
          <p className="mt-4 max-w-md text-white/65">The club is seeking €6,000 in sponsor funding for prizes across both leaderboards. Award amounts depend on the funding secured.</p>
        </div>
      </div>
    </SectionShell>
  );
}
