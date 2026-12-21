"use client";

import { motion, useReducedMotion, useSpring, type MotionStyle } from "motion/react";
import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { participants } from "@/lib/content";
import styles from "./audience.module.css";

const spring = { stiffness: 260, damping: 26 };
const bound = (n: number) => Math.max(-1, Math.min(1, n));

export function AudienceCard({ track, children }: {
  track: (typeof participants)[number];
  children: ReactNode;
}) {
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function follow(event: PointerEvent<HTMLElement>) {
    if (reduce || !stage.current) return;
    const { left, top, width, height } = stage.current.getBoundingClientRect();
    // Account for the drawing's letterboxing when the disclosure opens.
    const scale = Math.min(width / 300, height / 200);
    x.set(bound((event.clientX - left - width / 2) / (120 * scale)));
    y.set(bound((event.clientY - top - height / 2) / (100 * scale)));
  }

  return (
    <motion.article
      className={styles.card}
      style={{ "--x": x, "--y": y } as MotionStyle}
      onPointerDown={follow}
      onPointerMove={follow}
      onPointerLeave={event => {
        if (event.pointerType === "touch") return;
        x.set(0);
        y.set(0);
      }}
      data-open={open}
    >
      <span className={styles.number} aria-hidden="true">{track.code}</span>
      <div className={styles.stage} ref={stage}>{children}</div>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {track.title}
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v17m-7-7 7 7 7-7" />
          </svg>
        </button>
      </h3>
      <div id={id} className={styles.description}>
        <p><span>{track.description}</span></p>
      </div>
    </motion.article>
  );
}
