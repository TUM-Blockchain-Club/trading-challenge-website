import { SiteHeader } from "@/components/site-header";
import { ChallengeSections } from "@/components/challenge-sections";
import { FinalSections } from "@/components/final-sections";
import { Hero } from "@/components/hero";
import { Partners } from "@/components/partners";
import { PrizesJudging } from "@/components/prizes-judging";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="overflow-clip">
        <Hero />
        <div className="challenge-background">
          <ChallengeSections />
          <PrizesJudging />
          <Partners />
          <FinalSections />
        </div>
      </main>
    </>
  );
}
