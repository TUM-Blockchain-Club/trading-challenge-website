import Image from "next/image";
import { clubLinks, organizerName } from "@/lib/content";
import { TradingCountdown } from "./trading-countdown";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section id="top" className="overflow-hidden border-b border-white/10 bg-black">
      <div className={styles.hero}>
        <div className={styles.heading}>
          <div className="flex items-center gap-3 text-sm font-medium sm:text-base">
            <Image src="/brand/tbc-mark-white.png" alt="" width={36} height={36} className="size-8 object-contain sm:size-9" />
            {organizerName}
            <span className="border-l border-white/30 pl-3 font-mono text-red-400">2027</span>
          </div>
          <h1 className="mt-3 font-bold tracking-[-.055em] sm:mt-7">
            Trading<br />Challenge
          </h1>
        </div>
        <Image
          src="/market-bull.webp"
          width={1254}
          height={1254}
          alt=""
          preload
          unoptimized
          className={styles.art}
        />
        <div className={styles.details}>
          <p className="order-1 mt-6 max-w-[31rem] text-pretty leading-relaxed text-white/75 sm:text-lg md:order-none md:mt-0">
            Trade with virtual capital for 21 days. Aim for the highest return or the best Sharpe ratio. Finalists present their strategies at TUM Audimax.
          </p>
          <dl className={styles.dates}>
            <div>
              <dt>Online trading</dt>
              <dd><time dateTime="2027-03-01">March 1</time>–<time dateTime="2027-03-21">21</time></dd>
            </div>
            <div>
              <dt>Munich finale</dt>
              <dd><time dateTime="2027-04-03">April 3</time></dd>
            </div>
          </dl>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:justify-start">
            <a href="#register" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ff575c] px-3 text-sm sm:px-4 font-bold text-black transition-colors hover:bg-red-300 lg:min-h-14 lg:gap-4 lg:px-8 lg:text-base">
              Register
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5">
                <path d="M8 1v13m-5-5 5 5 5-5" />
              </svg>
            </a>
            <a href={clubLinks.partnership} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/30 px-3 text-sm sm:px-4 font-semibold text-white transition-colors hover:bg-white/10 lg:px-7 lg:text-base">
              Partner with us
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="hidden lg:block">
                <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </div>
          <TradingCountdown />
        </div>
      </div>
    </section>
  );
}
