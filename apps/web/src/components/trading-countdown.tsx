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
    <p className="order-2 mt-4 min-h-5 text-sm text-white/65">
      {remaining !== null && remaining > 0 && (
        <>Trading starts in {remaining} {remaining === 1 ? "day" : "days"}</>
      )}
    </p>
  );
}
