"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { clubLinks, navigation, organizerName } from "@/lib/content";
import { cn } from "@/lib/utils";
import styles from "./site-header.module.css";

const sections = [{ label: "Overview", href: "#top" }, ...navigation] as const;

const icons = {
  "#top": "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  "#format": "m2 7 10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
  "#scoring": "M4 20v-6 M10 20V4 M16 20V9 M22 20V6",
  "#prizes": "M6 3h12v5a6 6 0 0 1-12 0z M6 5H2v1q0 6 5 6 M18 5h4v1q0 6-5 6 M12 14v6 M8 21h8",
  "#venue": "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  "#faq": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 .4-1 2 M12 17v.1",
};

function useCurrentSection() {
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("main section[id]"));
    const root = document.documentElement;

    function update() {
      const threshold = Math.max(100, root.clientHeight * 0.3);
      let current = targets.findLast(target => target.getBoundingClientRect().top <= threshold);

      // On tall screens several anchors can share the last scroll position.
      if (window.scrollY + root.clientHeight >= root.scrollHeight - 1) {
        const requested = targets.find(target => "#" + target.id === window.location.hash);
        current = requested && requested.getBoundingClientRect().top >= 40 ? requested : targets.at(-1);
      }
      setActive(current ? "#" + current.id : "#top");
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useCurrentSection();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = navigation.find(item => item.href === active);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }

    function handleFocus(event: FocusEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }

    function close() {
      setOpen(false);
    }

    const desktop = window.matchMedia("(min-width: 64rem)");
    document.addEventListener("focusin", handleFocus);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("focusin", handleFocus);
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      {open && (
        <div
          aria-hidden="true"
          className="pointer-events-auto fixed inset-0 bg-black/50 backdrop-blur-xs lg:hidden"
          onPointerDown={() => setOpen(false)}
        />
      )}
      <nav
        ref={nav}
        aria-label="Primary navigation"
        className={cn(styles.nav, "mx-auto grid items-center text-sm font-medium")}
      >
        <a
          href={clubLinks.website}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full transition-opacity hover:opacity-80 lg:pr-3"
          aria-label={`Open the ${organizerName} website`}
          onClick={() => setOpen(false)}
        >
          <Image src="/brand/tbc-mark-white.png" alt="" width={40} height={40} className="size-8 object-contain lg:size-9" />
          <span>TBC</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-3.5 text-white/75 max-[350px]:hidden">
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>

        <button
          ref={trigger}
          type="button"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-full font-semibold hover:bg-white/5 lg:hidden"
          aria-expanded={open}
          aria-controls="challenge-links"
          onClick={() => setOpen(!open)}
        >
          {current?.label ?? "Menu"}
          {current && <span className="sr-only"> menu</span>}
          <svg aria-hidden="true" viewBox="0 0 16 16" className={cn("size-4 transition-transform", open && "rotate-180")}>
            <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>

        <div
          id="challenge-links"
          className={cn(styles.links, open ? "flex" : "hidden", "col-span-full row-start-2 flex-col gap-1 lg:col-auto lg:row-auto lg:flex lg:flex-row")}
        >
          {sections.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}
              className="relative isolate flex min-h-11 items-center gap-2 rounded-full px-3 text-white/75 focus-visible:-outline-offset-2 transition-colors hover:bg-white/5 hover:text-white aria-[current=location]:text-foreground xl:px-4"
            >
              {active === href && (
                <motion.span
                  layoutId={reduce ? undefined : "section-indicator"}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/10 ring-inset"
                />
              )}
              <svg
                aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                className={cn("size-4", active === href && "text-(--momentum)")}
              >
                <path d={icons[href]} />
              </svg>
              {label}
            </a>
          ))}
        </div>

        <a
          href="#register"
          aria-current={active === "#register" ? "location" : undefined}
          onClick={() => setOpen(false)}
          className="group col-start-3 row-start-1 flex min-h-11 items-center justify-self-end gap-2 rounded-full bg-(--warm-white) px-3 font-semibold text-(--void) transition-colors hover:bg-(--momentum) aria-[current=location]:bg-(--momentum) sm:px-5"
        >
          Register
          <svg
            aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
            className="hidden size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5 lg:block"
          >
            <path d="M3 3l10 10M4 13h9V4" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
