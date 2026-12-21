"use client";

import { useState } from "react";
import { findSchools } from "@/lib/schools";

export function SchoolField() {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const matches = findSchools(value);
  const expanded = open && matches.length > 0;

  function close() {
    setOpen(false);
    setActive(-1);
  }

  function select(index: number) {
    setValue(matches[index].name);
    close();
  }

  return (
    <div className="relative">
      <label htmlFor="school">School or university</label>
      <input
        id="school" name="school" required maxLength={180} pattern=".*\S.*"
        role="combobox" autoComplete="off" aria-autocomplete="list"
        aria-expanded={expanded} aria-controls="school-options"
        aria-activedescendant={expanded && active >= 0 ? `school-${active}` : undefined}
        aria-describedby="school-help"
        placeholder="Name or abbreviation"
        value={value}
        onChange={event => {
          setValue(event.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={close}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Escape" && expanded) {
            event.preventDefault();
            close();
          } else if (event.key === "Enter" && expanded && active >= 0) {
            event.preventDefault();
            select(active);
          } else if (matches.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault();
            const next = event.key === "ArrowDown" ? (active + 1) % matches.length
              : active <= 0 ? matches.length - 1 : active - 1;
            setOpen(true);
            setActive(next);
            requestAnimationFrame(() => document.getElementById(`school-${next}`)?.scrollIntoView({ block: "nearest" }));
          }
        }}
      />
      <ul
        role="listbox" id="school-options" aria-label="School suggestions" hidden={!expanded}
        className="absolute inset-x-0 top-[4.75rem] z-10 max-h-44 overflow-y-auto overscroll-contain border border-white/30 bg-(--panel) shadow-xl"
      >
        {matches.map(({ name, country, abbreviation }, index) => (
          <li
            key={name} id={`school-${index}`} role="option" aria-selected={index === active}
            className="flex min-h-12 cursor-pointer items-center justify-between gap-3 border-b border-(--line) px-3 py-2 hover:bg-white/10 aria-selected:bg-white/15"
            onMouseDown={event => event.preventDefault()}
            onClick={() => select(index)}
          >
            <span>{name}</span>
            <span className="shrink-0 font-mono text-(--steady)">{abbreviation} · {country}</span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 min-h-12 pt-1 text-(--muted)" id="school-help">
        Can’t find your school? Enter its full name.
      </p>
    </div>
  );
}
