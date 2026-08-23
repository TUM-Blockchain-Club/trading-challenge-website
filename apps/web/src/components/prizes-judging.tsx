import { SectionShell } from "@/components/section-shell";

const awards = [
  { label: "Performance", title: "Top absolute return", accent: "text-red-400" },
  { label: "Risk", title: "Top risk-adjusted return", accent: "text-violet-300" },
  { label: "Finale", title: "Best strategy defense", accent: "text-amber-300" },
] as const;

export function PrizesJudging() {
  return <>
    <SectionShell id="prizes" eyebrow="Recognition" title="Three ways to prove an edge." intro="Prize amounts and final award categories are still being finalized. The current concept recognizes outcome, discipline, and explanation.">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[radial-gradient(circle_at_75%_20%,rgba(124,58,237,.2),transparent_26%),linear-gradient(145deg,#13090c,#08070b_58%)] p-7 sm:p-10 lg:p-14">
        <div className="absolute right-[-5rem] top-[-8rem] size-72 rounded-full border-[3rem] border-red-500/8" aria-hidden="true" />
        <div className="relative grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div><p className="font-mono text-[.65rem] uppercase tracking-[.2em] text-red-300">Total prize pool</p><p className="mt-4 text-[clamp(4rem,9vw,8rem)] font-medium leading-none tracking-[-.075em]">TBA</p><p className="mt-5 max-w-sm text-sm leading-6 text-white/45">The prize pool will be published with the confirmed challenge rules and partners.</p></div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">{awards.map((award, index) => <article key={award.label} className="flex min-h-64 flex-col justify-between bg-black/35 p-6 backdrop-blur"><span className={`font-mono text-xs ${award.accent}`}>0{index + 1}</span><div><p className="font-mono text-[.6rem] uppercase tracking-[.16em] text-white/34">{award.label}</p><h3 className="mt-3 text-xl font-medium leading-tight tracking-[-.035em]">{award.title}</h3></div></article>)}</div>
        </div>
      </div>
    </SectionShell>

    <SectionShell eyebrow="Finale jury" title="Results meet scrutiny." intro="The live finale is designed to reward traders who can make their decisions legible. Judge appointments will be announced once confirmed.">
      <div className="grid gap-5 md:grid-cols-3">{["Market practitioner", "Risk specialist", "TBC representative"].map((role, index) => <article key={role} className="group border-t border-white/14 pt-4"><div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(145deg,rgba(239,68,68,.12),rgba(124,58,237,.08)_55%,rgba(255,255,255,.02))]"><div className="data-grid absolute inset-0 opacity-25" /><span className="absolute bottom-5 left-5 grid size-14 place-items-center rounded-full border border-white/15 bg-black/35 font-mono text-sm text-white/45 backdrop-blur">J0{index + 1}</span></div><p className="mt-5 font-mono text-[.62rem] uppercase tracking-[.15em] text-red-400">Judge TBA</p><h3 className="mt-2 text-xl font-medium tracking-[-.03em]">{role}</h3></article>)}</div>
    </SectionShell>
  </>;
}
