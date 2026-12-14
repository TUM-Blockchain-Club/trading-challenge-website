"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { clubLinks, navigation } from "@/lib/content";

export function SiteHeader() {
  const [active, setActive] = useState("");
  const reduce = useReducedMotion();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function update() {
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 145);
      setActive(current ? "#" + current.id : "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#010103]/80 backdrop-blur-xl">
      <nav aria-label="Primary navigation" className="mx-auto grid max-w-[86rem] grid-cols-[1fr_auto] items-center gap-x-2 px-2 min-[365px]:px-4 pt-2 sm:px-8 md:flex md:justify-between md:py-3 lg:px-12">
        <div className="flex items-center gap-1 md:gap-3">
          <a href={clubLinks.website} target="_blank" rel="noreferrer" className="grid size-11 shrink-0 place-items-center rounded-sm" aria-label="Open the TUM Blockchain Club website">
            <Image src="/brand/tbc-mark-white.png" alt="" width={34} height={34} className="size-8 object-contain" priority />
          </a>
          <a href="#top" className="flex min-h-11 items-center text-sm font-semibold tracking-tight md:pl-0">
            Trading Challenge
          </a>
        </div>
        <div className="col-span-2 row-start-2 grid grid-cols-4 md:flex md:items-center md:gap-7">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined}
              className="relative grid min-h-11 place-items-center rounded-sm text-sm text-white/75 transition-colors hover:text-white aria-current:text-white">
              {item.label}
              {active === item.href && (
                <motion.span layoutId="section-indicator" transition={{ duration: reduce ? 0 : .25 }}
                  className="absolute inset-x-2 bottom-0 h-0.5 bg-red-400 md:inset-x-0" />
              )}
            </a>
          ))}
        </div>
        <a href="#register" aria-current={active === "#register" ? "location" : undefined} className="col-start-2 row-start-1 inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-white px-3 py-2 text-sm font-semibold text-black transition hover:bg-red-300 md:px-5">Registration</a>
      </nav>
    </header>
  );
}
