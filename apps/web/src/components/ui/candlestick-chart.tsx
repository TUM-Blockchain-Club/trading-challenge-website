"use client";

import { useId, useState, type CSSProperties } from "react";
import { sampleCloses } from "@/lib/simulation";
import { useTradingDay } from "../trading-day";
import { useChartScrub } from "../use-chart-scrub";

export interface OHLCDataPoint {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
}

const sessions: OHLCDataPoint[] = sampleCloses.map((close, i) => {
  const open = sampleCloses[i - 1] ?? 100;
  return {
    date: new Date(Date.UTC(2027, 2, i + 1)),
    open, close,
    high: Math.max(open, close) + [0.8, 1.2, 0.6][i % 3],
    low: Math.min(open, close) - [1.1, 0.4, 0.7, 0.5][i % 4],
  };
});

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" });

const plotWidth = 420;
const slotWidth = plotWidth / sessions.length;
const bandWidth = slotWidth * 0.58;
const bottom = 158;
const ticks = [98, 102, 106, 110, 114];
const y = (price: number) => bottom - (price - ticks[0]) * 8.6;
const x = (index: number) => slotWidth * (index + 0.5);
const last = sessions.length - 1;
const sessionAt = (position: number) => Math.max(0, Math.min(last, Math.floor(position * sessions.length)));

const fields = ["open", "high", "low", "close"] as const;
const line = sessions.map(({ close }, i) => (i ? "L" : "M") + x(i) + " " + y(close)).join(" ");

