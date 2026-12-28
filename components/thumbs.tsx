/** Card pictures, drawn from the same data as the demos. */
import data from "@/lib/deliveries.json";
import type { Slug } from "@/lib/content";
import { r } from "@/lib/random";

const ink = "var(--color-ink)", accent = "var(--color-error)", white = "#fff";

function Deliveries() {
  const test = data.actual.slice(data.cut).filter((_, i) => i % 2 === 0);
  const line = data.models.linear.test.filter((_, i) => i % 2 === 0);
  const x = (i: number) => 26 + i * 17.4, y = (v: number) => r(205 - v * 0.95);
  return (
    <>
      {test.map((v, i) => Array.from({ length: Math.ceil(v / 20) }, (_, k) => {
        const hi = Math.min(v, (k + 1) * 20 - 2);
        return hi > k * 20 ? <rect key={`${i}-${k}`} x={x(i) - 7} width="14" y={y(hi)} height={r((hi - k * 20) * 0.95)} fill="var(--bar)" /> : null;
      }))}
      <polyline points={line.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
    </>
  );
}

function Process() {
  const lines: [number, number, boolean][] = [[0, 92, false], [14, 104, true], [14, 74, false], [28, 96, false], [28, 84, false], [14, 34, false], [28, 100, false], [14, 50, false]];
  const box = (x: number, y: number, on = false) => <rect x={x} y={y} width="62" height="34" rx="6" fill={on ? "var(--mark)" : white} stroke={on ? accent : ink} strokeWidth="2" />;
  return (
    <>
      <rect x="20" y="24" width="164" height="172" rx="10" fill={white} />
      {lines.map(([dx, w, on], i) => <rect key={i} x={36 + dx} y={42 + i * 18} width={w} height="8" rx="4" fill={on ? accent : "#c7d3cd"} />)}
      <path d="M196 110H222M214 102L222 110L214 118" fill="none" stroke={ink} strokeWidth="2.5" />
      <g fill="none" stroke={ink} strokeWidth="2"><path d="M302 87V100M302 140V152H270V160M302 152H400V160" /></g>
      <circle cx="302" cy="38" r="9" fill={white} stroke={ink} strokeWidth="2" />
      <path d="M302 47V53" stroke={ink} strokeWidth="2" />
      {box(271, 53, true)}
      <path d="M302 100L322 120L302 140L282 120Z" fill={white} stroke={ink} strokeWidth="2" />
      {box(239, 160)}{box(369, 160)}
    </>
  );
}

function Bearing() {
  const peaks = [3, 4, 2, 5, 3, 62, 4, 3, 5, 2, 4, 54, 3, 4, 2, 3, 5, 44, 3, 2];
  return (
    <>
      <circle cx="116" cy="110" r="78" fill="none" stroke={ink} strokeWidth="10" />
      <circle cx="116" cy="110" r="33" fill="none" stroke={ink} strokeWidth="10" />
      {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * Math.PI + 0.3; return <circle key={i} cx={r(116 + 55.5 * Math.cos(a))} cy={r(110 + 55.5 * Math.sin(a))} r="13" fill={white} stroke={ink} strokeWidth="3" />; })}
      <path d="M183 78A74 74 0 0 1 192 122" fill="none" stroke={accent} strokeWidth="11" />
      {peaks.map((h, i) => <rect key={i} x={238 + i * 11.4} y={165 - h * 1.7} width="7" height={h * 1.7} fill={h > 30 ? accent : "#aeb4bb"} />)}
      <path d="M232 166H470" stroke={ink} strokeWidth="2" />
    </>
  );
}

function OpenBanking() {
  const rows = [38, 92, 146];
  return (
    <>
      <g fill="none" stroke={ink} strokeWidth="2"><path d="M138 110H200" />{rows.map((y) => <path key={y} d={`M268 110H306V${y + 18}H336`} />)}</g>
      <path d="M36 84L87 54L138 84ZM48 94V138M74 94V138M100 94V138M126 94V138M34 150H140" fill={white} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <rect x="200" y="82" width="68" height="56" rx="10" fill={accent} />
      <text x="234" y="117" textAnchor="middle" fontSize="20" fontWeight="700" fill={white}>API</text>
      {rows.map((y, i) => <g key={y}><rect x="336" y={y} width="116" height="36" rx="8" fill={white} /><circle cx="355" cy={y + 18} r="7" fill={accent} opacity={0.4 + i * 0.25} /><path d={`M372 ${y + 18}H${430 - i * 14}`} stroke="#b7c2d6" strokeWidth="7" strokeLinecap="round" /></g>)}
    </>
  );
}

function Dice() {
  const piles = [2, 9, 3, 5, 2];
  return (
    <>
      {piles.map((n, i) => Array.from({ length: n }, (_, k) => <rect key={`${i}-${k}`} x={34 + i * 50} y={176 - k * 15} width="30" height="11" rx="2" fill={n > 8 ? accent : ink} />))}
      <path d="M22 194H276" stroke={ink} strokeWidth="2" />
      <path d="M306 190L464 62" stroke={ink} strokeWidth="2" strokeDasharray="6 6" />
      <path d="M306 190L330 176L352 160L376 150L398 128L420 118L442 104L464 92L464 62Z" fill={accent} opacity="0.18" />
      <path d="M306 190L330 176L352 160L376 150L398 128L420 118L442 104L464 92" fill="none" stroke={accent} strokeWidth="3.5" strokeLinejoin="round" />
    </>
  );
}

/** The territory seen from above, south on the left: a dense group, the passage, a few arrivals. */
function Climate() {
  const top = "M24 40H214V94H240L330 40H464", bottom = "M24 180H214V126H240L330 180H464";
  return (
    <>
      <path d={`${top}V180H330L240 126H214V180H24Z`} fill={white} />
      <rect x="70" y="40" width="144" height="140" fill={accent} opacity="0.85" />
      <rect x="24" y="40" width="46" height="140" fill={accent} opacity="0.25" />
      <path d="M214 94H240L286 67V153L240 126H214Z" fill={accent} opacity="0.45" />
      <path d="M286 67L330 40V180L286 153Z" fill={accent} opacity="0.2" />
      <path d={top} fill="none" stroke={ink} strokeWidth="3" /><path d={bottom} fill="none" stroke={ink} strokeWidth="3" />
      <rect x="112" y="26" width="196" height="168" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="7 6" />
      <path d="M392 110H436M426 100L436 110L426 120" fill="none" stroke={ink} strokeWidth="3" />
    </>
  );
}

const thumbs: Record<Slug, () => React.ReactNode> = { aiguebelle: Deliveries, processmate: Process, bearings: Bearing, "open-banking": OpenBanking, goldratt: Dice, climate: Climate };

export function Thumb({ slug }: { slug: Slug }) {
  const T = thumbs[slug];
  return <div className={`panel panel-${slug} p-3 md:p-5`}><svg viewBox="0 0 488 220" className="w-full" aria-hidden="true"><T /></svg></div>;
}
