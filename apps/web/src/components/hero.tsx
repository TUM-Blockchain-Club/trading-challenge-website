import * as motion from "motion/react-client";
import { TradingCountdown } from "./trading-countdown";
import { SiteHeader } from "./site-header";
import { CandlestickChart } from "./ui/candlestick-chart";
import { Auralis } from "./ui/auralis";

export function Hero() {
  return <section id="top" className="relative isolate  overflow-hidden border-b border-white/10 lg:min-h-screen">
    <Auralis className="absolute inset-0 -z-30" /><div className="data-grid absolute inset-0 -z-20 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" aria-hidden="true" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(1,1,3,.88)_0%,rgba(1,1,3,.54)_48%,rgba(1,1,3,.2)_100%)]" aria-hidden="true" /><SiteHeader />
    <div className="mx-auto flex  w-full max-w-[90rem] flex-col justify-center px-5 pb-7 pt-32 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-9">
      <div className="grid items-end gap-12 pb-4 lg:grid-cols-[minmax(0,1.03fr)_minmax(25rem,.82fr)] lg:gap-10 lg:pb-8">
        <div><motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .65 }} className="max-w-[58rem] text-balance text-[clamp(3.65rem,8vw,8.25rem)] font-medium leading-[.84] tracking-[-.07em]">Trading <span className="text-signal block">Challenge 2027</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .55 }} className="mt-7 max-w-xl text-pretty text-base leading-7 text-white/62 sm:text-lg">Trade with virtual capital for three weeks. Finalists present their strategies in Munich.</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .26, duration: .5 }} className="mt-8 flex flex-wrap gap-3"><a href="#register" className="rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_35px_rgba(239,68,68,.28)] transition hover:bg-red-400">Registration <span aria-hidden="true">↗</span></a><a href="#format" className="rounded-full border border-white/18 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">Event schedule</a></motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3, duration: .65 }}><div className="club-emblem-field" aria-hidden="true"><span className="club-emblem" /></div>
          <TradingCountdown />
          <CandlestickChart />
        </motion.div>
      </div>

    </div>
  </section>;
}
