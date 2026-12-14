import { TradingCountdown } from "./trading-countdown";
import { CandlestickChart } from "./ui/candlestick-chart";
import { Auralis } from "./ui/auralis";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Auralis className="absolute inset-0 -z-30" />
      <div className="data-grid absolute inset-0 -z-20 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(1,1,3,.8),rgba(1,1,3,.25)),linear-gradient(transparent_72%,#010103)]" aria-hidden="true" />
      <div className="mx-auto flex min-h-svh max-w-[86rem] flex-col justify-center px-5 pt-24 pb-6 sm:px-8 md:pt-20 lg:px-12">
        <div className="club-emblem-field">
          <div className="challenge-wordmark">
            <span className="club-emblem-divider" aria-hidden="true" />
            <div className="flex flex-col items-start">
              <h1 className="wordmark-lettering whitespace-nowrap text-[clamp(1.25rem,8.5cqw,3.8rem)] leading-none font-bold tracking-tight uppercase">
                Trading Challenge
              </h1>
              <p className="wordmark-lettering mt-2 self-end text-sm font-medium italic sm:text-xl">By TUM Blockchain Club</p>
            </div>
          </div>
        </div>
        <TradingCountdown />
        <div className="grid items-center gap-6 py-7 md:grid-cols-[1.06fr_1fr] md:gap-8 md:py-10 lg:gap-12 lg:py-12">
          <div className="hero-intro">
            <p className="text-[clamp(2rem,10vw,3.6rem)] leading-[1.02] font-medium tracking-[-.07em] md:text-[min(5.35vw,4.7rem)]">
              Read the market. <span className="text-signal block -mb-[.12em] pb-[.12em]">Defend your edge.</span>
            </p>
            <p className="mt-4 max-w-lg text-pretty leading-7 text-white/75 sm:text-lg md:mt-6">
              Trade with virtual capital for 21 days. Finalists present their strategies at the TUM Audimax in Munich.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-8">
              <a href="#format" className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-[#ff575c] px-5 py-3 text-sm font-bold text-black shadow-[0_0_30px_#ef44442b] transition hover:bg-red-300 sm:px-6">
                How it works
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-hover:translate-y-0.5">
                  <path d="M8 1v13m-5-5 5 5 5-5" />
                </svg>
              </a>
              <a href="#scoring" className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/12 sm:px-6">
                Try scoring
              </a>
            </div>
          </div>
          <CandlestickChart />
        </div>
      </div>
    </section>
  );
}
