"use client";

import { useEffect, useId, useState, type CSSProperties, type PointerEvent } from "react";

export interface OHLCDataPoint {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
}

const closes = [101.4, 102.2, 101.1, 103.6, 105.3, 104.7, 106.5, 105.1, 102.8, 103.5, 101.8, 104.3, 106.4, 105.6, 108.1, 110.2, 109.0, 107.7, 109.3, 111.5, 112.8];
const sessions: OHLCDataPoint[] = closes.map((close, i) => {
  const open = closes[i - 1] ?? 100;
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

const fields = ["open", "high", "low", "close"] as const;
const line = sessions.map(({ close }, i) => (i ? "L" : "M") + x(i) + " " + y(close)).join(" ");

export function CandlestickChart() {
  const id = useId();
  const [selected, setSelected] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [candles, setCandles] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? selected;
  const point = sessions[current];
  const change = (point.close / sessions[0].open - 1) * 100;
  const day = dateFormat.format(point.date);
  const progress = current / last;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setSelected(selected + 1);
      if (selected + 1 === last) setPlaying(false);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [playing, selected]);

  function seek(index: number) {
    setPlaying(false);
    setHover(null);
    setSelected(index);
  }

  function inspect(event: PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const index = Math.floor((event.clientX - bounds.left) / bounds.width * sessions.length);
    const target = Math.max(0, Math.min(last, index));
    if (event.buttons) seek(target);
    else if (!playing && event.pointerType === "mouse") setHover(target);
  }

  return (
    <figure className="market-chart rounded-2xl border border-white/15 p-4 sm:p-5">
      <figcaption className="flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-sm tracking-wider text-violet-300 uppercase">Simulated index</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <strong className="text-3xl font-medium tracking-tight tabular-nums sm:text-4xl">{point.close.toFixed(2)}</strong>
            <span className="font-mono text-sm text-violet-200">{change >= 0 ? "+" : ""}{change.toFixed(2)}%</span>
          </p>
        </div>
        <div role="group" aria-label="Chart style" className="flex rounded-xl border border-white/10 bg-black/30">
          {["Candlestick", "Line"].map((style, index) => (
            <button key={style} type="button" aria-label={style + " chart"} title={style + " chart"}
              aria-pressed={candles === (index === 0)} onClick={() => setCandles(index === 0)}
              className="grid size-11 place-items-center rounded-xl text-white/60 transition-colors hover:text-white aria-pressed:bg-violet-300/15 aria-pressed:text-violet-200">
              <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                {index === 0 ? <path d="M5 8v3m0 7v3m7-17v3m0 7v4m7-16v3m0 6v4M3 11h4v7H3zM10 7h4v7h-4zM17 5h4v6h-4z" /> : <path d="m2 18 7-8 5 4 8-10" />}
              </svg>
            </button>
          ))}
        </div>
      </figcaption>
      <div className="relative my-3 pr-14">
        <svg viewBox="0 0 420 166" preserveAspectRatio="none" className="block h-[clamp(8rem,38cqw,13rem)] w-full cursor-crosshair touch-pan-y"
          aria-hidden="true" onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId);
            inspect(event);
          }} onPointerMove={inspect} onPointerLeave={() => setHover(null)}>
          <defs>
            <linearGradient id={id + "-up"} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#e9ddff" /><stop offset="1" stopColor="#a782ed" />
            </linearGradient>
            <linearGradient id={id + "-area"} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#a782ed" stopOpacity=".4" /><stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
            </linearGradient>
            <clipPath id={id + "-window"}>
              <rect width={slotWidth * (current + 1)} height={bottom} />
            </clipPath>
          </defs>
          {ticks.map(price => (
            <line key={price} x2={plotWidth} y1={y(price)} y2={y(price)} stroke="white" opacity=".11" />
          ))}
          <line x1={x(current)} x2={x(current)} y1="8" y2={bottom} stroke="#bfa9db" opacity=".55" strokeDasharray="2 4" />
          <line x2={plotWidth} y1={y(point.close)} y2={y(point.close)} stroke="#deccff" opacity=".6" strokeDasharray="3 4" />
          {candles ? sessions.map((candle, index) => {
            const rising = candle.close >= candle.open;
            const color = rising ? "#c4a4fd" : "#fc8c8a";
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
              <path d={line} fill="none" stroke="#c4a4fd" opacity=".25" strokeWidth="2" />
              <g clipPath={`url(#${id}-window)`}>
                <path d={line + " V158 H" + x(0) + " Z"} fill={`url(#${id}-area)`} />
                <path d={line} fill="none" stroke="#c4a4fd" strokeWidth="2.5" strokeLinejoin="round" />
              </g>
              <circle cx={x(current)} cy={y(point.close)} r="5" fill="#efe6ff" stroke="#7c3aed" strokeWidth="2" />
            </>
          )}
        </svg>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 font-mono text-sm">
          {ticks.filter(price => Math.abs(y(price) - y(point.close)) > 30).map(price => (
            <span key={price} className="chart-tick absolute right-0 -translate-y-1/2 text-white/60" style={{ top: y(price) / 166 * 100 + "%" }}>{price}</span>
          ))}
          <span className="absolute right-0 -translate-y-1/2 rounded bg-violet-200 px-1 text-stone-900" style={{ top: y(point.close) / 166 * 100 + "%" }}>
            {point.close.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-white/10 pt-2">
        <button type="button" className="inline-flex min-h-11 min-w-20 items-center gap-2 rounded-lg text-sm font-semibold text-violet-200 transition-colors hover:text-white"
          onClick={() => {
            if (selected === last) setSelected(0);
            setPlaying(!playing);
          }}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M3 1v14l11-7z"} />
          </svg>
          {playing ? "Pause" : selected === last ? "Replay" : "Play"}
        </button>
        <input type="range" min={0} max={last} value={current}
          aria-label="Inspect simulated daily prices"
          aria-valuetext={day + ", " + fields.map(key => key + " " + point[key].toFixed(2)).join(", ")}
          onChange={event => seek(Number(event.target.value))}
          className="h-11 min-w-0 flex-1"
          style={{ "--progress": progress * 100 + "%" } as CSSProperties} />
        <span className="shrink-0 font-mono text-sm text-white/80 uppercase">{day}</span>
      </div>
      <dl className="mt-1 grid grid-cols-4 gap-1 font-mono text-sm">
        {fields.map(key => <div key={key} className="flex flex-wrap gap-x-2 last:justify-end">
          <dt className="text-white/60 uppercase">{key}</dt>
          <dd className="text-white/90">{point[key].toFixed(2)}</dd>
        </div>)}
      </dl>
    </figure>
  );
}
