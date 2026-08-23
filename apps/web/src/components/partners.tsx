import Image from "next/image";
import { SectionShell } from "@/components/section-shell";
import { clubLinks } from "@/lib/content";

const partnerSlots = ["Title partner", "Trading platform", "Knowledge partner", "Prize partner"] as const;

export function Partners() {
  return <SectionShell eyebrow="Partners" title="Built with the market around us." intro="Partner discussions are ongoing. The slots below are deliberately placeholders—not confirmed organizations.">
    <div className="grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
      {partnerSlots.map((slot) => <div key={slot} className="grid min-h-44 place-items-center bg-[#08070b] p-6 text-center"><div><div className="mx-auto grid h-12 w-28 place-items-center rounded-md border border-dashed border-white/16 font-mono text-[.65rem] uppercase tracking-[.15em] text-white/25">Logo TBA</div><p className="mt-5 font-mono text-[.58rem] uppercase tracking-[.14em] text-white/35">{slot}</p></div></div>)}
    </div>
    <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-center"><div><p className="font-mono text-[.6rem] uppercase tracking-[.16em] text-white/32">Organized by</p><a href={clubLinks.website} target="_blank" rel="noreferrer" className="mt-4 block w-fit rounded-sm" aria-label="Open the TUM Blockchain Club website"><Image src="/brand/tbc-wordmark.svg" alt="TUM Blockchain Club" width={210} height={50} className="h-auto w-48 sm:w-52" /></a></div><p className="max-w-md text-sm leading-6 text-white/42">Interested in supporting student traders, market education, or the live finale? Partnership details will be available with the confirmed challenge package.</p></div>
  </SectionShell>;
}
