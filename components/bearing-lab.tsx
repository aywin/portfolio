"use client";

import { useMemo, useState } from "react";
import { gaussian, r, seeded } from "@/lib/random";
import type { Lang } from "@/lib/site";

const text = {
  fr: { pick: "État du roulement", states: { safe: "Sain", ball: "Bille", inner: "Bague intérieure", outer: "Bague extérieure", both: "Combiné" }, signal: "Signal vibratoire", spectrum: "Spectre de l’enveloppe", axis: "Fréquence, en multiples de la vitesse de rotation", kurtosis: "Kurtosis",
    say: { safe: "Aucun choc régulier : le spectre reste plat.", ball: "La bille abîmée frappe les deux bagues : les pics apparaissent autour de 4 fois la rotation.", inner: "Le défaut tourne avec l’arbre : un pic à 4,9 fois la rotation, entouré de pics voisins.", outer: "Le défaut est fixe : des chocs réguliers, un pic net à 3,1 fois la rotation.", both: "Deux défauts se superposent : les deux signatures apparaissent ensemble." },
    note: "Signaux simulés à partir de la géométrie d’un roulement à 8 billes, spectres calculés en direct. Les données de SIANA sont confidentielles." },
  en: { pick: "State of the bearing", states: { safe: "Healthy", ball: "Ball", inner: "Inner race", outer: "Outer race", both: "Combined" }, signal: "Vibration signal", spectrum: "Envelope spectrum", axis: "Frequency, in multiples of the rotation speed", kurtosis: "Kurtosis",
    say: { safe: "No regular shock: the spectrum stays flat.", ball: "The damaged ball hits both races: peaks appear around 4 times the rotation.", inner: "The defect turns with the shaft: a peak at 4.9 times the rotation, with neighbours around it.", outer: "The defect does not move: regular shocks, a clear peak at 3.1 times the rotation.", both: "Two defects overlap: both signatures appear together." },
    note: "Signals simulated from the geometry of an 8-ball bearing, spectra computed live. SIANA’s data is confidential." },
};
type State = keyof typeof text.fr.states;
const states: State[] = ["safe", "ball", "inner", "outer", "both"];

const BALLS = 8, RATIO = 0.234, PER_TURN = 256, TURNS = 16, N = PER_TURN * TURNS;
const CAGE = (1 - RATIO) / 2;                       // cage speed, in shaft turns
const OUTER = BALLS * CAGE;                         // 3.06 shocks per turn
const INNER = (BALLS * (1 + RATIO)) / 2;            // 4.94 shocks per turn
const BALL = (1 - RATIO ** 2) / RATIO;              // 4.04 shocks per turn, both races
const noise = (() => { const rand = seeded(4); return Array.from({ length: N }, () => gaussian(rand)); })();

function shocks(rate: number, load: (turn: number) => number) {
  const out = new Float64Array(N);
  for (let k = 0; k / rate < TURNS; k++) {
    const at = Math.round((k / rate) * PER_TURN), a = 6.5 * load(k / rate);
    for (let j = 0; j < 40 && at + j < N; j++) out[at + j] += a * Math.exp(-j / 7) * Math.sin(j * 1.25 + 0.7);
  }
  return out;
}
const turnLoad = (speed: number) => (t: number) => 0.25 + 0.75 * (0.5 + 0.5 * Math.cos(2 * Math.PI * speed * t));

function simulate(s: State) {
  const x = Float64Array.from(noise, (v) => v * 0.75);
  const add = (y: Float64Array) => y.forEach((v, i) => { x[i] += v; });
  if (s === "outer" || s === "both") add(shocks(OUTER, () => 1));
  if (s === "inner" || s === "both") add(shocks(INNER, turnLoad(1)));
  if (s === "ball") add(shocks(BALL, turnLoad(CAGE)));
  return x;
}

const BINS = 12 * TURNS;
/** Fourier transform of the squared signal, up to 12 times the rotation speed. */
function envelope(x: Float64Array) {
  const e = x.map((v) => v * v), mean = e.reduce((a, b) => a + b, 0) / N;
  return Array.from({ length: BINS }, (_, b) => {
    let re = 0, im = 0;
    const w = (2 * Math.PI * (b + 1)) / N;
    for (let i = 0; i < N; i++) { re += (e[i] - mean) * Math.cos(w * i); im += (e[i] - mean) * Math.sin(w * i); }
    return Math.hypot(re, im) / N;
  });
}

