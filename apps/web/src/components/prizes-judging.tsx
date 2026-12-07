import { SectionShell } from "@/components/section-shell";

export function PrizesJudging() {
  return (
    <SectionShell id="prizes" title="Prize funding">
      <p className="flex flex-wrap items-baseline gap-x-6 gap-y-3 rounded-3xl border border-white/12 bg-gradient-to-br from-violet-950/45 to-black p-7 sm:p-10">
        <strong className="text-6xl font-medium tracking-tight">€6,000</strong>
        <span className="text-lg text-white/75">in sponsorship sought for prizes across both rankings.</span>
      </p>
    </SectionShell>
  );
}
