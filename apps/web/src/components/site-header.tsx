"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { clubLinks, navigation, organizerName } from "@/lib/content";
import { cn } from "@/lib/utils";
import styles from "./site-header.module.css";

const sections = [{ label: "Overview", href: "#top" }, ...navigation] as const;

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
          className={styles.brand}
          aria-label={`Open the ${organizerName} website`}
          onClick={() => setOpen(false)}
        >
          <Image src="/brand/tbc-mark-white.png" alt="" width={40} height={40} className="size-8 object-contain lg:size-9" />
          <span>TBC</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-3.5 text-(--muted) max-[350px]:hidden">
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>

        <button
          ref={trigger}
          type="button"
          className={styles.trigger}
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
          className={cn(styles.links, open ? "flex" : "hidden", "lg:flex")}
        >
          {sections.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}
              className={styles.section}
            >
              {label}
              {active === href && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reduce ? undefined : "section-indicator"}
                  transition={{ duration: reduce ? 0 : .22, ease: [.22, 1, .36, 1] }}
                  className={styles.indicator}
                />
              )}
            </a>
          ))}
          <a
            href="?video=challenge-introduction"
            className={styles.film}
            aria-haspopup="dialog"
            onClick={() => {
              // Keep a visible focus target for the player to restore on mobile.
              if (open) trigger.current?.focus({ preventScroll: true });
              setOpen(false);
            }}
          >
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
              <path d="M3 1 15 8 3 15Z" />
            </svg>
            Watch film
          </a>
        </div>

        <a
          href="#register" aria-haspopup="dialog" aria-controls="newsletter"
          aria-current={active === "#register" ? "location" : undefined}
          onClick={() => setOpen(false)}
          className={cn(styles.register, "group")}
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
