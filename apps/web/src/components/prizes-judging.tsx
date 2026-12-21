import { clubLinks } from "@/lib/content";

// Radii along a turned cup. Draw the cross sections and their connecting ribs
// separately so that the open mouth and the narrow stem stay legible.
const profile = [
  [42, 91], [46, 92], [51, 91], [55, 88], [69, 86], [87, 82],
  [103, 76], [119, 68], [133, 57], [145, 44], [155, 27], [160, 19],
  [165, 16], [171, 16], [175, 12], [191, 10], [204, 12], [210, 17],
  [216, 32], [219, 44], [224, 47], [229, 47], [231, 58], [240, 58],
];

function Trophy() {
  return (
    <svg aria-hidden="true" viewBox="-200 0 400 280" className="market-drawing mx-auto h-full max-h-96 w-full" fill="none">
      <defs>
        <linearGradient id="trophy-light" gradientUnits="userSpaceOnUse" x1="-140" x2="140">
          <stop stopColor="var(--action)" />
          <stop offset=".35" stopColor="var(--momentum)" />
          <stop offset=".5" stopColor="#ffe5e9" />
          <stop offset=".7" stopColor="var(--steady)" />
          <stop offset="1" stopColor="#a376fb" />
        </linearGradient>
      </defs>
      <path d="M-200 42H200M-200 240H200M0 0V280M-92 0V280M92 0V280" stroke="#fff4" strokeDasharray="2 5" />
      <g stroke="url(#trophy-light)" strokeWidth=".85">
        {[-1, 1].map(side => (
          <g key={side} transform={`scale(${side} 1)`} stroke={side < 0 ? "var(--momentum)" : "var(--steady)"}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} opacity={1 - i * .08} d={`M88 ${58 + i * 2} C${179 - i * 5} ${24 + i * 3}, ${154 - i * 3} 124, 54 ${136 - i * .8}`} />
            ))}
          </g>
        ))}
        {profile.map(([y, radius]) => (
          <ellipse key={y} cy={y} rx={radius} ry={radius * .19} opacity={y < 56 ? 1 : .65} />
        ))}
        {Array.from({ length: 25 }, (_, i) => {
          const angle = Math.PI * i / 24;
          const points = profile.map(([y, r]) => [
            (Math.cos(angle) * r).toFixed(1), (y + Math.sin(angle) * r * .19).toFixed(1),
          ].join(","));
          return <polyline key={i} points={points.join(" ")} opacity=".72" />;
        })}
      </g>
    </svg>
  );
}

export function PrizesJudging() {
  return (
    <section id="prizes" className="market-section grid items-center gap-8 md:grid-cols-2 md:gap-0">
      <div className="md:pr-(--gutter)">
        <h2 className="market-label">Prize funding · Sponsorship goal</h2>
        <p className="mt-4 text-[clamp(4rem,8vw,7rem)] leading-none font-[550] tracking-[-.045em]">€6,000</p>
        <p className="mt-5 max-w-[43ch] text-pretty leading-relaxed text-white/75 md:text-lg">
          We’re seeking sponsors for prizes across both rankings. Individual awards depend on the funding we secure.
        </p>
        <a href={clubLinks.partnership} className="market-action mt-7">
          Partner with us
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
          </svg>
        </a>
      </div>
      <div className="market-field grid place-items-center border-y border-(--line) md:border-x">
        <Trophy />
      </div>
    </section>
  );
}
