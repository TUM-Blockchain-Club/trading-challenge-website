"use client";

import { useSyncExternalStore } from "react";

const day = 86_400_000;
const openingDay = Date.UTC(2027, 2, 1);
const munichDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function daysToOpening() {
  const localDate = munichDate.format(new Date());
  return (openingDay - Date.parse(localDate + "T00:00:00Z")) / day;
}

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export function TradingCountdown() {
  const remaining = useSyncExternalStore(subscribe, daysToOpening, () => null);

  return (
    <div className="trading-band">
      <div>
        <p>Trading</p>
        <span>Mar 1–21<span className="hidden sm:inline">, 2027</span></span>
      </div>
      <div>
        <p>Finale</p>
        <time dateTime="2027-04-03">Apr 3, 2027</time>
      </div>
      {remaining !== null && remaining > 0 && (
        <div className="flex items-center gap-2 sm:gap-4">
          <strong className="text-signal text-4xl leading-none font-medium tracking-[-.07em] tabular-nums sm:text-5xl">{remaining}</strong>
          <span className="max-w-12 leading-tight sm:max-w-none">{remaining === 1 ? "day" : "days"} to go</span>
        </div>
      )}
    </div>
  );
}
