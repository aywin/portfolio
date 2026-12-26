"use client";

import { useId, useMemo, useState } from "react";
import { gaussian, r, seeded } from "@/lib/random";
import type { Lang } from "@/lib/site";

const text = {
  fr: { lead: "Effet d’un défaut sur le signal.", red: "Rouge : choc au passage du défaut.", aria: "Signal vibratoire simulé", label: "Taille du défaut", low: "Sain", high: "Sévère", rms: "RMS (énergie)", kurt: "Kurtosis (chocs)", vs: "par rapport au sain", note: "Signal simulé. Sur un petit défaut, le kurtosis augmente avant la RMS." },
  en: { lead: "Effect of a defect on the signal.", red: "Red: shock when the defect is hit.", aria: "Simulated vibration signal", label: "Size of the defect", low: "Healthy", high: "Severe", rms: "RMS (energy)", kurt: "Kurtosis (shocks)", vs: "against healthy", note: "Simulated signal. With a small defect, kurtosis rises before RMS." },
};

const N = 1600;
const PERIOD = 390;
const noise = (() => {
  const rand = seeded(11);
  return Array.from({ length: N }, () => gaussian(rand));
})();

/** Broadband noise plus a decaying ring each time a rolling element meets the defect. */
function simulate(level: number) {
  const amp = (level / 100) * 14;
  return noise.map((e, t) => {
    const k = (t + PERIOD - 170) % PERIOD;
    return e + amp * Math.exp(-k / 6) * Math.sin(k * 0.95 + 0.6);
  });
}

function stats(x: number[]) {
  const m = x.reduce((a, b) => a + b, 0) / N;
  const v = x.reduce((a, b) => a + (b - m) ** 2, 0) / N;
  const q = x.reduce((a, b) => a + (b - m) ** 4, 0) / N;
  return { rms: Math.sqrt(v + m * m), kurtosis: q / v ** 2 };
}

const healthy = stats(simulate(0));

export function BearingLab({ lang }: { lang: Lang }) {
  const t = text[lang];
  const num = (x: number, d: number) => (lang === "fr" ? x.toFixed(d).replace(".", ",") : x.toFixed(d));
  const id = useId();
  const [level, setLevel] = useState(40);
  const x = useMemo(() => simulate(level), [level]);
  const s = stats(x);
  const W = 1000, H = 220;
  const step = W / N;
  const y = (v: number) => r(H / 2 - Math.max(-13, Math.min(13, v)) * (H / 27));
  const path = (from: number, to: number) =>
    x.slice(from, to).map((v, i) => `${i ? "L" : "M"}${r((from + i) * step)} ${y(v)}`).join("");
  const hits = level === 0 ? [] : Array.from({ length: Math.ceil(N / PERIOD) }, (_, i) => 170 + i * PERIOD).filter((t) => t < N - 30);
  const pct = (a: number, b: number) => `${a >= b ? "+" : ""}${Math.round((100 * (a - b)) / b)}${lang === "fr" ? " " : ""}%`;

  return (
    <figure className="bg-mist p-5 md:p-8">
      <p className="mb-4"><span className="font-semibold">{t.lead}</span> <span className="font-semibold text-error">{t.red}</span></p>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-44 w-full md:h-56" role="img" aria-label={t.aria}>
        <path d={path(0, N)} fill="none" stroke="var(--color-ink)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
        {hits.map((t) => <path key={t} d={path(t, t + 20)} fill="none" stroke="var(--color-error)" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-[minmax(0,22rem)_1fr]">
        <div>
          <label htmlFor={id} className="block font-semibold">{t.label}</label>
          <input id={id} type="range" min={0} max={100} value={level} onChange={(e) => setLevel(Number(e.target.value))} />
          <div className="flex justify-between text-base text-slate"><span>{t.low}</span><span>{t.high}</span></div>
        </div>
        <dl className="num grid grid-cols-2 gap-6">
          <div><dt className="text-slate">{t.rms}</dt><dd className="font-serif text-3xl">{num(s.rms, 2)}</dd><dd className="text-base text-slate">{pct(s.rms, healthy.rms)} {t.vs}</dd></div>
          <div><dt className="text-slate">{t.kurt}</dt><dd className="font-serif text-3xl">{num(s.kurtosis, 1)}</dd><dd className="text-base text-slate">{pct(s.kurtosis, healthy.kurtosis)} {t.vs}</dd></div>
        </dl>
      </div>
      <figcaption className="mt-4 text-slate">{t.note}</figcaption>
    </figure>
  );
}
