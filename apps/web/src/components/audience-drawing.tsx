import type { participants } from "@/lib/content";

// Miniature technical drawings on a common 6-unit grid.
const illustrations = {
  "Student traders": (
    <>
      {[48, 34, 39, 23, 12, 21, 8].map((y, i) => (
        <g key={i} transform={`translate(${12 + i * 18} ${y + 3})`}
          className={[2, 5].includes(i) ? "text-(--momentum)" : "text-(--steady)"}>
          <path d="M0 -9V0 M0 20V29" />
          <rect x="-5" width="10" height="20" fill="currentColor" fillOpacity=".25" />
        </g>
      ))}
    </>
  ),
  "Quant societies": (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M-50 67C-12 67 -21 9 0 9S12 67 50 67"
          className={i < 5 ? "text-(--momentum)" : "text-(--steady)"}
          strokeOpacity={i === 9 ? 1 : .65} transform={`translate(${51 + i * 4} ${9 - i})`} />
      ))}
      <path d="M87 10V76" strokeDasharray="2 3" />
    </>
  ),
  "University communities": (
    <>
      <path d="M18 29 66 8 114 29V34H18Z M27 29H105L66 13Z M14 70H118M10 75H122" className="text-(--steady)" />
      {[24, 42, 60, 78, 96].map(x => (
        <path key={x} transform={`translate(${x} 39)`} d="M0 0H12 M2 3V24M6 3V24M10 3V24M0 27H12" className="text-(--momentum)" />
      ))}
    </>
  ),
};

export function AudienceDrawing({ audience }: { audience: (typeof participants)[number]["title"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 132 84" fill="none" stroke="currentColor" strokeWidth="1.25"
      className="w-24 sm:w-32 lg:w-36">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M0 ${i * 12}H132`} strokeWidth="2" strokeDasharray="1 11" strokeOpacity=".3" />
      ))}
      {illustrations[audience]}
    </svg>
  );
}
