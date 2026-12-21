import { SectionShell } from "@/components/section-shell";
import { VenueGallery, VenueMap } from "@/components/venue-views";
import { finaleIntro } from "@/lib/content";

const directions = [
  { title: "Google Maps", href: "https://www.google.com/maps/search/?api=1&query=48.149526%2C11.567457" },
  { title: "TUM room finder", href: "https://nav.tum.de/room/0509.EG.980" },
];

export function Venue() {
  return (
    <SectionShell
      id="venue" eyebrow="Finale · April 3, 2027" title="Meet in Munich"
      aside={
        <p className="max-w-[41ch] text-pretty leading-relaxed text-white/75 md:text-lg">
          {finaleIntro}
        </p>
      }
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-(--line) pt-5">
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <strong className="text-xl font-medium tracking-tight">TUM Audimax</strong>
          <span className="text-pretty text-white/75">Arcisstraße 21, 80333 Munich · Ground floor, room 0980</span>
        </p>
        <div className="flex flex-wrap gap-x-5">
          {directions.map(({ title, href }) => (
            <a key={title} href={href} target="_blank" rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold transition-colors hover:text-(--momentum)">
              {title}
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
                <path d="M3 13 13 3M4 3h9v9" />
              </svg>
            </a>
          ))}
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-2 md:gap-4">
        <VenueGallery />
        <VenueMap />
      </div>
    </SectionShell>
  );
}
