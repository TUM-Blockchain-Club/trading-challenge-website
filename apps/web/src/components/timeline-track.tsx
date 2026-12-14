"use client";

import { motion, useReducedMotion } from "motion/react";

export function TimelineTrack({ index }: { index: number }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="absolute top-2 left-[5px] h-full w-px bg-white/15 lg:top-[5px] lg:h-px lg:w-full">
      <motion.div
        className="size-full origin-top-left bg-linear-to-b from-red-400 to-violet-400 lg:bg-linear-to-r"
        initial={false}
        whileInView={reduce ? undefined : { scale: [.01, 1] }}
        viewport={{ once: true, amount: .35 }}
        transition={{ duration: .45, delay: index * .25, ease: "easeOut" }}
      />
    </div>
  );
}
