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
  return <SectionShell title="2026 TUM Blockchain Conference sponsors">
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {conferenceSponsors.map((partner) => (
        <li key={partner.file} className="flex flex-col items-center gap-5 rounded-2xl bg-white px-3 py-6 text-center">
          <div className="relative h-12 w-full max-w-44">
            <Image src={`/brand/conference-2026/${partner.file}`} alt={partner.name} fill sizes="176px" className="object-contain" />
          </div>
        </li>
      ))}
    </ul>
  </SectionShell>;
}
