"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const values = [100, 101.5, 104, 108, 113, 118, 122, 124, 123, 120, 116, 111, 107, 105, 107, 113, 121, 129.6];
const width = 640, height = 300, pad = 18, min = 94, max = 132;
const reference = 112;
const referenceY = height - pad - ((reference - min) / (max - min)) * (height - pad * 2);
const points = values.map((value, index) => ({ value, x: pad + (index / (values.length - 1)) * (width - pad * 2), y: height - pad - ((value - min) / (max - min)) * (height - pad * 2) }));

const curve = points.reduce((path, point, index) => {
  if (index === 0) return `M ${point.x} ${point.y}`;
  const previous = points[index - 1];
  const beforePrevious = points[index - 2] ?? previous;
  const next = points[index + 1] ?? point;
  const controlOneX = previous.x + (point.x - beforePrevious.x) / 6;
  const controlOneY = previous.y + (point.y - beforePrevious.y) / 6;
  const controlTwoX = point.x - (next.x - previous.x) / 6;
  const controlTwoY = point.y - (next.y - previous.y) / 6;
  return `${path} C ${controlOneX} ${controlOneY}, ${controlTwoX} ${controlTwoY}, ${point.x} ${point.y}`;
}, "");
const area = `${curve} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`;

export function StrategyChart() {
  const [active, setActive] = useState(points.length - 1);
  const reduceMotion = useReducedMotion();
  const id = useId().replaceAll(":", "");
  const point = points[active];
  const above = point.value >= reference;
  return <div className="relative overflow-hidden rounded-[1.4rem] border border-white/12 bg-black/35 p-3 shadow-2xl shadow-black/45 backdrop-blur-xl sm:p-5">
    <div className="mb-5 flex items-start justify-between gap-4 px-1"><div><p className="font-mono text-[.62rem] uppercase tracking-[.18em] text-white/40">Strategy trace / demo data</p><p className="mt-2 text-2xl font-medium tracking-[-.04em]">129.6 <span className="text-sm text-emerald-400">+29.6%</span></p></div><div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/8 px-3 py-1.5 font-mono text-[.6rem] uppercase tracking-[.14em] text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-400" /> Simulated</div></div>
    <div className="relative"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Smooth demo strategy curve with one rise, one drawdown, and a final rise, shown green above the reference line and red below it" className="h-auto w-full overflow-visible" onPointerMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); const x = ((event.clientX - bounds.left) / bounds.width) * width; const index = Math.round(((x - pad) / (width - pad * 2)) * (points.length - 1)); setActive(Math.max(0, Math.min(points.length - 1, index))); }} onPointerLeave={() => setActive(points.length - 1)}>
      <defs>
        <linearGradient id={`${id}-gain`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#00d294" stopOpacity=".34" /><stop offset="1" stopColor="#00d294" stopOpacity=".02" /></linearGradient>
        <linearGradient id={`${id}-loss`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ef4444" stopOpacity=".04" /><stop offset="1" stopColor="#ef4444" stopOpacity=".3" /></linearGradient>
        <clipPath id={`${id}-above`}><rect x="0" y="0" width={width} height={referenceY} /></clipPath>
        <clipPath id={`${id}-below`}><rect x="0" y={referenceY} width={width} height={height - referenceY} /></clipPath>
      </defs>
      {[0, 1, 2, 3, 4].map((row) => <line key={row} x1="0" x2={width} y1={row * 70 + 10} y2={row * 70 + 10} stroke="rgba(255,255,255,.08)" strokeDasharray="3 7" />)}
      <motion.path d={area} fill={`url(#${id}-gain)`} clipPath={`url(#${id}-above)`} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} />
      <motion.path d={area} fill={`url(#${id}-loss)`} clipPath={`url(#${id}-below)`} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} />
      <line x1="0" x2={width} y1={referenceY} y2={referenceY} stroke="rgba(247,244,239,.4)" strokeDasharray="5 7" />
      <text x={pad} y={referenceY - 8} fill="rgba(247,244,239,.48)" fontSize="10" fontFamily="monospace">REFERENCE 112.0</text>
      <motion.path d={curve} fill="none" stroke="#00d294" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#${id}-above)`} initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.25, ease: "easeOut", delay: .15 }} />
      <motion.path d={curve} fill="none" stroke="#ff5d55" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#${id}-below)`} initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.25, ease: "easeOut", delay: .15 }} />
      <line x1={point.x} x2={point.x} y1="0" y2={height} stroke="rgba(247,244,239,.35)" strokeDasharray="3 6" /><circle cx={point.x} cy={point.y} r="8" fill="#010103" stroke={above ? "#00d294" : "#ff5d55"} strokeWidth="3" /><rect x={Math.min(point.x + 10, width - 104)} y={Math.max(8, point.y - 43)} width="92" height="30" rx="6" fill="#f7f4ef" /><text x={Math.min(point.x + 56, width - 58)} y={Math.max(28, point.y - 23)} fill="#08070b" textAnchor="middle" fontSize="12" fontFamily="monospace">Index {point.value.toFixed(1)}</text>
    </svg><div className="pointer-events-none absolute inset-x-1 bottom-0 flex justify-between font-mono text-[.55rem] uppercase tracking-[.12em] text-white/30"><span>Open</span><span>Midpoint</span><span>Finale</span></div></div>
  </div>;
}
