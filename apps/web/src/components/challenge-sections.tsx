import { participants } from "@/lib/content";
import { ChallengeFormat } from "./challenge-format";
import { ScoringDemo } from "./scoring-demo";
import { SectionShell } from "./section-shell";
import { TradingCountdown } from "./trading-countdown";
import { AudienceDrawing } from "./audience-drawing";
import { AudienceCard } from "./audience-card";
import styles from "./audience.module.css";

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
        <div id="audience" className={`market-frame ${styles.grid}`}>
          {participants.map((track) => (
            <AudienceCard key={track.code} track={track}>
              <AudienceDrawing audience={track.title} />
            </AudienceCard>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
