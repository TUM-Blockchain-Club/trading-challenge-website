import { type CSSProperties, useId } from "react";
import type { participants } from "@/lib/content";
import { sampleCloses } from "@/lib/simulation";
import styles from "./audience.module.css";

// Each drawing has 21 positions across its width, the same as the trading days.
const index = (i: number) => ({ "--i": i - 10 }) as CSSProperties;
const priceY = (price: number) => Math.round(157 - (price - 100) * 9.5);
const trend = "M18 151C90 -6 145 185 223 73Q255 38 282 20";

function Candles() {
  const dots = useId();
  return (
    <>
      <defs>
        <pattern id={dots} width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".7" fill="var(--steady)" />
        </pattern>
      </defs>
      <path d="M18 28H282M18 65H282M18 102H282M18 139H282M18 176H282"
        stroke="currentColor" strokeDasharray=".6 4" opacity=".6" />
      {sampleCloses.map((close, i) => {
        const open = sampleCloses[i - 1] ?? 100;
        const top = priceY(Math.max(open, close));
        const bottom = priceY(Math.min(open, close));
        const height = bottom - top;
        return (
          <g key={i} transform={`translate(${30 + 12 * i} 0)`} style={index(i)} className={styles.slice}>
            <path d="M0 15V186" className={styles.guide} stroke="var(--warm-white)" strokeDasharray="1 3" />
            <g className={styles.candle} color={close > open ? "var(--steady)" : "var(--momentum)"}>
              <path d={`M0 ${top - 8 - (i % 3) * 3}V${top}M0 ${bottom}v${8 + (i % 4) * 2}`} stroke="currentColor" />
              <rect x="-3.7" y={top} width="7.4" height={height} fill="currentColor" stroke="currentColor" />
              <rect x="-3.7" y={top} width="7.4" height={height} fill={`url(#${dots})`} stroke="none" />
            </g>
          </g>
        );
      })}
      <path d={trend} stroke="var(--momentum)" opacity=".8" strokeDasharray="1 3" />
      <path className={styles.trend} pathLength="1" d={trend} stroke="var(--momentum)" />
      <path d="M270 20H282V32" stroke="var(--momentum)" />
    </>
  );
}

// Project a bell surface onto the drawing plane. Precompute the two families
// of contours once, leaving only the highlighted cross section to move.
function project(u: number, v: number) {
  const x = 150 + 94 * u + 40 * v;
  const y = 131 + 31 * v - 18 * u - 106 * Math.exp(-3.4 * (u * u + v * v));
  return x.toFixed(1) + "," + y.toFixed(1);
}

const slices = sampleCloses.map((_, i) => {
  const u = (i - 10) / 10;
  const steps = Array.from({ length: 33 }, (_, j) => (j - 16) / 16);
  return {
    along: "M" + steps.map(v => project(u, v)).join(" "),
    across: "M" + steps.map(v => project(v, u)).join(" "),
  };
});

function Distribution() {
  const gradient = useId();
  return (
    <>
      <defs>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="20" y2="174">
          <stop stopColor="var(--momentum)" />
          <stop offset=".34" stopColor="#ffc2ce" />
          <stop offset=".72" stopColor="var(--steady)" />
          <stop offset="1" stopColor="#9672da" />
        </linearGradient>
      </defs>
      <path d="M16 118V51L204 15L284 77V144M204 15V82M150 12V164"
        stroke="currentColor" strokeDasharray=".6 4" opacity=".55" />
      <g className={styles.mesh} stroke={`url(#${gradient})`}>
        <path d={slices.map(s => s.across).join("")} strokeWidth=".85" strokeDasharray=".7 2" />
        {slices.map((slice, i) => (
          <g key={i} className={styles.slice} style={index(i)}>
            <path className={styles.contour} d={slice.along} />
            <path className={styles.plane} d={slice.along + "Z"} fill={`url(#${gradient})`} stroke="var(--warm-white)" />
          </g>
        ))}
      </g>
    </>
  );
}

function Campus() {
  const dots = useId();
  return (
    <>
      <defs>
        <pattern id={dots} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".65" fill="var(--steady)" />
        </pattern>
      </defs>
      <path d="M43 32V172M215 32V172M258 24V156M129 12V186" className={styles.construction}
        stroke="currentColor" strokeDasharray=".65 3.5" />
      <g className={styles.steps} stroke="var(--steady)">
        {[2, 1, 0].map(i => (
          <path key={i} transform={`translate(0 ${7 * i})`}
            d="M36 149H222L265 128H79ZM36 149V154H222L265 133V128M222 149V154" fill="#14101e" />
        ))}
        <path d="M36 149H222L265 128H79Z" fill={`url(#${dots})`} />
      </g>
      <g stroke="var(--steady)" opacity=".5" strokeDasharray="1 3">
        {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${96 + 36 * i} 56v72h13V56`} />)}
      </g>
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i} transform={`translate(${57 + 36 * i} 0)`} className={styles.slice} style={index(5 * i)}>
          <g className={styles.column} stroke="var(--momentum)">
            <path d="M-10 77H10V82H-10ZM-8 85H8V138H-8ZM-10 141H10V145H-10Z" fill="#231015" />
            <path d="M-5 85V138M-1 85V138M3 85V138M6 85V138" strokeDasharray=".8 2" />
            <path d="M10 77l6-3v5l-6 3M8 85l6-3v56l-4 3M10 145l6-3v-4l-6 3" strokeOpacity=".7" />
          </g>
        </g>
      ))}
      <g className={styles.roof} stroke="var(--steady)">
        <path d="M43 65 129 32 172 11 258 44V53L215 74H43Z" fill="#150e21" />
        <path d="M129 32 172 11 258 44 215 65Z" fill={`url(#${dots})`} />
        <path d="M43 65H215V74M43 69H215L258 48" />
        <path d="M62 61 129 37 196 61Z" fill={`url(#${dots})`} stroke="var(--momentum)" />
        <path d="M144 38l43-21m-29 26 43-21m-29 27 43-21m-29 26 43-21m-29 27 43-21" strokeOpacity=".45" />
      </g>
    </>
  );
}

const drawings = {
  "Student traders": Candles,
  "Quant societies": Distribution,
  "University communities": Campus,
};

export function AudienceDrawing({ audience }: { audience: (typeof participants)[number]["title"] }) {
  const Drawing = drawings[audience];
  return (
    <svg aria-hidden="true" viewBox="0 0 300 200" fill="none" strokeWidth="1.2"
      strokeLinecap="round" strokeLinejoin="round" className={styles.drawing}>
      <Drawing />
    </svg>
  );
}
