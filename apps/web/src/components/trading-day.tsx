"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { sampleCloses } from "@/lib/simulation";

const lastDay = sampleCloses.length;
const TradingDayContext = createContext<{
  day: number;
  playing: boolean;
  seek: (day: number) => void;
  togglePlayback: () => void;
} | null>(null);

// All views share the same 1-based session, including when jumping between anchors.
export function TradingDayProvider({ children }: { children: ReactNode }) {
  const [day, setDay] = useState(lastDay);
  const [playing, setPlaying] = useState(false);

  function seek(next: number) {
    setPlaying(false);
    setDay(Math.max(1, Math.min(lastDay, next)));
  }

  function togglePlayback() {
    if (day === lastDay) setDay(1);
    setPlaying(!playing);
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setDay(day + 1);
      if (day + 1 === lastDay) setPlaying(false);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [day, playing]);

  return (
    <TradingDayContext.Provider value={{ day, playing, seek, togglePlayback }}>
      {children}
    </TradingDayContext.Provider>
  );
}

export function useTradingDay() {
  const value = useContext(TradingDayContext);
  if (!value) throw new Error("Missing TradingDayProvider");
  return value;
}
