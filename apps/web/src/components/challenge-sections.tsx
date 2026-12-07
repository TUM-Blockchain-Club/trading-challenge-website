import { SectionShell } from "@/components/section-shell";
import { scoring } from "@/lib/content";

const audiences = [
  {
    label: "Student traders",
    color: "text-red-300",
    icon: <>
      <path d="M7 17v4m0 9v4m10-22v5m0 9v5M27 5v5m0 8v6" />
      <path d="M4 21h6v9H4zm10-4h6v9h-6zm10-7h6v8h-6z" fill="currentColor" fillOpacity=".15" />
    </>,
  },
  {
    label: "Quant societies",
    color: "text-violet-300",
    icon: <>
      <path d="M3 29h30M4 26c8 0 7-17 14-17s6 17 14 17" />
      <path d="M18 12v14" strokeDasharray="2 4" opacity=".65" />
    </>,
  },
  {
    label: "University communities",
    color: "text-rose-200",
    icon: <>
      <path d="m3 13 15-8 15 8H3Zm3 17h24M3 33h30M8 17v9m7-9v9m6-9v9m7-9v9" />
    </>,
  },
];

export function ChallengeSections() {
  return <>
    <SectionShell id="format" title="Event schedule">
      <ol className="grid gap-8 sm:grid-cols-2">
        <li>
          <h3 className="mb-3 text-xl">Online trading</h3>
          <p className="font-mono text-lg text-violet-200">March 1–21, 2027</p>
        </li>
        <li>
          <h3 className="mb-3 text-xl">Finale at TUM Audimax, Munich</h3>
          <time dateTime="2027-04-30" className="finale-date">
            <span>April</span><strong>30</strong><span>2027</span>
          </time>
        </li>
      </ol>
    </SectionShell>
    <SectionShell title="From the classroom to the trading floor.">
      <ul className="grid gap-3 md:grid-cols-3">
        {audiences.map(({ label, color, icon }) => (
          <li key={label} className="flex items-center gap-5 rounded-2xl border border-white/12 bg-[#0d0b12] p-5 md:flex-col md:items-start md:gap-8 lg:p-7">
            <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" className={`size-12 shrink-0 ${color}`}>
              {icon}
            </svg>
            <span className="text-xl font-medium tracking-tight lg:text-2xl">{label}</span>
          </li>
        ))}
      </ul>
    </SectionShell>
    <SectionShell id="scoring" title="Two rankings">
      <div className="grid gap-6 sm:grid-cols-2">
        {scoring.map((item) => (
          <article key={item.title} className="border-l border-violet-300/50 pl-5">
            <h3 className="text-2xl font-medium">{item.title}</h3>
            <p className="mt-2 text-white/70">{item.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  </>;
}
