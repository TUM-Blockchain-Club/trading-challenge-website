import * as motion from "motion/react-client";

const highlights = [
  { label: "Capital", value: "Simulated, equal start" },
  { label: "Score", value: "Performance and risk-adjusted" },
  { label: "Finale", value: "Live at the conference" },
];

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#050711] text-white">
      <div className="market-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-[-20rem] -z-10 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-18rem] right-[-12rem] -z-10 h-[36rem] w-[36rem] rounded-full bg-fuchsia-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-7 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl border border-violet-300/30 bg-violet-400/10 font-mono text-sm text-violet-200">
              TBC
            </span>
            <div>
              <p className="text-sm font-semibold tracking-wide">TUM Blockchain Club</p>
              <p className="text-xs text-white/45">Trading Challenge</p>
            </div>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/60">
            Website in development
          </span>
        </header>

        <section className="flex flex-1 items-center py-20 sm:py-28">
          <div className="grid w-full items-end gap-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-violet-300"
              >
                Strategy meets the market
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.65 }}
                className="max-w-5xl text-balance text-5xl font-semibold leading-[0.96] tracking-[-0.055em] sm:text-7xl lg:text-[6.5rem]"
              >
                Trade the market.
                <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                  Defend the strategy.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.6 }}
                className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-white/60 sm:text-xl"
              >
                A simulated trading challenge built around disciplined performance,
                clear reasoning, and a live finale at the TUM Blockchain Conference.
              </motion.p>
            </div>

            <motion.aside
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-violet-950/30 backdrop-blur"
            >
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Challenge principles
              </p>
              <ul className="space-y-3">
                {highlights.map((highlight) => (
                  <li
                    key={highlight.label}
                    className="grid grid-cols-[5rem_1fr] items-baseline gap-3 border-b border-white/[0.07] pb-3 last:border-0 last:pb-0"
                  >
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-violet-300">
                      {highlight.label}
                    </span>
                    <span className="text-sm text-white/75">{highlight.value}</span>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </div>
        </section>

        <footer className="flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>TBC Trading Challenge</p>
          <p>Dates, tracks, partners, and registration details are being finalized.</p>
        </footer>
      </div>
    </main>
  );
}
