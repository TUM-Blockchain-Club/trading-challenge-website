"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { scoring } from "@/lib/content";
import { portfolios } from "@/lib/simulation";

export function ScoringDemo() {
  const [selected, setSelected] = useState(0);
  const { metric } = scoring[selected];
  const ranked = [...portfolios].sort((a, b) => b[metric] - a[metric]);
  const reduce = useReducedMotion();
  const rows = useRef<HTMLOListElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!rows.current || revealed || reduce) return;

    // Wait for both rows to settle below the fixed navbar. A quick scroll
    // past Scoring (e.g. on the way to FAQ) shouldn't use up the reveal.
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      const shortViewport = (entry.rootBounds?.height ?? Infinity) < entry.boundingClientRect.height;
      if (entry.intersectionRatio >= (shortViewport ? .5 : .9)) {
        timer = window.setTimeout(() => setRevealed(true), 200);
      }
    }, { rootMargin: "-64px 0px 0px", threshold: [.5, .9] });
    observer.observe(rows.current);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [revealed, reduce]);

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
      <div>
        <div role="group" aria-label="Rank the sample portfolios by" className="inline-flex rounded-full border border-white/15 bg-black/50 p-1">
          {scoring.map((item, index) => (
            <button type="button" key={item.metric} onClick={() => setSelected(index)}
              aria-pressed={metric === item.metric}
              className="relative min-h-11 rounded-full px-7 text-base font-semibold text-white/75 transition-colors hover:text-white aria-pressed:text-black">
              {metric === item.metric && (
                <motion.span layoutId="scoring-switch" transition={{ duration: reduce ? 0 : .22 }}
                  className="absolute inset-0 rounded-full bg-violet-200" />
              )}
              <span className="relative">{item.metric}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-5 grid max-w-lg">
          {scoring.map(item => (
            <div key={item.metric} className="col-start-1 row-start-1" style={{ visibility: item.metric === metric ? "visible" : "hidden" }}>
              <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{item.title}</h3>
              <p className="mt-2 leading-7 text-white/70">{item.description}</p>
            </div>
          ))}
          <span className="sr-only">{ranked.map(p => p.name + " " + p[metric].toFixed(2)).join(", ")}</span>
        </div>
      </div>
      <div className="rounded-2xl border border-white/15 bg-[#0d0b12]/90 px-4 py-2 sm:px-7">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 py-4 font-mono text-sm tracking-wider text-white/70 uppercase">
          <span>Example rankings</span><span>{metric}</span>
        </div>
        <ol ref={rows}>
          {ranked.map((portfolio, i) => (
            <motion.li key={portfolio.name} layout={reduce ? false : "position"} transition={{ duration: .38, ease: [.22, 1, .36, 1] }}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 py-4 first:text-violet-200 last:text-rose-200/85 transition-colors duration-300 sm:grid-cols-[auto_8rem_1fr_6rem] sm:gap-x-5 sm:py-6">
              <span className="font-mono text-sm">0{i + 1}</span>
              <span className="text-lg font-medium tracking-tight sm:text-xl">{portfolio.name}</span>
              <svg aria-hidden="true" viewBox="0 0 210 60" preserveAspectRatio="none"
                data-revealed={revealed}
                className="scoring-trace col-span-3 row-start-2 h-12 w-full overflow-visible sm:col-span-1 sm:row-start-auto sm:h-16">
                <polyline fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round" strokeLinecap="round"
                  points={[100, ...portfolio.closes].map((value, j) => j * 10 + "," + (57 - (value - 100) * 4)).join(" ")} />
              </svg>
              <strong className="text-right font-mono text-lg font-medium sm:text-xl">
                {metric === "Return" ? "+" + portfolio.Return.toFixed(2) + "%" : portfolio.Sharpe.toFixed(2)}
              </strong>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
