"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import { notificationHref, timeline } from "@/lib/content";
import { sampleCloses } from "@/lib/simulation";
import { useTradingDay } from "./trading-day";
import { CandlestickChart } from "./ui/candlestick-chart";
import styles from "./challenge-format.module.css";

type Preview = "trading" | "finale";

// Each tick represents one calendar day, including the gap after trading closes.
const calendarDays = 31 + 3;
const dates = [
  { preview: "trading", label: "March 1–21", description: "Show trading chart" },
  { preview: "finale", label: "April 3", description: "Show Munich finale" },
] as const;

function Arrow({ preview = false }: { preview?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none"
      stroke="currentColor" strokeWidth="1.5" className={preview ? styles.chevron : undefined}>
      <path d={preview ? "M6 3l6 6-6 6" : "M3 3l12 12M4 15h11V4"} />
    </svg>
  );
}

export function ChallengeFormat() {
  const [preview, setPreview] = useState<Preview>("trading");
  const { day, playing, togglePlayback } = useTradingDay();
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const finale = preview === "finale";

  function show(next: Preview) {
    if (next === "finale" && playing) togglePlayback();
    setPreview(next);
    // On small screens the preview sits below all four phases.
    if (window.matchMedia("(width < 56.25rem)").matches) {
      panel.current?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <div className={`market-frame ${styles.format}`}>
      <ol className={styles.timeline}>
        {timeline.map((item, index) => {
          const label = (
            <>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <span className={styles.phase}>{item.phase}</span>
              <span className={styles.date}>
                {"date" in item ? <time dateTime={item.date}>{item.state}</time> : item.state}
              </span>
              <span className={styles.detail}>{item.detail}</span>
              <Arrow preview={"preview" in item} />
            </>
          );
          return (
            <li key={item.phase}>
              {"href" in item ? (
                <a
                  className={styles.row} href={item.href}
                  aria-haspopup={item.href === notificationHref ? "dialog" : undefined}
                  aria-controls={item.href === notificationHref ? "newsletter" : undefined}
                >
                  {label}
                </a>
              ) : (
                <button type="button" className={styles.row} aria-controls={id}
                  aria-pressed={preview === item.preview} onClick={() => show(item.preview)}>
                  {label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
      <div className={styles.panel} ref={panel}>
        <div className={styles.calendar} role="group" aria-label="Event preview">
          {dates.map((date) => (
            <button type="button" key={date.preview} aria-pressed={preview === date.preview}
              aria-controls={id} onClick={() => show(date.preview)}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                <path d={date.preview === "trading"
                  ? "M4 5v4m0 7v4m8-18v4m0 9v4m8-12v4m0 7v4M2 9h4v7H2zm8-3h4v9h-4zm8 5h4v7h-4z"
                  : "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"} />
              </svg>
              {date.label}<span className="sr-only"> · {date.description}</span>
            </button>
          ))}
          <div className={styles.scale} aria-hidden="true">
            {Array.from({ length: calendarDays }, (_, i) => (
              <span key={i} data-active={!finale && i < day} data-break={i >= sampleCloses.length} />
            ))}
            <motion.i initial={false}
              animate={{ left: finale ? "100%" : (day - 1) / (calendarDays - 1) * 100 + "%" }}
              transition={{ duration: reduce || !finale ? 0 : .24, ease: [.22, 1, .36, 1] }} />
          </div>
        </div>
        <div className={styles.stage} id={id}>
          <div inert={finale}>
            <CandlestickChart />
          </div>
          <figure className={styles.photo} inert={!finale}>
            <Image src="/venue/entrance.webp" alt="The TUM Audimax entrance seen from the courtyard above"
              fill sizes="(min-width: 1376px) 680px, (min-width: 900px) 50vw, 95vw" className="object-cover" />
            <figcaption>
              <a className={styles.venue} href="#venue">TUM Audimax <Arrow /></a>
              <div className="text-sm leading-6 text-white/80 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white">
                <a href="https://commons.wikimedia.org/wiki/File:TU_M%C3%BCnchen_Wienandsbau_101_4188.jpg">Photo by Albert Ottenbacher</a>
                {" · "}<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Cropped to fit
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
