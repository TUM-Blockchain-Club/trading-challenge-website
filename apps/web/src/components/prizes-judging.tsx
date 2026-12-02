import { SectionShell } from "@/components/section-shell";

export function PrizesJudging() {
  return (
    <SectionShell id="prizes" eyebrow="Prizes" title="Two rankings. Six podium places.">
      <div className="grid gap-8 rounded-3xl border border-white/12 bg-gradient-to-br from-violet-950/45 to-black p-8 sm:p-12 md:grid-cols-2">
        <div>
          <p className="font-mono text-sm text-red-300">Proposed cash prize pool</p>
          <p className="mt-4 text-6xl font-medium tracking-tight">€6,000</p>
          <p className="mt-4 max-w-md text-white/65">The plan depends on sponsor funding. Final prizes and travel support will be announced with the rules.</p>
        </div>
        <div>
          <h3 className="mb-4 text-xl">Proposed awards per ranking</h3>
          {[["First place", "€1,500"], ["Second place", "€1,000"], ["Third place", "€500"]].map(([place, amount]) => (
            <p key={place} className="flex justify-between border-t border-white/15 py-3"><span>{place}</span><span className="font-mono">{amount}</span></p>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
