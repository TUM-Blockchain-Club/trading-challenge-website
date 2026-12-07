import Image from "next/image";
import { SectionShell } from "@/components/section-shell";
import { clubLinks } from "@/lib/content";

const conferenceSponsors = [
  { name: "Cardano Foundation", file: "cardano.png" },
  { name: "Crypto Finance Group", file: "crypto-finance.png" },
  { name: "Staking Facilities", file: "staking-facilities.png" },
  { name: "softstack", file: "softstack.svg" },
  { name: "Talos", file: "talos.png" },
  { name: "Tangany", file: "tangany.png" },
] as const;

export function Partners() {
  return <SectionShell eyebrow="Club partnerships" title="Sponsors of the 2026 TUM Blockchain Conference">
    <h3 className="mb-5 text-xl font-medium">Some of past conference sponsors</h3>
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {conferenceSponsors.map((partner) => (
        <li key={partner.file} className="flex items-center justify-center rounded-2xl bg-white px-3 py-6">
          <div className="relative h-12 w-full max-w-44">
            <Image src={`/brand/conference-2026/${partner.file}`} alt={partner.name} fill sizes="176px" className="object-contain" />
          </div>
        </li>
      ))}
    </ul>
    <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-center"><div><p className="font-mono text-sm uppercase tracking-[.16em] text-white/60">Organized by</p><a href={clubLinks.website} target="_blank" rel="noreferrer" className="mt-4 block w-fit rounded-sm" aria-label="Open the TUM Blockchain Club website"><Image src="/brand/tbc-wordmark.svg" alt="TUM Blockchain Club" width={210} height={50} className="h-auto w-48 sm:w-52" /></a></div><div className="max-w-md">
      <p className="text-sm leading-6 text-white/65">Trading Challenge 2027 partnerships are open for the online competition and the Munich finale.</p>
      <a href="mailto:relations@tum-blockchain.com?subject=Trading%20Challenge%202027%20partnership%20inquiry"
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-red-300">
        Partner with us
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
        </svg>
      </a>
    </div></div>
  </SectionShell>;
}
