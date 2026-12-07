import { SectionShell } from "@/components/section-shell";
import { scoring } from "@/lib/content";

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
