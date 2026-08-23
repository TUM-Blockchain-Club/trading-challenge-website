import { ChallengeSections } from "@/components/challenge-sections";
import { Hero } from "@/components/hero";
import { Partners } from "@/components/partners";
import { PrizesJudging } from "@/components/prizes-judging";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#010103] text-[#f7f4ef]">
      <Hero />
      <ChallengeSections />
      <PrizesJudging />
      <Partners />
    </main>
  );
}
