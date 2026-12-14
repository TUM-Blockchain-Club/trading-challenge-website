import Image from "next/image";
import { SectionShell } from "@/components/section-shell";

const conferenceSponsors = [
  { name: "Cardano Foundation", file: "cardano.png" },
  { name: "Crypto Finance Group", file: "crypto-finance.png" },
  { name: "Staking Facilities", file: "staking-facilities.png" },
  { name: "softstack", file: "softstack.svg" },
  { name: "Talos", file: "talos.png" },
  { name: "Tangany", file: "tangany.png" },
] as const;

export function Partners() {
  return (
    <SectionShell eyebrow="Past conference sponsors" title="TUM Blockchain Conference 2026" className="pt-4 md:pt-4 lg:pt-4">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {conferenceSponsors.map((partner) => (
          <li key={partner.file} className="flex items-center justify-center rounded-xl bg-white px-4 py-4">
            <div className="relative h-12 w-full max-w-44">
              <Image src={`/brand/conference-2026/${partner.file}`} alt={partner.name} fill sizes="176px" className="object-contain" />
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