export function BearingLab({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [state, setState] = useState<State>("outer");
  const { x, spec, kurt } = useMemo(() => {
    const x = simulate(state), v = x.reduce((a, b) => a + b * b, 0) / N;
    return { x, spec: envelope(x), kurt: x.reduce((a, b) => a + b ** 4, 0) / N / v ** 2 };
  }, [state]);
  const top = Math.max(1.1, ...spec);
  const shown = N / 4;
  const has = (s: State) => state === s || (state === "both" && (s === "inner" || s === "outer"));
  const red = "var(--color-error)", ink = "var(--color-ink)";

  return (
    <figure>
      <fieldset>
        <legend className="mb-2">{t.pick}</legend>
        <div className="grid grid-cols-2 gap-2 md:flex">
          {states.map((s) => (
            <label key={s} className={`btn relative px-4! ${state === s ? "btn-solid" : ""} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink`}>
              <input type="radio" name="bearing" checked={state === s} onChange={() => setState(s)} className="absolute inset-0 cursor-pointer opacity-0" />
              {t.states[s]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-7 grid items-center gap-x-12 gap-y-7 md:grid-cols-[17rem_1fr] lg:grid-cols-[21rem_1fr]">
        <svg viewBox="0 0 220 220" className="mx-auto w-60 md:w-full" role="img" aria-label={`${t.pick} : ${t.states[state]}`}>
          <circle cx="110" cy="110" r="99" fill="none" stroke={ink} strokeWidth="12" />
          {has("outer") && <path d="M96 11.5 L104 23 L112 9 L120 23 L125 12" fill="none" stroke={red} strokeWidth="7" strokeLinejoin="round" />}
          <g className="turning" style={{ animationDuration: `${14 / CAGE}s` }}>
            {Array.from({ length: BALLS }, (_, i) => {
              const a = (i / BALLS) * 2 * Math.PI, bad = i === 0 && state === "ball";
              return <circle key={i} cx={r(110 + 71 * Math.cos(a))} cy={r(110 + 71 * Math.sin(a))} r="17" fill={bad ? red : "var(--color-paper)"} stroke={bad ? red : ink} strokeWidth="3.5" />;
            })}
          </g>
          <g className="turning" style={{ animationDuration: "14s" }}>
            <circle cx="110" cy="110" r="42" fill="none" stroke={ink} strokeWidth="12" />
            {has("inner") && <path d="M98 62 L104 72 L110 61 L116 72 L122 62" fill="none" stroke={red} strokeWidth="7" strokeLinejoin="round" />}
            <path d="M110 80V92" stroke={ink} strokeWidth="6" />
          </g>
        </svg>
        <div className="grid min-w-0 gap-6">
          <div>
            <p className="flex justify-between"><span className="font-semibold">{t.signal}</span><span className="num">{t.kurtosis}{lang === "fr" ? "\u00a0: " : ": "}{lang === "fr" ? kurt.toFixed(1).replace(".", ",") : kurt.toFixed(1)}</span></p>
            <svg viewBox="0 0 1000 150" preserveAspectRatio="none" className="mt-1 h-28 w-full md:h-32" aria-hidden="true">
              <path d={Array.from({ length: shown }, (_, i) => `${i ? "L" : "M"}${r((i / shown) * 1000)} ${r(75 - Math.max(-8, Math.min(8, x[i])) * 9)}`).join("")} fill="none" stroke={ink} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div>
            <p className="font-semibold">{t.spectrum}</p>
            <svg viewBox={`0 0 ${BINS} 100`} preserveAspectRatio="none" className="mt-1 h-28 w-full border-b-2 border-ink md:h-32" aria-hidden="true">
              {spec.map((v, i) => <rect key={i} x={i + 0.1} width="0.95" y={r(100 - (v / top) * 96)} height={r((v / top) * 96)} fill={v > 0.42 * top && state !== "safe" ? red : ink} />)}
            </svg>
            <div className="num flex justify-between">{[0, 3, 6, 9, 12].map((n) => <span key={n}>{n}</span>)}</div>
            <p className="text-slate">{t.axis}</p>
          </div>
        </div>
      </div>
      <p className="mt-6 min-h-[3.2em] max-w-3xl font-bold tracking-tight text-xl md:min-h-0 md:text-2xl" aria-live="polite">{t.say[state]}</p>
      <figcaption className="mt-4 text-slate">{t.note}</figcaption>
    </figure>
  );
}
