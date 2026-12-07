"use client";

import { useId, useState, type CSSProperties } from "react";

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
const width = 480;
const plotWidth = 416;
const slotWidth = plotWidth / sessions.length;
const bandWidth = slotWidth * 0.58;
const bottom = 158;
const ticks = [98, 102, 106, 110, 114];
const y = (price: number) => bottom - (price - ticks[0]) * 8.6;
const x = (index: number) => slotWidth * (index + 0.5);
const last = sessions.length - 1;

export function CandlestickChart() {
  const id = useId();
  const [selected, setSelected] = useState(last);
  const point = sessions[selected];
  const change = (point.close / sessions[0].open - 1) * 100;
  const day = dateFormat.format(point.date);
  const fields = ["open", "high", "low", "close"] as const;

  return (
    <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#0c0911]/95 p-4 sm:p-5">
      <figcaption className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm uppercase tracking-[.15em] text-violet-300">Simulated index</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
            <strong className="text-4xl font-medium tracking-tight tabular-nums">{point.close.toFixed(2)}</strong>
            <span className="font-mono text-sm text-violet-200">{change >= 0 ? "+" : ""}{change.toFixed(2)}%</span>
          </p>
        </div>
        <span className="mt-1 font-mono text-sm uppercase tracking-wider text-white/65">{day} · 1D</span>
      </figcaption>
      <div className="relative my-3">
        <svg viewBox={`0 0 ${width} 188`} className="block w-full font-mono" aria-hidden="true">
          <defs>
            <linearGradient id={id + "-up"} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#e9ddff" /><stop offset="1" stopColor="#a782ed" />
            </linearGradient>
          </defs>
          {ticks.map(price => (
            <g key={price}>
              <line x2={plotWidth} y1={y(price)} y2={y(price)} stroke="white" opacity=".11" />
            </g>
          ))}
          <rect x={x(selected) - slotWidth / 2} width={slotWidth} y="12" height={bottom - 12} fill="#dccaff" opacity=".07" />
          <line x1={x(selected)} x2={x(selected)} y1="12" y2={bottom} stroke="#bfa9db" opacity=".45" strokeDasharray="2 4" />
          {sessions.map((candle, index) => {
            const rising = candle.close >= candle.open;
            const color = rising ? "#c4a4fd" : "#fc8c8a";
            return (
              <g key={candle.date.getTime()} className="hero-candle" style={{ "--delay": index * 23 + "ms" } as CSSProperties}>
                <line x1={x(index)} x2={x(index)} y1={y(candle.high)} y2={y(candle.low)} stroke={color} strokeWidth="1.5" />
                <rect x={x(index) - bandWidth / 2} width={bandWidth} y={y(Math.max(candle.open, candle.close))}
                  height={Math.max(1, Math.abs(y(candle.open) - y(candle.close)))} rx="1"
                  stroke={color} fill={rising ? `url(#${id}-up)` : "#652e3b"} />
              </g>
            );
          })}
          <line x1={x(selected)} x2={plotWidth + 4} y1={y(point.close)} y2={y(point.close)} stroke="#deccff" strokeDasharray="3 4" />
        </svg>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 font-mono text-sm">
          {ticks.filter(price => Math.abs(y(price) - y(point.close)) > 28).map(price => (
            <span key={price} className="absolute right-0 -translate-y-1/2 text-white/65" style={{ top: y(price) / 188 * 100 + "%" }}>{price}</span>
          ))}
          <span className="absolute right-0 -translate-y-1/2 rounded bg-violet-200 px-1 text-stone-900" style={{ top: y(point.close) / 188 * 100 + "%" }}>
            {point.close.toFixed(2)}
          </span>
          {[0, 7, 14, last].map(index => (
            <span key={index} className={`absolute bottom-0 whitespace-nowrap text-white/65 ${index ? "-translate-x-1/2" : ""}`} style={{ left: x(index) / width * 100 + "%" }}>
              {dateFormat.format(sessions[index].date)}
            </span>
          ))}
        </div>
        <input type="range" min={0} max={last} value={selected}
          aria-label="Inspect simulated daily candle"
          aria-valuetext={day + ", " + fields.map(key => key + " " + point[key].toFixed(2)).join(", ")}
          onChange={event => setSelected(Number(event.target.value))}
          onPointerMove={event => {
            if (event.pointerType !== "mouse" || event.buttons) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            setSelected(Math.max(0, Math.min(last, Math.floor((event.clientX - bounds.left) / bounds.width * sessions.length))));
          }}
          className="absolute inset-y-0 left-0 h-full cursor-crosshair opacity-0"
          style={{ width: (plotWidth / width) * 100 + "%" }} />
        <span className="pointer-events-none absolute inset-0 hidden rounded border border-violet-300 [:focus-visible+&]:block" />
      </div>
      <dl className="grid grid-cols-4 border-t border-white/12 pt-3 font-mono">
        {fields.map(key => <div key={key}>
          <dt className="text-sm uppercase tracking-widest text-white/55">{key}</dt>
          <dd className="mt-1 text-sm tabular-nums text-white/85">{point[key].toFixed(2)}</dd>
        </div>)}
      </dl>
    </figure>
  );
}
