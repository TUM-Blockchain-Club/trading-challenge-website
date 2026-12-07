import Image from "next/image";
import { SectionShell } from "@/components/section-shell";
import { clubLinks } from "@/lib/content";

const conferenceSponsors = [
  { name: "Cardano Foundation", file: "cardano.png", tier: "Gold" },
  { name: "Crypto Finance Group", file: "crypto-finance.png", tier: "Gold" },
  { name: "Staking Facilities", file: "staking-facilities.png", tier: "Silver" },
  { name: "softstack", file: "softstack.svg", tier: "Bronze" },
  { name: "Talos", file: "talos.png", tier: "Bronze" },
  { name: "Tangany", file: "tangany.png", tier: "Bronze" },
] as const;

export function Partners() {
  return <SectionShell eyebrow="Club partnerships" title="Sponsors of the 2026 TUM Blockchain Conference" intro="The club recorded 1,000+ registrations, 155 speakers, 80 talks and panels, and 19 sponsors across its three-day event in Munich, October 29–31.">
    <h3 className="mb-5 text-xl font-medium">Selected conference sponsors</h3>
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {conferenceSponsors.map((partner) => (
        <li key={partner.file} className="flex flex-col items-center gap-5 rounded-2xl bg-white px-3 py-6 text-center">
          <div className="relative h-12 w-full max-w-44">
            <Image src={`/brand/conference-2026/${partner.file}`} alt={partner.name} fill sizes="176px" className="object-contain" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-stone-600">{partner.tier}</span>
        </li>
      ))}
    </ul>
    <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-center"><div><p className="font-mono text-[.6rem] uppercase tracking-[.16em] text-white/32">Organized by</p><a href={clubLinks.website} target="_blank" rel="noreferrer" className="mt-4 block w-fit rounded-sm" aria-label="Open the TUM Blockchain Club website"><Image src="/brand/tbc-wordmark.svg" alt="TUM Blockchain Club" width={210} height={50} className="h-auto w-48 sm:w-52" /></a></div><p className="max-w-md text-sm leading-6 text-white/42">Trading Challenge 2027 partnerships are open for the online competition and the Munich finale.</p></div>
  </SectionShell>;
}
