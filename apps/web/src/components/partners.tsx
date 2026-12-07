import Image from "next/image";
import { SectionShell } from "@/components/section-shell";
import { clubLinks } from "@/lib/content";

const pastPartners = [
  { name: "Ledger", file: "ledger", height: 241, treatment: "invert" },
  { name: "Base", file: "base", height: 183, treatment: "brightness-0 invert" },
  { name: "XRPL Commons", file: "xrpl-commons", height: 160, treatment: "" },
  { name: "Polkadot", file: "polkadot", height: 205, treatment: "invert hue-rotate-180 mix-blend-screen" },
] as const;

export function Partners() {
  return <SectionShell eyebrow="Club partnerships" title="Partners from the 2025 TUM Blockchain Conference" intro="These organizations supported our club’s conference in Munich. Trading Challenge 2027 partnerships are open.">
    <div className="grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
      {pastPartners.map((partner) => (
        <div key={partner.file} className="grid min-h-44 place-items-center bg-[#08070b] p-6 text-center">
          <Image
            src={`/brand/conference-2025/${partner.file}.png`}
            alt={partner.name}
            width={720}
            height={partner.height}
            sizes="176px"
            className={`h-auto max-h-14 w-44 max-w-full object-contain ${partner.treatment}`}
          />
        </div>
      ))}
    </div>
    <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-center"><div><p className="font-mono text-[.6rem] uppercase tracking-[.16em] text-white/32">Organized by</p><a href={clubLinks.website} target="_blank" rel="noreferrer" className="mt-4 block w-fit rounded-sm" aria-label="Open the TUM Blockchain Club website"><Image src="/brand/tbc-wordmark.svg" alt="TUM Blockchain Club" width={210} height={50} className="h-auto w-48 sm:w-52" /></a></div><p className="max-w-md text-sm leading-6 text-white/42">Interested in supporting student traders, market education, or the live finale? Partnership details will be available with the confirmed challenge package.</p></div>
  </SectionShell>;
}
