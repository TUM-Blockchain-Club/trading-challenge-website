import { ChallengeSections } from "@/components/challenge-sections";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#010103] text-[#f7f4ef]">
      <Hero />
      <ChallengeSections />
    </main>
  );
}
