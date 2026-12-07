import Image from "next/image";
import { clubLinks, navigation } from "@/lib/content";

export function SiteHeader() {
  return <header className="absolute inset-x-0 top-0 z-40 px-4 pt-4 sm:px-7 sm:pt-6"><nav aria-label="Primary navigation" className="mx-auto flex max-w-[21rem] min-[360px]:whitespace-nowrap md:max-w-4xl items-center justify-between rounded-2xl border border-white/12 bg-black/30 px-4 py-3 backdrop-blur-xl sm:px-5">
    <div className="flex items-center gap-3"><a href={clubLinks.website} target="_blank" rel="noreferrer" className="rounded-sm" aria-label="Open the TUM Blockchain Club website"><Image src="/brand/tbc-mark-white.png" alt="" width={34} height={34} className="size-8 object-contain" priority /></a><a href="#top" aria-label="Trading Challenge home" className="border-l border-white/15 pl-3 text-sm font-medium tracking-[-.02em]"><span className="md:hidden">TBC</span><span className="hidden md:inline">Trading Challenge</span></a></div>
    <div className="hidden items-center gap-7 md:flex">{navigation.map((item) => <a key={item.href} href={item.href} className="text-sm text-white/58 transition-colors hover:text-white">{item.label}</a>)}</div>
    <a href="#register" className="rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-red-400 focus-visible:outline-red-400">Registration</a>
  </nav></header>;
}
