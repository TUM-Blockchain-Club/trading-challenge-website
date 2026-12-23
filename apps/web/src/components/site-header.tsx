"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clubLinks, navigation, notificationHref, notificationLabel, organizerName } from "@/lib/content";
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
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    links.current?.querySelector("a")?.focus({ preventScroll: true });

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
    <header className={styles.header}>
      <nav ref={nav} aria-label="Primary navigation" className={styles.nav}>
        <a
          href={clubLinks.website}
          target="_blank"
          rel="noreferrer"
          className={styles.brand}
          aria-label={`Open the ${organizerName} website`}
          onClick={() => setOpen(false)}
        >
          <Image src="/brand/tbc-mark-white.png" alt="" width={28} height={28} unoptimized />
          <span>TBC</span>
        </a>

        <div ref={links} id="challenge-links" className={styles.links} data-open={open}>
          {sections.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="?video=challenge-introduction"
          aria-haspopup="dialog"
          aria-label="Watch film"
          title="Watch film"
          className={styles.film}
          onClick={() => setOpen(false)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 6.5 14 10l-6 3.5Z" fill="currentColor" />
          </svg>
        </a>

        <a
          href={notificationHref}
          aria-haspopup="dialog"
          aria-controls="newsletter"
          aria-current={active === "#register" ? "location" : undefined}
          onClick={() => setOpen(false)}
          className={styles.register}
        >
          <span>{notificationLabel}</span>
        </a>

        <button
          ref={trigger}
          type="button"
          className={styles.trigger}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="challenge-links"
          onClick={() => setOpen(!open)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2.25" y="2.75" width="15.5" height="14.5" rx="3" />
            <path d="M12.5 3v14" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
