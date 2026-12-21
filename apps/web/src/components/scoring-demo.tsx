"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { scoring } from "@/lib/content";
import { portfolios } from "@/lib/simulation";
import { useTradingDay } from "./trading-day";
import { useChartScrub } from "./use-chart-scrub";
import styles from "./scoring-demo.module.css";

const strategies = portfolios.map((portfolio) => ({
  ...portfolio,
  color: portfolio.name === "Momentum" ? "var(--momentum)" : "var(--steady)",
  cumulative: portfolio.closes.map(close => close - 100),
  daily: portfolio.closes.map((close, i, closes) => (close / (closes[i - 1] ?? 100) - 1) * 100),
}));

const lastDay = strategies[0].closes.length;
const checkpoints = [
  { day: 7, label: "Momentum ahead" },
  { day: 11, label: "Steady ahead" },
  { day: lastDay, label: "Final close" },
];

function percent(value: number) {
  return (value >= 0 ? "+" : "") + value.toFixed(2) + "%";
}

const x = (day: number) => day * 20;
const width = x(lastDay) + 10;

function PerformanceChart() {
  const { day, playing, seek, togglePlayback } = useTradingDay();
  const [daily, setDaily] = useState(false);
  const view = daily ? "daily" : "cumulative";
  // Index 100 at day zero. Keep both scales fixed while scrubbing through time.
  const ticks = daily ? [-2, 0, 2] : [0, 4, 8, 12];
  const y = (value: number) => daily ? 50 - value * 16 : 94 - value * 6.7;
  const readout = strategies.map(p => p.name + " " + percent(p[view][day - 1])).join(", ");

  const scrub = useChartScrub(position => seek(Math.round(position * width / x(1))));

  return (
    <figure aria-label="Simulated portfolio performance">
      <figcaption className={styles.toolbar}>
        <div className="flex items-center gap-5" role="group" aria-label="Chart view">
          {["Cumulative return", "Daily change"].map((label, index) => (
            <button type="button" className={styles.view} key={label} aria-pressed={daily === (index === 1)}
              onClick={() => setDaily(index === 1)}>
              {label}
            </button>
          ))}
        </div>
        <div className={styles.legend}>
          {strategies.map(p => (
            <span key={p.name} className="flex items-baseline gap-x-2" style={{ color: p.color }}>
              <span className={styles.name} data-strategy={p.name}>{p.name}</span>
              <span className="font-mono text-lg font-medium tracking-tight sm:text-xl">{percent(p[view][day - 1])}</span>
            </span>
          ))}
        </div>
      </figcaption>
      <div className={styles.plot}>
        <svg viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" aria-hidden="true"
          className="block h-full w-full cursor-crosshair touch-pan-y" {...scrub}>
          {ticks.map(tick => (
            <line key={tick} x2={width} y1={y(tick)} y2={y(tick)} stroke="currentColor"
              opacity={tick === 0 ? .4 : .14} vectorEffect="non-scaling-stroke" />
          ))}
          {strategies[0].closes.map((_, i) => (
            <line key={i} x1={x(i + 1)} x2={x(i + 1)} y2="100" stroke="currentColor"
              opacity=".08" vectorEffect="non-scaling-stroke" />
          ))}
          <line x1={x(day)} x2={x(day)} y2="100" stroke="currentColor"
            strokeDasharray="3 4" opacity=".65" vectorEffect="non-scaling-stroke" />
          {strategies.map((p, index) => daily ? (
            <g key={p.name} className={styles.bars} fill={p.color}>
              {p.daily.map((value, i) => (
                <rect key={i} x={x(i + 1) + (index ? 1 : -8)} width="7"
                  y={Math.min(y(value), y(0))} height={Math.abs(y(value) - y(0))}
                  opacity={i + 1 === day ? 1 : i < day ? .75 : .22} />
              ))}
            </g>
          ) : (
            <g key={p.name} className={styles.trace} fill="none" stroke={p.color}
              strokeLinejoin="round" strokeWidth="2.25">
              {[lastDay, day].map((end, layer) => (
                <polyline key={layer} vectorEffect="non-scaling-stroke" opacity={layer ? 1 : .22}
                  points={[0, ...p.cumulative.slice(0, end)].map((v, i) => x(i) + "," + y(v)).join(" ")} />
              ))}
            </g>
          ))}
        </svg>
        {ticks.map(tick => (
          <span key={tick} aria-hidden="true" className={styles.tick} style={{ top: y(tick) + "%" }}>{tick}%</span>
        ))}
        {!daily && strategies.map(p => (
          <span key={p.name} aria-hidden="true" className={styles.point} data-strategy={p.name}
            style={{ left: x(day) / width * 100 + "%", top: y(p.cumulative[day - 1]) + "%", color: p.color }} />
        ))}
      </div>
      <div className={styles.transport}>
        <div className="flex flex-1 items-center gap-3 sm:gap-5">
          <button type="button" className="flex min-h-11 w-20 items-center gap-2 text-sm font-semibold hover:text-(--momentum)"
            onClick={togglePlayback}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M3 1v14l11-7z"} />
            </svg>
            {playing ? "Pause" : day === lastDay ? "Replay" : "Play"}
          </button>
          <input type="range" min={1} max={lastDay} value={day} className="day-slider"
            onChange={event => seek(event.target.valueAsNumber)}
            style={{ "--progress": (day - 1) / (lastDay - 1) * 100 + "%" } as CSSProperties}
            aria-label="Inspect simulated portfolio returns"
            aria-valuetext={`Day ${day} of ${lastDay}. ${daily ? "Daily change" : "Cumulative return"}. ${readout}`} />
          <span className="font-mono text-sm uppercase">Day {String(day).padStart(2, "0")} / {lastDay}</span>
        </div>
        <div className={styles.jumps} role="group" aria-label="Jump to a turning point">
          {checkpoints.map(stop => (
            <button type="button" key={stop.day} onClick={() => seek(stop.day)}
              aria-label={`Day ${stop.day}, ${stop.label}`}
              aria-current={day === stop.day ? "step" : undefined}>
              Day {stop.day}
              <span>{stop.label}</span>
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}

function FinalRanking() {
  const [selected, setSelected] = useState(0);
  const { metric, description } = scoring[selected];
  const ranked = [...strategies].sort((a, b) => b[metric] - a[metric]);
  const reduce = useReducedMotion();

  return (
    <div className={styles.ranking}>
      <div role="group" aria-label="Rank the sample portfolios by"
        className="inline-flex w-fit rounded-full border border-white/20">
        {scoring.map((item, index) => (
          <button type="button" key={item.metric} onClick={() => setSelected(index)}
            aria-pressed={metric === item.metric}
            className="relative min-h-11 rounded-full px-6 text-sm font-semibold text-white/75 hover:text-white aria-pressed:text-black">
            {metric === item.metric && (
              <motion.span layoutId={reduce ? undefined : "scoring-switch"} transition={{ duration: reduce ? 0 : .22 }}
                className="absolute inset-0 rounded-full bg-(--warm-white)" />
            )}
            <span className="relative">{item.metric}</span>
          </button>
        ))}
      </div>
      <table className={styles.table} aria-label="Day 21 rankings">
        <thead>
          <tr>
            <th scope="col">Day 21 rankings</th>
            {scoring.map(item => (
              <th scope="col" key={item.metric} aria-sort={item.metric === metric ? "descending" : undefined}>
                {item.metric}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ranked.map((p, index) => (
            <motion.tr key={p.name} layout={reduce ? false : "position"}
              transition={{ duration: .38, ease: [.22, 1, .36, 1] }}>
              <th scope="row">
                <span className="mr-3 font-mono text-sm text-(--muted) max-sm:sr-only">0{index + 1}</span>
                <span className={styles.name} data-strategy={p.name} style={{ color: p.color }}>{p.name}</span>
              </th>
              <td className={metric === "Return" ? styles.active : undefined}>{percent(p.Return)}</td>
              <td className={metric === "Sharpe" ? styles.active : undefined}>{p.Sharpe.toFixed(2)}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
      <p className="max-w-[48ch] text-pretty leading-relaxed text-white/85" aria-live="polite" aria-atomic="true">
        <span className="sr-only">{ranked[0].name} leads on {metric}. </span>{description}
      </p>
    </div>
  );
}

export function ScoringDemo() {
  return (
    <div className={styles.demo}>
      <PerformanceChart />
      <FinalRanking />
      <p className="mt-5 text-pretty text-sm leading-6 text-(--muted)">
        Sharpe measures excess return per unit of volatility. These illustrative daily ratios assume a zero risk-free rate. Official scoring rules remain open.
      </p>
    </div>
  );
}
