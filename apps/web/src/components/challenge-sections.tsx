import { participants } from "@/lib/content";
import { ChallengeFormat } from "./challenge-format";
import { ScoringDemo } from "./scoring-demo";
import { SectionShell } from "./section-shell";
import { TradingCountdown } from "./trading-countdown";
import { AudienceDrawing } from "./audience-drawing";

export function ChallengeSections() {
  return (
    <>
      <SectionShell id="format" eyebrow="Format" title="How it works" aside={<TradingCountdown />}>
        <ChallengeFormat />
      </SectionShell>

      <SectionShell id="scoring" eyebrow="Scoring · Simulated example" title="Which portfolio wins?">
        <ScoringDemo />
      </SectionShell>

      <SectionShell eyebrow="University outreach" title="Who it’s for">
        <div className="grid divide-y divide-(--line) border-y border-(--line) lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {participants.map((track) => (
            <article key={track.code} className="grid items-start gap-4 py-6 sm:grid-cols-[9rem_1fr] sm:items-center lg:block lg:px-7 lg:py-9 lg:first:pl-0 lg:last:pr-0">
              <AudienceDrawing audience={track.title} />
              <div>
                <h3 className="text-[clamp(1.375rem,2vw,1.75rem)] leading-tight font-medium tracking-[-.035em] lg:mt-6">{track.title}</h3>
                <p className="mt-2 max-w-[48ch] text-pretty leading-relaxed text-white/75">{track.description}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
