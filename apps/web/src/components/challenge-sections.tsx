import { SectionShell } from "@/components/section-shell";
import { ScoringDemo } from "./scoring-demo";
import { TimelineTrack } from "./timeline-track";
import { timeline, participants } from "@/lib/content";

const audienceIcons = {
  "Student traders": {
    color: "text-red-300",
    icon: <>
      <path d="M7 17v4m0 9v4m10-22v5m0 9v5M27 5v5m0 8v6" />
      <path d="M4 21h6v9H4zm10-4h6v9h-6zm10-7h6v8h-6z" fill="currentColor" fillOpacity=".15" />
    </>,
  },
  "Quant societies": {
    color: "text-violet-300",
    icon: <>
      <path d="M3 29h30M4 26c8 0 7-17 14-17s6 17 14 17" />
      <path d="M18 12v14" strokeDasharray="2 4" opacity=".65" />
    </>,
  },
  "University communities": {
    color: "text-rose-200",
    icon: <>
      <path d="m3 13 15-8 15 8H3Zm3 17h24M3 33h30M8 17v9m7-9v9m6-9v9m7-9v9" />
    </>,
  },
};

export function ChallengeSections() {
  return <>
    <SectionShell id="format" eyebrow="Format" title="How it works">
      <ol className="relative grid lg:grid-cols-4">
          {timeline.map((item, index) => <li key={item.phase} className="relative flex flex-col items-start gap-2 pb-6 pl-7 last:pb-0 lg:pt-8 lg:pb-0 lg:pl-0 lg:pr-7">
            {index < timeline.length - 1 && <TimelineTrack index={index} />}
            <span aria-hidden="true" className="absolute top-1 left-0 size-3 rounded-full border-2 border-red-300 bg-[#160f17] lg:top-0" />
            <h3 className="text-2xl font-medium tracking-tight">{item.phase}</h3>
            <p className="max-w-lg leading-6 lg:min-h-18 text-white/70">{item.detail}</p>
            {"date" in item ? (
              <time dateTime={item.date} aria-label={item.state} className="finale-date mt-2">
                <span>April</span><strong>3</strong><span>2027</span>
              </time>
            ) : (
              <span className="mt-2 font-mono text-sm tracking-wider text-red-200 uppercase">{item.state}</span>
            )}
          </li>)}
      </ol>
    </SectionShell>

    <SectionShell id="scoring" eyebrow="Scoring" title="One portfolio, two rankings" intro="Switch between return and Sharpe ratio to see who wins.">
      <ScoringDemo />
      <p className="mt-5 max-w-3xl text-sm leading-6 text-white/60">
        This example uses 21 simulated days and a daily Sharpe ratio with a zero risk-free rate.
        The club has yet to confirm scoring formulas and minimum trading activity.
      </p>
    </SectionShell>

    <SectionShell eyebrow="University outreach" title="Who it’s for" intro="Our goals across European universities are 600 registrations, 400 activated trading accounts and 200 attendees in Munich.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 lg:grid-cols-3">
        {participants.map((track) => <article key={track.code} className="grid grid-cols-[2.5rem_1fr] items-start gap-4 lg:block bg-[#08070b] p-5 transition-colors hover:bg-[#100c13] lg:p-9">
          <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" className={`size-10 lg:size-12 ${audienceIcons[track.title].color}`}>
            {audienceIcons[track.title].icon}
          </svg>
          <div className="lg:mt-6"><h3 className="text-2xl font-medium tracking-[-.045em] lg:text-3xl">{track.title}</h3><p className="mt-2 leading-6 text-white/65 lg:mt-3 lg:max-w-sm lg:leading-7">{track.description}</p></div>
        </article>)}
      </div>
    </SectionShell>
  </>;
}
