import Image from "next/image";
import { challengeIntro, clubLinks, notificationHref, notificationLabel, organizerName } from "@/lib/content";
import { MarketArtwork } from "./market-artwork";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="event-title">
      <div className={styles.heading}>
        <div className={styles.organizer}>
          <Image src="/brand/tbc-mark-white.png" alt="" width={36} height={36} unoptimized />
          {organizerName} <span>2027</span>
        </div>
        <h1 id="event-title">Trading<br />Challenge</h1>
      </div>
      <MarketArtwork>
        <Image src="/grid-bull.webp" alt="" width={1774} height={887} preload unoptimized />
        <div className={styles.campus} aria-hidden="true">
          <Image src="/venue/entrance.webp" alt="" fill sizes="(min-width: 1376px) 680px, (min-width: 900px) 50vw, 95vw" />
          <span>TUM Audimax · Albert Ottenbacher · CC BY-SA 3.0 · Cropped</span>
        </div>
      </MarketArtwork>
      <div className={styles.details}>
        <p className={styles.intro}>{challengeIntro}</p>
        <div className={styles.dates}>
          <a href="#format">
            <span>Online trading</span>
            <strong><time dateTime="2027-03-01">March 1</time>–<time dateTime="2027-03-21">21</time></strong>
          </a>
          <a href="#venue">
            <span>Munich finale</span>
            <strong><time dateTime="2027-04-03">April 3</time></strong>
          </a>
        </div>
        <div className={styles.actions}>
          <a href={notificationHref} aria-haspopup="dialog" aria-controls="newsletter" className="market-action">
            {notificationLabel}
            <svg aria-hidden="true" className="max-[20rem]:hidden" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M8 1v13m-5-5 5 5 5-5" />
            </svg>
          </a>
          <a href={clubLinks.partnership} className={styles.contact}>
            Partner with us
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
