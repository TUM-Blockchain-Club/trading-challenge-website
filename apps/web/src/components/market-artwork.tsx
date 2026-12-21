"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { portfolios, sampleCloses } from "@/lib/simulation";
import styles from "./hero.module.css";

const last = sampleCloses.length;
const x = (n: number) => 12 + n * 212 / last;
const y = (close: number) => 207 - (close - 100) * 8.15;
const change = (close: number) => `${close >= 100 ? "+" : ""}${(close - 100).toFixed(1)}%`;
const motionPreference = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribeToMotion(update: () => void) {
  const preference = motionPreference();
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

// Both leading edges use the same return scale. Receding lines are decorative.
const series = portfolios.map(({ name, closes }) => {
  const values = [100, ...closes];
  const points = values.map((value, j) => x(j).toFixed(2) + "," + y(value).toFixed(2));
  // Steady recedes upward and inward so the dotted rows clear the bull divider.
  const steady = name === "Steady";
  const contours = Array.from({ length: 32 }, (_, k) => {
    const depth = (k + 1) / 32;
    return values.map((v, j) => {
      const px = x(j) + depth * (j - last / 2) * (steady ? -2 : 5);
      const py = y(v) + depth * ((steady ? -108 : 108) + (v - 106) * 5);
      return px.toFixed(1) + "," + py.toFixed(1);
    }).join(" ");
  });
  return { name, values, points, contours };
});

function PortfolioPanel({ index, day }: { index: number; day: number }) {
  const { name, values, points, contours } = series[index];
  const square = index === 0;
  const close = values[day];
  const position = x(day) / 2.4 + "%";
  return (
    <div className={square ? styles.momentum : styles.steady}
      style={{ "--position": position, "--level": y(close) / 3 + "%" } as CSSProperties}>
      <div className={styles.chart} aria-hidden="true">
        <svg viewBox="0 0 240 300" preserveAspectRatio="none" className={styles.plot}>
          <g fill="none" stroke="currentColor" strokeLinejoin="round">
            <g strokeWidth=".85" strokeDasharray={square ? undefined : "1 3"} strokeLinecap="round">
              {contours.map((line, i) => (
                <polyline key={i} points={line} opacity={.58 - i * .013}
                  strokeDashoffset={!square && i % 2 ? 2 : undefined} />
              ))}
            </g>
            <polyline points={points.join(" ")} strokeWidth="2" opacity=".32" vectorEffect="non-scaling-stroke" />
            <polyline className={styles.trace} points={points.join(" ")} strokeWidth="2.25" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <span className={styles.guide} />
        <span className={styles.cursor} />
      </div>
      <div className={styles.readout}>
        <span className={styles.key}><span>{name}</span></span>
        <span className="sr-only">Cumulative return on day {day}</span>
        <strong>{change(close)}</strong>
      </div>
    </div>
  );
}

export function MarketArtwork({ children }: { children: ReactNode }) {
  const artwork = useRef<HTMLElement>(null);
  const visible = useInView(artwork);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => motionPreference().matches, () => false);
  const [paused, setPaused] = useState(false);
  const [session, setSession] = useState(1);
  const day = reducedMotion ? last : session;

  // Keep the decorative loop independent of the visitor’s selections below.
  useEffect(() => {
    if (!visible || reducedMotion || paused) return;
    const timer = window.setTimeout(() => {
      setSession(day === last ? 1 : day + 1);
    }, day === last ? 2400 : 350);
    return () => window.clearTimeout(timer);
  }, [day, visible, reducedMotion, paused]);

  const action = paused ? "Resume portfolio animation" : "Pause portfolio animation";
  return (
    <figure
      ref={artwork}
      className={styles.artwork}
      aria-label="Simulated portfolio returns"
      data-advancing={day > 1}
      style={{ "--progress": (day - 1) / (last - 1) * 100 + "%" } as CSSProperties}
    >
      <PortfolioPanel index={0} day={day} />
      <div className={styles.bull}>{children}</div>
      <PortfolioPanel index={1} day={day} />
      {!reducedMotion && (
        <button type="button" className={styles.motionToggle} title={action} aria-label={action}
          onClick={() => setPaused(value => !value)}>
          <span>{action}</span>
        </button>
      )}
    </figure>
  );
}