export function CandlestickChart() {
  const id = useId();
  const { day, playing, seek, togglePlayback } = useTradingDay();
  const [candles, setCandles] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const current = playing ? day - 1 : hover ?? day - 1;
  const point = sessions[current];
  const change = (point.close / sessions[0].open - 1) * 100;
  const date = dateFormat.format(point.date);
  const progress = current / last;

  function selectDay(next: number) {
    setHover(null);
    seek(next);
  }

  const scrub = useChartScrub(
    position => selectDay(sessionAt(position) + 1),
    playing ? undefined : position => setHover(sessionAt(position)),
  );

  return (
    <figure className="market-chart flex h-full flex-col justify-center px-(--inset) py-5">
      <figcaption className="flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-sm tracking-wide text-(--muted) uppercase">Simulated index</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <strong className="text-2xl font-medium tracking-tight tabular-nums @min-[310px]:text-4xl">{point.close.toFixed(2)}</strong>
            <span className="font-mono text-sm text-white/80">{change >= 0 ? "+" : ""}{change.toFixed(2)}%</span>
          </p>
        </div>
        <div role="group" aria-label="Chart style" className="flex rounded-full border border-(--line)">
          {["Candlestick", "Line"].map((style, index) => (
            <button key={style} type="button" aria-label={style + " chart"} title={style + " chart"}
              aria-pressed={candles === (index === 0)} onClick={() => setCandles(index === 0)}
              className="grid size-11 place-items-center rounded-full text-(--muted) transition-colors hover:text-white aria-pressed:bg-(--warm-white) aria-pressed:text-(--void)">
              <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                {index === 0 ? <path d="M5 8v3m0 7v3m7-17v3m0 7v4m7-16v3m0 6v4M3 11h4v7H3zM10 7h4v7h-4zM17 5h4v6h-4z" /> : <path d="m2 18 7-8 5 4 8-10" />}
              </svg>
            </button>
          ))}
        </div>
      </figcaption>
      <div className="relative my-3 pr-16">
        <svg viewBox="0 0 420 166" preserveAspectRatio="none" className="block h-[clamp(9rem,37cqw,14rem)] w-full cursor-crosshair touch-pan-y"
          aria-hidden="true" {...scrub} onPointerLeave={() => setHover(null)}>
          <defs>
            <linearGradient id={id + "-up"} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#e9ddff" /><stop offset="1" stopColor="#a782ed" />
            </linearGradient>
            <linearGradient id={id + "-area"} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="var(--momentum)" stopOpacity=".32" /><stop offset="1" stopColor="var(--action)" stopOpacity="0" />
            </linearGradient>
            <clipPath id={id + "-window"}>
              <rect width={x(current)} height={bottom} />
            </clipPath>
          </defs>
          {sessions.map((_, index) => (
            <line key={index} x1={x(index)} x2={x(index)} y1="8" y2={bottom} stroke="white" opacity=".055" />
          ))}
          {ticks.map(price => (
            <line key={price} x2={plotWidth} y1={y(price)} y2={y(price)} stroke="white" opacity=".11" />
          ))}
          <line x1={x(current)} x2={x(current)} y1="8" y2={bottom} stroke="currentColor" opacity=".55" strokeDasharray="2 4" />
          <line x2={plotWidth} y1={y(point.close)} y2={y(point.close)} stroke="currentColor" opacity=".6" strokeDasharray="3 4" />
          {candles ? sessions.map((candle, index) => {
            const rising = candle.close >= candle.open;
            const color = rising ? "var(--steady)" : "var(--momentum)";
            return (
              <g key={index} opacity={index > current ? .16 : 1}>
                <g className="hero-candle" style={{ "--delay": index * 28 + "ms" } as CSSProperties}>
                  <line x1={x(index)} x2={x(index)} y1={y(candle.high)} y2={y(candle.low)} stroke={color} strokeWidth="1.5" />
                  <rect x={x(index) - bandWidth / 2} width={bandWidth} y={y(Math.max(candle.open, candle.close))}
                    height={Math.max(1, Math.abs(y(candle.open) - y(candle.close)))} rx="1"
                    stroke={color} fill={rising ? `url(#${id}-up)` : "#652e3b"} />
                </g>
              </g>
            );
          }) : (
            <>
              <path d={line} fill="none" stroke="var(--momentum)" opacity=".25" strokeWidth="2" />
              <g clipPath={`url(#${id}-window)`}>
                <path d={line + " V158 H" + x(0) + " Z"} fill={`url(#${id}-area)`} />
                <path d={line} fill="none" stroke="var(--momentum)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </g>
              <rect x={x(current) - 4} y={y(point.close) - 4} width="8" height="8" fill="var(--momentum)" />
            </>
          )}
        </svg>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 font-mono text-sm">
          {ticks.filter(price => Math.abs(y(price) - y(point.close)) > 30).map(price => (
            <span key={price} className="chart-tick absolute right-0 -translate-y-1/2 text-white/60" style={{ top: y(price) / 166 * 100 + "%" }}>{price}</span>
          ))}
          <span className="absolute right-0 -translate-y-1/2 bg-(--warm-white) px-1 text-(--void)" style={{ top: y(point.close) / 166 * 100 + "%" }}>
            {point.close.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="mb-3 flex gap-4 font-mono text-sm text-(--muted)">
        {candles ? <>
          <span className="flex items-center gap-2"><i className="h-3 w-2 bg-(--steady)" />Up</span>
          <span className="flex items-center gap-2"><i className="h-3 w-2 border border-(--momentum) bg-[#652e3b]" />Down</span>
        </> : <span className="flex items-center gap-2"><i className="size-2 bg-(--momentum)" />Momentum · Daily close</span>}
      </div>
      <div className="flex items-center gap-3 border-y border-(--line) py-1">
        <button type="button" className="inline-flex min-h-11 min-w-20 items-center gap-2 text-sm font-semibold transition-colors hover:text-(--momentum)"
          onClick={() => {
            setHover(null);
            togglePlayback();
          }}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M3 1v14l11-7z"} />
          </svg>
          {playing ? "Pause" : day === sessions.length ? "Replay" : "Play"}
        </button>
        <input type="range" min={1} max={sessions.length} value={current + 1}
          aria-label="Inspect simulated daily prices"
          aria-valuetext={date + ", " + fields.map(key => key + " " + point[key].toFixed(2)).join(", ")}
          onChange={event => selectDay(Number(event.target.value))}
          className="day-slider"
          style={{ "--progress": progress * 100 + "%" } as CSSProperties} />
        <span className="shrink-0 font-mono text-sm text-white/80 uppercase">{date}</span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 font-mono text-sm @min-[232px]:grid-cols-4 @min-[232px]:gap-1">
        {fields.map(key => <div key={key} className="flex flex-col gap-x-2 last:text-right @max-[232px]:even:text-right @min-[460px]:flex-row @min-[460px]:last:justify-end">
          <dt className="text-(--muted) uppercase">{key}</dt>
          <dd className="text-white/90">{point[key].toFixed(2)}</dd>
        </div>)}
      </dl>
    </figure>
  );
}
