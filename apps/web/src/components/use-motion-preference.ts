import { useSyncExternalStore } from "react";

const motionPreference = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribeToMotion(update: () => void) {
  const preference = motionPreference();
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribeToMotion, () => motionPreference().matches, () => false);
}
