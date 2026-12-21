import { SiteHeader } from "@/components/site-header";
import { ChallengeSections } from "@/components/challenge-sections";
import { FinalSections } from "@/components/final-sections";
import { Hero } from "@/components/hero";
import { Partners } from "@/components/partners";
import { PrizesJudging } from "@/components/prizes-judging";
import { Venue } from "@/components/venue";
import { TradingDayProvider } from "@/components/trading-day";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="market-page">
        <TradingDayProvider>
          <Hero />
          <ChallengeSections />
        </TradingDayProvider>
        <PrizesJudging />
        <Partners />
        <Venue />
        <FinalSections />
      </main>
    </>
  );
}
