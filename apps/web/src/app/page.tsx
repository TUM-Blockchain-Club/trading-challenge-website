import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { ChallengeFilm } from "@/components/challenge-film";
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
          <a
            href="?video=challenge-introduction"
            className="film-preview"
            aria-haspopup="dialog"
            aria-label="Watch the introduction to Trading Challenge 2027, 48 seconds"
          >
            <Image src="/film/poster.webp" width={1920} height={1080} sizes="(min-width: 1376px) 1376px, 100vw" alt="" />
            <span className="film-play">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 3.8 20 12 6 20.2Z" />
              </svg>
            </span>
            <span>Watch the film</span>
            <span className="font-mono text-sm text-(--muted)">00:48</span>
          </a>
          <noscript><a className="market-action" href="/film/introduction.mp4">Open video</a></noscript>
          <ChallengeSections />
        </TradingDayProvider>
        <PrizesJudging />
        <Partners />
        <Venue />
        <FinalSections />
      </main>
      <ChallengeFilm />
    </>
  );
}
