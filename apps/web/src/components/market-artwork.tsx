"use client";

import { type CSSProperties, type ReactNode } from "react";
import { portfolios, sampleCloses } from "@/lib/simulation";
import { useTradingDay } from "./trading-day";
import styles from "./hero.module.css";

const last = sampleCloses.length;
const x = (n: number) => 12 + n * 212 / last;
const y = (close: number) => 207 - (close - 100) * 8.15;
const change = (close: number) => `${close >= 100 ? "+" : ""}${(close - 100).toFixed(1)}%`;

// Both leading edges use the same return scale. Receding lines are decorative.
const series = portfolios.map(({ name, closes }, i) => {
  const values = [100, ...closes];
  const points = values.map((value, j) => x(j).toFixed(2) + "," + y(value).toFixed(2));
  const contours = Array.from({ length: 32 }, (_, k) => {
    const depth = (k + 1) / 32;
    return values.map((v, j) => {
      const px = x(j) + depth * (j - last / 2) * 5;
      const py = y(v) + depth * ((i ? -108 : 108) + (v - 106) * 5);
      return px.toFixed(1) + "," + py.toFixed(1);
    }).join(" ");
  });
  return { name, values, points, contours };
});

function PortfolioPanel({ index, day }: { index: number; day: number }) {
  const { name, values, points, contours } = series[index];
  const square = index === 0;
  const close = values[day];
  return (
    <div className={square ? styles.momentum : styles.steady}>
      <svg aria-hidden="true" viewBox="0 0 240 300" preserveAspectRatio="none" className={styles.plot}>
        <g fill="none" stroke="currentColor" strokeLinejoin="round">
          <g strokeWidth=".85" strokeDasharray={square ? undefined : "1 3"} strokeLinecap="round">
            {contours.map((line, i) => (
              <polyline key={i} points={line} opacity={.58 - i * .013} />
            ))}
          </g>
          <polyline points={points.join(" ")} strokeWidth="2" opacity=".32" vectorEffect="non-scaling-stroke" />
          <polyline points={points.slice(0, day + 1).join(" ")} strokeWidth="2.25" vectorEffect="non-scaling-stroke" />
          <line x1={x(day)} x2={x(day)} y2="300" opacity=".6" strokeDasharray="3 5" />
        </g>
      </svg>
      <span className={styles.cursor} aria-hidden="true"
        style={{ left: x(day) / 2.4 + "%", "--level": y(close) / 3 + "%" } as CSSProperties} />
      <div className={styles.readout}>
        <span className={styles.key}><span>{name}</span></span>
        <span className="sr-only">Cumulative return on day {day}</span>
        <strong>{change(close)}</strong>
      </div>
    </div>
  );
}

export function MarketArtwork({ children }: { children: ReactNode }) {
  const { day, playing, seek, togglePlayback } = useTradingDay();
  const progress = (day - 1) / (last - 1);
  return (
    <figure className={styles.artwork} style={{ "--progress": progress * 100 + "%" } as CSSProperties}>
      <div className={styles.field}>
        <PortfolioPanel index={0} day={day} />
        <div className={styles.bull}>{children}</div>
        <PortfolioPanel index={1} day={day} />
      </div>
      <figcaption className={styles.controls}>
        <button type="button" className={styles.play} onClick={togglePlayback}
          aria-label={playing ? "Pause portfolio demo" : day === last ? "Replay portfolio demo" : "Play portfolio demo"}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M3 1v14l11-7z"} />
          </svg>
        </button>
        <span className={styles.day}>Demo · Day {String(day).padStart(2, "0")}<span> / {last}</span></span>
        <input type="range" min="1" max={last} value={day} className="day-slider"
          aria-label="Portfolio demo day"
          aria-valuetext={`Day ${day} of ${last}. ${series.map(p => p.name + " " + change(p.values[day])).join(", ")}`}
          onChange={event => seek(event.currentTarget.valueAsNumber)} />
        <a href="#scoring" className={styles.compare} aria-label="Compare portfolios">
          <span>Compare<span> portfolios</span></span>
          <svg width="17" height="17" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M1 8h13M8 2l6 6-6 6" />
          </svg>
        </a>
      </figcaption>
    </figure>
  );
}
