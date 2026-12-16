import { SectionShell } from "@/components/section-shell";
import { VenueGallery, VenueMap } from "@/components/venue-views";

const directions = [
  { title: "Google Maps", href: "https://www.google.com/maps/search/?api=1&query=48.149526%2C11.567457" },
  { title: "TUM room finder", href: "https://nav.tum.de/room/0509.EG.980" },
];

export function Venue() {
  return (
    <SectionShell id="venue" eyebrow="Finale · April 3, 2027" title="TUM Audimax">
      <div className="-mt-2 mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p className="text-pretty leading-7 text-white/75 sm:text-lg">
          Arcisstraße 21, 80333 Munich · Ground floor, room 0980
        </p>
        <div className="flex flex-wrap gap-2">
          {directions.map(({ title, href }) => (
            <a key={title} href={href} target="_blank" rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-1 rounded-full border border-white/25 px-3 text-sm font-semibold transition-colors hover:bg-white/10 first:bg-white first:text-black first:hover:bg-red-200 sm:gap-3 sm:px-5">
              {title}
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
                <path d="M3 13 13 3M4 3h9v9" />
              </svg>
            </a>
          ))}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 md:gap-4">
        <VenueGallery />
        <VenueMap />
      </div>
    </SectionShell>
  );
}
