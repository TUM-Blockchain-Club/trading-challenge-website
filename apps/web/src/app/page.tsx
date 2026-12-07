import { ChallengeSections } from "@/components/challenge-sections";
import { FinalSections } from "@/components/final-sections";
import { Hero } from "@/components/hero";
import { Partners } from "@/components/partners";
import { PrizesJudging } from "@/components/prizes-judging";

export default function Home() {
  return (
    <main id="main-content" className="overflow-hidden bg-[#010103] text-[#f7f4ef]">
      <Hero />
      <div className="challenge-background">
        <ChallengeSections />
        <PrizesJudging />
        <Partners />
        <FinalSections />
      </div>
    </main>
  );
}
