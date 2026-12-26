"use client";

import { useId, useMemo, useState } from "react";
import { gaussian, r, seeded } from "@/lib/random";
import type { Lang } from "@/lib/site";

const text = {
  fr: { lead: "Lissage exponentiel, une des méthodes comparées.", legend: "Points : livraisons par semaine. Ligne : modèle.", red: "Rouge : erreur.", error: "de MAPE sur cette série fictive", label: "Réactivité du modèle (alpha)", low: "Faible", high: "Forte", good: "Meilleur réglage pour cette série.", slow: "Trop lent : le modèle réagit en retard aux ruptures.", fast: "Trop réactif : le modèle suit le bruit.", note: "Données fictives, calcul réel à une semaine d’horizon." },
  en: { lead: "Exponential smoothing, one of the methods compared.", legend: "Dots: weekly deliveries. Line: model.", red: "Red: error.", error: "MAPE on this made-up series", label: "Model reactivity (alpha)", low: "Low", high: "High", good: "Best setting for this series.", slow: "Too slow: the model reacts late to breaks.", fast: "Too reactive: the model follows the noise.", note: "Made-up data, real calculation one week ahead." },
};

const WEEKS = 78;

/** Invented weekly volumes: a slow drift, a yearly swing, two shocks, noise. */
const series = (() => {
  const rand = seeded(20);
  let level = 100;
  return Array.from({ length: WEEKS }, (_, t) => {
    level += gaussian(rand) * 5;
    if (t === 27) level += 48;
    if (t === 55) level -= 52;
    return Math.max(35, level + 22 * Math.sin((2 * Math.PI * t) / 52) + gaussian(rand) * 10.5);
  });
})();

function smooth(alpha: number) {
  const out = [series[0]];
  for (let t = 1; t < WEEKS; t++) out.push(alpha * series[t - 1] + (1 - alpha) * out[t - 1]);
  return out;
}

function mape(model: number[]) {
  let sum = 0;
  for (let t = 1; t < WEEKS; t++) sum += Math.abs(series[t] - model[t]) / series[t];
  return (100 * sum) / (WEEKS - 1);
}

const errors = Array.from({ length: 95 }, (_, i) => mape(smooth((i + 3) / 100)));
const best = Math.min(...errors);
const lo = Math.min(...series) - 8;
const hi = Math.max(...series) + 8;

function Plot({ model, from, width, height, className }: { model: number[]; from: number; width: number; height: number; className: string }) {
  const n = WEEKS - from;
  const x = (t: number) => r(10 + ((t - from) * (width - 20)) / (n - 1));
  const y = (v: number) => r(height - ((v - lo) / (hi - lo)) * height);
  const ts = Array.from({ length: n }, (_, i) => i + from);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden="true">
      {ts.map((t) => (
        <line key={t} x1={x(t)} x2={x(t)} y1={y(series[t])} y2={y(model[t])} stroke="var(--color-error)" strokeWidth="2.5" />
      ))}
      <polyline points={ts.map((t) => `${x(t)},${y(model[t])}`).join(" ")} fill="none" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      {ts.map((t) => (
        <circle key={t} cx={x(t)} cy={y(series[t])} r="4" fill="var(--color-mist)" stroke="var(--color-ink)" strokeWidth="1.75" />
      ))}
    </svg>
  );
}

export function SmoothingLab({ lang }: { lang: Lang }) {
  const t = text[lang];
  const pct = (x: number) => (lang === "fr" ? `${x.toFixed(1).replace(".", ",")} %` : `${x.toFixed(1)}%`);
  const id = useId();
  const [value, setValue] = useState(12);
  const model = useMemo(() => smooth(value / 100), [value]);
  const error = errors[value - 3];
  const gap = error - best;
   const reading = gap < 0.2 ? t.good : value < errors.indexOf(best) + 3 ? t.slow : t.fast;

  return (
    <figure className="bg-mist p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <p><span className="font-semibold">{t.lead}</span> {t.legend} <span className="font-semibold text-error">{t.red}</span></p>
        <p className="num font-serif text-2xl md:text-3xl" aria-live="polite">{pct(error)} <span className="font-sans text-base text-slate">{t.error}</span></p>
      </div>
      <Plot model={model} from={0} width={1080} height={240} className="mt-5 hidden w-full sm:block" />
      <Plot model={model} from={WEEKS - 30} width={350} height={170} className="mt-5 w-full sm:hidden" />
      <div className="mt-3 grid items-center gap-x-10 gap-y-2 md:grid-cols-[minmax(0,24rem)_1fr]">
        <div>
          <label htmlFor={id} className="block font-semibold">{t.label}</label>
          <input id={id} type="range" min={3} max={97} value={value} onChange={(e) => setValue(Number(e.target.value))} aria-valuetext={`${(value / 100).toFixed(2)}, ${pct(error)} ${t.error}`} />
          <div className="flex justify-between text-slate"><span>{t.low}</span><span>{t.high}</span></div>
        </div>
        <p className="min-h-[3em] md:min-h-0">{reading}</p>
      </div>
      <figcaption className="mt-4 text-slate">{t.note}</figcaption>
    </figure>
  );
}
