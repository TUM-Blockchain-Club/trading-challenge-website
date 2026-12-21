"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useId, useRef } from "react";

// Radii along a turned cup. Draw the cross sections and their connecting ribs
// separately so that the open mouth and the narrow stem stay legible.
const profile = [
  [42, 91], [46, 92], [51, 91], [55, 88], [69, 86], [87, 82],
  [103, 76], [119, 68], [133, 57], [145, 44], [155, 27], [160, 19],
  [165, 16], [171, 16], [175, 12], [191, 10], [204, 12], [210, 17],
  [216, 32], [219, 44], [224, 47], [229, 47], [231, 58], [240, 58],
];

const pitch = .19;

// Project the visible half of the turned surface. Each rib wraps back around
// the rim as it passes behind the cup, leaving the silhouette unchanged.
function ribs(turn: number) {
  return Array.from({ length: 24 }, (_, i) => {
    const angle = (turn + Math.PI * (1 + i / 24)) % Math.PI;
    const x = Math.cos(angle);
    const depth = Math.sin(angle) * pitch;
    return "M" + profile.map(([y, r]) =>
      `${(x * r).toFixed(1)} ${(y + depth * r).toFixed(1)}`
    ).join("L");
  }).join("");
}

export function Trophy() {
  const id = useId();
  const reduced = useReducedMotion();
  const rest = useRef(0);
  const turn = useSpring(0, { stiffness: 80, damping: 17 });
  const wires = useTransform(() => ribs(turn.get()));
  const handles = useTransform(() =>
    `matrix(${Math.cos(turn.get())}, ${Math.sin(turn.get()) * pitch}, 0, 1, 0, 0)`
  );
  const light = useTransform(() => `translate(${Math.sin(turn.get()) * 72} 0)`);

  function rotate() {
    rest.current += Math.PI;
    if (reduced) turn.jump(rest.current);
    else turn.set(rest.current);
  }

  return (
    <button
      type="button"
      aria-label="Rotate the trophy"
      className="market-field group relative grid w-full cursor-pointer place-items-center border-y border-(--line) outline-offset-[-3px] md:border-x"
      onPointerMove={event => {
        if (reduced || event.pointerType === "touch") return;
        const { left, width } = event.currentTarget.getBoundingClientRect();
        turn.set(rest.current + ((event.clientX - left) / width - .5) * 1.4);
      }}
      onPointerLeave={() => turn.set(rest.current)}
      onClick={rotate}
    >
      <svg aria-hidden="true" viewBox="-200 0 400 280" className="market-drawing mx-auto h-full max-h-96 w-full" fill="none">
        <defs>
          <motion.linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-140" x2="140" gradientTransform={light}>
            <stop stopColor="var(--action)" />
            <stop offset=".35" stopColor="var(--momentum)" />
            <stop offset=".5" stopColor="#ffe5e9" />
            <stop offset=".7" stopColor="var(--steady)" />
            <stop offset="1" stopColor="#a376fb" />
          </motion.linearGradient>
        </defs>
        <path d="M-200 42H200M-200 240H200M0 0V280M-92 0V280M92 0V280" stroke="#fff4" strokeDasharray="2 5" />
        <g stroke={`url(#${id})`} strokeWidth=".85">
          <motion.g style={{ transform: handles, transformBox: "fill-box", transformOrigin: "center" }}>
            {[-1, 1].map(side => (
              <g key={side} transform={`scale(${side} 1)`} stroke={side < 0 ? "var(--momentum)" : "var(--steady)"}>
                {Array.from({ length: 8 }, (_, i) => (
                  <path key={i} opacity={1 - i * .08} d={`M88 ${58 + i * 2} C${179 - i * 5} ${24 + i * 3}, ${154 - i * 3} 124, 54 ${136 - i * .8}`} />
                ))}
              </g>
            ))}
          </motion.g>
          {profile.map(([y, radius]) => (
            <ellipse key={y} cy={y} rx={radius} ry={radius * pitch} opacity={y < 56 ? 1 : .65} />
          ))}
          <motion.path d={wires} opacity=".72" />
        </g>
      </svg>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="absolute right-4 bottom-4 size-5 text-(--muted) transition-colors group-hover:text-(--momentum) group-focus-visible:text-(--momentum)">
        <path d="M9 6 6 9l3 3M6 9c10-3 16 0 16 4s-6 6-13 5-9-5-6-7" />
      </svg>
    </button>
  );
}
