import * as motion from "motion/react-client";
import { heroFacts } from "@/lib/content";
import { TradingCountdown } from "./trading-countdown";
import { SiteHeader } from "./site-header";
import { CandlestickChart } from "./ui/candlestick-chart";
import { Auralis } from "./ui/auralis";

export function Hero() {
  return <section id="top" className="relative isolate md:min-h-[56rem] overflow-hidden lg:min-h-screen">
    <Auralis className="absolute inset-0 -z-30" /><div className="data-grid absolute inset-0 -z-20 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" aria-hidden="true" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(1,1,3,.88)_0%,rgba(1,1,3,.54)_48%,rgba(1,1,3,.2)_100%)]" aria-hidden="true" /><SiteHeader />
    <div className="mx-auto flex md:min-h-[56rem] w-full max-w-[90rem] flex-col justify-center px-5 pb-4 pt-2 md:pb-7 md:pt-24 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-9">
      <div className="club-emblem-field">
        <div className="challenge-wordmark">
          <span className="club-emblem-divider" aria-hidden="true" />
          <div className="flex flex-col items-start">
            <p className="wordmark-lettering whitespace-nowrap text-[clamp(1.25rem,8.5cqw,4.75rem)] font-bold uppercase leading-none tracking-tight">
              Trading Challenge
            </p>
            <p className="wordmark-lettering mt-2 self-end text-lg font-medium italic sm:text-2xl">By TUM Blockchain Club</p>
          </div>
        </div>
      </div>
      <TradingCountdown />
      <div className="grid items-center gap-6 py-7 md:gap-8 md:py-10 md:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:gap-12 lg:py-12">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .65 }} className="max-w-[58rem] text-balance text-[clamp(2.4rem,10vw,3.4rem)] md:text-[clamp(3.4rem,5.4vw,5.75rem)] font-medium leading-[.96] md:leading-[.84] tracking-[-.07em]">Read the market. <span className="text-signal block">Defend your edge.</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .55 }} className="mt-4 max-w-xl md:mt-7 text-pretty text-base leading-7 text-white/62 sm:text-lg">Trade with virtual capital from March 1–21, 2027. Finalists present their strategies on April 3 at the TUM Audimax in Munich.</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .26, duration: .5 }} className="mt-5 flex flex-wrap gap-2 md:mt-8 md:gap-3"><a href="#register" className="inline-flex min-h-11 items-center gap-1 rounded-full bg-red-500 px-4 sm:px-6 py-3 text-sm font-semibold text-white shadow-[0_0_35px_rgba(239,68,68,.28)] transition hover:bg-red-400">See launch status <span aria-hidden="true">↗</span></a><a href="#format" className="inline-flex min-h-11 items-center rounded-full border border-white/18 bg-white/5 px-4 sm:px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">See the format</a></motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3, duration: .65 }}>
          <CandlestickChart />
        </motion.div>
      </div>
      <div className="grid sm:grid-cols-3">{heroFacts.map((fact) => <div key={fact.label} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-white/10 py-3 last:border-b-0 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:py-4 sm:first:pl-0 sm:last:border-r-0"><p className="font-mono text-sm font-medium uppercase tracking-[.12em] text-white/80">{fact.label}</p><p className="mt-0 text-base font-semibold leading-snug text-white/95 sm:mt-2 sm:text-lg">{fact.value}</p></div>)}</div>
    </div>
  </section>;
}
