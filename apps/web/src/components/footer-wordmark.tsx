"use client";

import { useInView } from "motion/react";
import { useRef, type CSSProperties } from "react";
import styles from "./footer-wordmark.module.css";

const wordmark = "TBCTRADE";

export function FooterWordmark() {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { once: true, amount: 0.1 });

  const letters = Array.from(wordmark, (letter, index) => (
    <span
      key={index}
      className={styles.letter}
      style={{ "--index": index } as CSSProperties}
    >
      {letter}
    </span>
  ));

  return (
    <div className="mx-auto max-w-[86rem] px-5 sm:px-8 lg:px-12">
      <span className="sr-only">{wordmark}</span>
      <div
        ref={root}
        aria-hidden="true"
        className={styles.wordmark}
        data-visible={visible}
        style={{ "--count": wordmark.length } as CSSProperties}
      >
        <div className={styles.row}>{letters}</div>
        <div className={styles.reflection}>
          <div className={styles.row}>{letters}</div>
        </div>
      </div>
    </div>
  );
}
