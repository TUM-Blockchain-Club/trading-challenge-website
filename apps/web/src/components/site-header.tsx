import Image from "next/image";
import { clubLinks, navigation } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="relative z-40 px-4 pt-3 md:absolute md:inset-x-0 md:top-0 md:px-7 md:pt-6">
      <nav aria-label="Primary navigation" className="mx-auto grid max-w-4xl grid-cols-[1fr_auto] items-center gap-x-2 rounded-2xl border border-white/12 bg-black/30 px-3 pt-2 backdrop-blur-xl md:flex md:justify-between md:px-5 md:py-3">
        <div className="flex items-center gap-1 md:gap-3">
          <a href={clubLinks.website} target="_blank" rel="noreferrer" className="grid size-11 shrink-0 place-items-center rounded-sm md:size-8" aria-label="Open the TUM Blockchain Club website">
            <Image src="/brand/tbc-mark-white.png" alt="" width={34} height={34} className="size-8 object-contain" priority />
          </a>
          <a href="#top" className="flex min-h-11 items-center pl-1 text-sm font-medium tracking-tight md:min-h-0 md:border-l md:border-white/15 md:pl-3">Trading Challenge</a>
        </div>
        <div className="col-span-2 row-start-2 grid grid-cols-4 md:flex md:items-center md:gap-7">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="grid min-h-11 place-items-center rounded-sm text-sm text-white/75 transition-colors hover:text-white md:min-h-0">{item.label}</a>
          ))}
        </div>
        <a href="#register" className="col-start-2 row-start-1 inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-white px-3 py-2 text-sm font-semibold text-black transition hover:bg-red-400 focus-visible:outline-red-400 md:min-h-0 md:px-4">Launch status</a>
      </nav>
    </header>
  );
}
