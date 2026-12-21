"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const photos = [
  { name: "entrance", id: 4188, alt: "The Audimax entrance seen from above the TUM courtyard" },
  { name: "facade", id: 4224, alt: "Curved glass façade of the Audimax behind the courtyard trees" },
  { name: "courtyard", id: 4215, alt: "Glass and concrete architecture looking up from the Audimax courtyard" },
];

const frame = "relative aspect-4/3 overflow-hidden bg-(--panel)";
const credit = "mt-3 text-sm leading-6 text-white/65 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white";

export function VenueGallery() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  return (
    <figure aria-label="Audimax photos">
      <div className={frame}>
        {photos.map((item, i) => (
          <Image key={item.name} src={`/venue/${item.name}.webp`} alt={i === index ? item.alt : ""} fill
            sizes="(min-width: 1376px) 640px, (min-width: 768px) 46vw, 95vw"
            className={cn("object-cover motion-safe:transition-opacity motion-safe:duration-240", i !== index && "opacity-0")} />
        ))}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
          <span aria-live="polite" aria-atomic="true" className="rounded-full bg-black/85 px-3 py-1.5 font-mono text-sm">
            {index + 1} / {photos.length}
            <span className="sr-only"> {photo.alt}</span>
          </span>
          <div className="flex gap-2">
            {[-1, 1].map((step) => (
              <button type="button" key={step} onClick={() => setIndex((index + step + photos.length) % photos.length)}
                aria-label={step < 0 ? "Previous venue photo" : "Next venue photo"}
                className="grid size-11 place-items-center rounded-full bg-black/85 text-white transition-colors hover:bg-white hover:text-black">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={step < 0 ? "rotate-180" : undefined}>
                  <path d="M3 12h17m-7-7 7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
      <figcaption className={credit}>
        <a href={`https://commons.wikimedia.org/wiki/File:TU_M%C3%BCnchen_Wienandsbau_101_${photo.id}.jpg`}>Photo by Albert Ottenbacher</a>
        {" · "}<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Cropped to fit
      </figcaption>
    </figure>
  );
}

// Percentages use the original 4:3 map extents. Keep each pin on its geographic point.
const views = [
  { name: "Munich", file: "munich", x: 44.42, y: 36.33, landmarks: [
    { label: "Hauptbahnhof", x: 31.36, y: 58.11 },
    { label: "Marienplatz", x: 54.25, y: 67.11 },
  ] },
  { name: "Campus", file: "campus", x: 50, y: 50, landmarks: [
    { label: "Theresienstraße", x: 37.59, y: 33.64 },
    { label: "Königsplatz", x: 32.47, y: 87.24 },
  ] },
];

export function VenueMap() {
  const [selected, setSelected] = useState(0);

  return (
    <figure aria-label="Audimax location" className="@container">
      <div className="relative">
        <div className={frame}>
          {views.map(({ name, file, x, y, landmarks }, i) => (
            <div key={file} aria-hidden={selected !== i}
              className={cn("absolute inset-0 motion-safe:transition-opacity motion-safe:duration-240", selected !== i && "opacity-0")}>
              <Image src={`/venue/${file}.webp`} alt={`TUM Audimax on the ${name} map`} fill unoptimized />
              {landmarks.map(({ label, x, y }, j) => (
                <span key={label} style={{ left: x + "%", top: y + "%" }}
                  className={cn("absolute flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-sm font-medium text-white/90 [text-shadow:0_1px_4px_black,0_1px_4px_black]", (j === 0 || file === "campus") ? "-translate-y-[calc(100%-4px)] flex-col-reverse" : "-translate-y-1")}>
                  <span className="size-2 rounded-full bg-white ring-2 ring-black/60" />
                  {label}
                </span>
              ))}
              <span className="absolute size-4 -translate-1/2 rounded-full border-2 border-white bg-red-500 ring-8 ring-red-500/25"
                style={{ left: x + "%", top: y + "%" }}>
                <span className={cn("absolute bg-(--momentum) px-3 py-1 text-sm font-bold text-black",
                  file === "campus" ? "top-1/2 left-7 -translate-y-1/2" : "bottom-7 left-1/2 -translate-x-1/2")}>
                  Audimax
                </span>
              </span>
            </div>
          ))}
        </div>
        <div role="group" aria-label="Map view" className="mx-auto mt-3 flex w-fit rounded-full border border-white/15 bg-black/90 p-1 @min-[460px]:absolute @min-[460px]:right-3 @min-[460px]:bottom-3">
          {views.map(({ name }, i) => (
            <button type="button" key={name} onClick={() => setSelected(i)} aria-pressed={selected === i}
              className="min-h-11 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-black sm:px-4">
              {name}
            </button>
          ))}
        </div>
      </div>
      <figcaption className={credit}>
        <a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </figcaption>
    </figure>
  );
}
