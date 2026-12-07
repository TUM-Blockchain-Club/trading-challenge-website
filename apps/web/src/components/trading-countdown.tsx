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
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-10">
        <div>
          <p className="font-mono text-sm uppercase tracking-[.16em] text-red-300">Online trading</p>
          <p className="mt-1 text-sm text-white/70">March 1–21, 2027</p>
        </div>
        <div>
          <p className="font-mono text-sm uppercase tracking-[.16em] text-red-300">Finale</p>
          <time dateTime="2027-04-30" className="mt-1 block text-sm text-white/70">April 30, 2027</time>
        </div>
      </div>
      {remaining !== null && remaining > 0 && (
        <p className="flex items-center gap-3">
          <strong className="text-signal text-5xl font-medium leading-none tracking-[-.07em] tabular-nums">{remaining}</strong>
          <span className="max-w-20 sm:max-w-none font-mono text-sm uppercase tracking-[.12em] text-white/65">{remaining === 1 ? "day" : "days"} to open</span>
        </p>
      )}
    </div>
  );
}
