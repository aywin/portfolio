/** Small drawings for the project list. Red marks the error in each of them. */
import { gaussian, r, seeded } from "@/lib/random";
import type { Slug } from "@/lib/content";

const ink = "var(--color-ink)";
const red = "var(--color-error)";

function Deliveries() {
  const rand = seeded(5);
  const pts = Array.from({ length: 24 }, (_, i) => {
    const m = 95 - 38 * Math.sin(i / 3.6) - i * 0.9;
    return { x: 14 + i * 16.2, m: r(m), a: r(m + gaussian(rand) * 15) };
  });
  return (
    <>
      {pts.map((p) => <line key={p.x} x1={p.x} x2={p.x} y1={p.m} y2={p.a} stroke={red} strokeWidth="2.5" />)}
      <polyline points={pts.map((p) => `${p.x},${p.m}`).join(" ")} fill="none" stroke={ink} strokeWidth="2.5" />
      {pts.map((p) => <circle key={p.x} cx={p.x} cy={p.a} r="4" fill="var(--color-mist)" stroke={ink} strokeWidth="1.75" />)}
    </>
  );
}

function Bearing() {
  const rand = seeded(9);
  const cx = 94, cy = 85;
  const wave = Array.from({ length: 220 }, (_, t) => {
    const k = (t + 40) % 62;
    return { x: r(190 + t * 0.95), y: r(85 - gaussian(rand) * 4 - 46 * Math.exp(-k / 6) * Math.sin(k * 1.1 + 0.5)), hot: k < 16 };
  });
  const runs: { x: number; y: number }[][] = [];
  wave.forEach((p, i) => { if (p.hot) { if (!i || !wave[i - 1].hot) runs.push([]); runs[runs.length - 1].push(p); } });
  const line = (a: { x: number; y: number }[]) => a.map((p) => `${p.x},${p.y}`).join(" ");
  return (
    <>
      <circle cx={cx} cy={cy} r="66" fill="none" stroke={ink} strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="32" fill="none" stroke={ink} strokeWidth="2.5" />
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * 2 * Math.PI;
        return <circle key={i} cx={r(cx + 49 * Math.cos(a))} cy={r(cy + 49 * Math.sin(a))} r="12" fill="var(--color-mist)" stroke={ink} strokeWidth="2" />;
      })}
      <path d="M155 60 A66 66 0 0 1 155 110" fill="none" stroke={red} strokeWidth="6" />
      <polyline points={line(wave)} fill="none" stroke={ink} strokeWidth="1.5" />
      {runs.map((a, i) => <polyline key={i} points={line(a)} fill="none" stroke={red} strokeWidth="2" />)}
    </>
  );
}

function ProcessMap() {
  const box = { width: 66, height: 34, rx: 6, fill: "var(--color-mist)", stroke: ink, strokeWidth: 2 };
  return (
    <>
      <g fill="none" stroke={ink} strokeWidth="2">
        <path d="M34 85H60M126 85H152M196 85H222V42H246M174 107V132H246M312 42H350V70M312 132H350V100" />
      </g>
      <circle cx="22" cy="85" r="12" fill="var(--color-mist)" stroke={ink} strokeWidth="2" />
      <rect x="60" y="68" {...box} />
      <path d="M174 63L196 85L174 107L152 85Z" fill="var(--color-mist)" stroke={ink} strokeWidth="2" />
      <rect x="246" y="25" {...box} />
      <rect x="246" y="115" {...box} stroke={red} strokeDasharray="6 5" strokeWidth={2.5} />
      <circle cx="350" cy="85" r="14" fill="var(--color-mist)" stroke={ink} strokeWidth="5" />
      <g stroke={ink} strokeWidth="2"><path d="M72 80H114M72 90H100M258 37H300M258 47H288" /></g>
    </>
  );
}

function Dice() {
  const piles = [2, 1, 6, 2, 4, 1];
  return (
    <>
      <path d="M10 142H390" stroke={ink} strokeWidth="2" />
      {piles.map((n, i) => (
        <g key={i}>
          {Array.from({ length: n }, (_, j) => (
            <rect key={j} x={22 + i * 62} y={122 - j * 19} width="40" height="14" fill={n > 3 ? red : "none"} stroke={n > 3 ? red : ink} strokeWidth="2" />
          ))}
        </g>
      ))}
    </>
  );
}

function OpenBanking() {
  const apps = [28, 85, 142];
  return (
    <>
      <g fill="none" stroke={ink} strokeWidth="2">
        <path d="M120 85H176" />
        {apps.map((y) => <path key={y} d={`M224 85H262V${y}H300`} />)}
      </g>
      <path d="M40 62L80 40L120 62ZM48 70V112M69 70V112M91 70V112M112 70V112M38 122H122" fill="var(--color-mist)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="176" y="66" width="48" height="38" rx="6" fill={ink} />
      <text x="200" y="90" textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)">API</text>
      {apps.map((y) => <g key={y}><rect x="300" y={y - 20} width="62" height="40" rx="6" fill="var(--color-mist)" stroke={ink} strokeWidth="2" /><path d={`M312 ${y - 6}H350M312 ${y + 6}H336`} stroke={ink} strokeWidth="2" /></g>)}
    </>
  );
}

const drawings: Record<Slug, () => React.ReactNode> = {
  aiguebelle: Deliveries,
  bearings: Bearing,
  processmate: ProcessMap,
  "open-banking": OpenBanking,
  goldratt: Dice,
};

export function ProjectFigure({ slug }: { slug: Slug }) {
  const Drawing = drawings[slug];
  return (
    <div className="bg-mist p-4 md:p-7">
      <svg viewBox="0 0 400 170" className="w-full" aria-hidden="true"><Drawing /></svg>
    </div>
  );
}
