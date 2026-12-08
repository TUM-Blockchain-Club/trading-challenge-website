import { SectionShell } from "@/components/section-shell";
import { scoring, timeline, participants } from "@/lib/content";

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
    <SectionShell id="format" eyebrow="The challenge" title="A market test with a second scoreboard.">
      <div className="grid lg:grid-cols-[.75fr_1.25fr]">
        <div className="border-b border-white/12 py-8 lg:border-b-0 lg:border-r lg:pr-10">
          <p className="font-mono text-sm uppercase tracking-[.12em] text-white/65">Why it exists</p>
          <p className="mt-8 max-w-md text-2xl leading-tight tracking-[-.035em] text-white/88 sm:text-3xl">Markets reward outcomes. Good traders also understand the path that produced them.</p>
        </div>
        <div className="grid sm:grid-cols-2">
          <article className="border-b border-white/12 p-7 sm:border-b-0 sm:border-r lg:p-10"><span className="font-mono text-sm text-red-400">01 / EXECUTE</span><h3 className="mt-4 text-2xl sm:mt-16 font-medium tracking-[-.04em]">Trade the thesis</h3><p className="mt-4 leading-7 text-white/52">Every participant begins with simulated capital and competes in the same market environment.</p></article>
          <article className="p-7 lg:p-10"><span className="font-mono text-sm text-violet-300">02 / EXPLAIN</span><h3 className="mt-4 text-2xl sm:mt-16 font-medium tracking-[-.04em]">Defend the process</h3><p className="mt-4 leading-7 text-white/52">Shortlisted traders move beyond the leaderboard to explain decisions, risk, and lessons live.</p></article>
        </div>
      </div>
    </SectionShell>

    <SectionShell eyebrow="University outreach" title="From the classroom to the trading floor." intro="We’re reaching out to university finance clubs and trading societies across Europe. Our goals are 600 registrations, 400 activated trading accounts and 200 attendees at the Munich finale.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 lg:grid-cols-3">
        {participants.map((track) => <article key={track.code} className="group grid grid-cols-[2.5rem_1fr] items-start gap-4 lg:block lg:min-h-[25rem] bg-[#08070b] p-5 transition-colors hover:bg-[#100c13] lg:p-9">
          <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" className={`size-10 lg:size-12 ${audienceIcons[track.title].color}`}>
            {audienceIcons[track.title].icon}
          </svg>
          <div className="lg:mt-28"><div className="mb-6 hidden h-px lg:block w-10 bg-gradient-to-r from-red-500 to-violet-500 transition-all group-hover:w-20" /><h3 className="text-2xl font-medium tracking-[-.045em] lg:text-3xl">{track.title}</h3><p className="mt-2 leading-6 text-white/65 lg:mt-5 lg:max-w-sm lg:leading-7">{track.description}</p></div>
        </article>)}
      </div>
    </SectionShell>

    <SectionShell id="scoring" eyebrow="Scoring" title="Return is a result. Risk is part of the story." intro="One leaderboard ranks portfolios by percentage return. The other ranks them by Sharpe ratio, a measure of return relative to risk.">
      <div className="grid lg:grid-cols-2">
        {scoring.map((item, index) => <article key={item.metric} className="border-b border-white/12 py-8 last:border-b-0 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
          <div className="flex items-center justify-between"><span className="font-mono text-sm uppercase tracking-[.12em] text-white/65">Metric 0{index + 1}</span><span className="font-mono text-sm text-red-400">{item.metric}</span></div>
          <h3 className="mt-4 text-2xl lg:mt-20 font-medium tracking-[-.04em]">{item.title}</h3><p className="mt-4 max-w-sm leading-7 text-white/52">{item.description}</p>
        </article>)}
      </div>
      <p className="mt-5 font-mono text-sm uppercase tracking-[.13em] text-white/60">Exact formulas, weighting, and minimum-activity rules are TBA.</p>
    </SectionShell>

    <SectionShell eyebrow="How it works" title="From first position to final defense.">
      <ol>
        {timeline.map((item, index) => <li key={item.phase} className="grid grid-cols-[2rem_1fr] items-baseline gap-x-3 gap-y-2 border-b border-white/10 py-6 last:border-b-0 md:grid-cols-[3rem_9rem_1fr_auto] md:items-center">
          <span className="font-mono text-sm text-white/60">0{index + 1}</span><h3 className="text-xl font-medium tracking-[-.03em]">{item.phase}</h3><p className="col-start-2 text-sm leading-6 text-white/65 md:col-start-auto">{item.detail}</p>{"date" in item ? (
            <time dateTime={item.date} aria-label={item.state} className="finale-date col-start-2 md:col-start-auto">
              <span>April</span><strong>3</strong><span>2027</span>
            </time>
          ) : (
            <span className="col-start-2 w-fit rounded-full border border-white/12 md:col-start-auto px-3 py-1.5 font-mono text-sm uppercase tracking-[.12em] text-white/40">{item.state}</span>
          )}
        </li>)}
      </ol>
    </SectionShell>
  </>;
}
