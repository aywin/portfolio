"use client";

import { useState } from "react";
import { r, seeded } from "@/lib/random";
import type { Lang } from "@/lib/site";

const text = {
  fr: { mode: "Pièces traitées par poste et par jour", or: "3 ou 4", to: "1 à 6", one: "1 jour", many: "20 jours", reset: "Recommencer", unlimited: "Sans limite", waiting: "en attente", station: "Poste", rolled: "Dé :", short: ", manque de pièces", ready: "Prêt", caption: "Pièces terminées dans le temps. Pointillés : production attendue, 3,5 par jour.", done: "Pièces terminées", days: "jours", gap: "Écart avec l’attendu", stuck: "Stock entre les postes", aria: "Pièces terminées par rapport à l’attendu" },
  en: { mode: "Items processed per station per day", or: "3 or 4", to: "1 to 6", one: "1 day", many: "20 days", reset: "Start again", unlimited: "No limit", waiting: "waiting", station: "Station", rolled: "Die:", short: ", short of items", ready: "Ready", caption: "Finished items over time. Dashed line: expected output, 3.5 a day.", done: "Finished items", days: "days", gap: "Gap with expected", stuck: "Stock between stations", aria: "Finished items against expected output" },
};

const STATIONS = 6;
const START = 4;
const AVERAGE = 3.5;
const modes = {
  wide: { label: "to", min: 1, max: 6 },
  narrow: { label: "or", min: 3, max: 4 },
} as const;
type Mode = keyof typeof modes;

type State = { queues: number[]; rolls: number[]; starved: boolean[]; history: number[] };
const initial: State = { queues: Array(STATIONS - 1).fill(START), rolls: [], starved: [], history: [0] };

/** One round: stations play in order and can only move what is waiting in front of them. */
function play(s: State, mode: Mode, rand = Math.random): State {
  const { min, max } = modes[mode];
  const queues = [...s.queues];
  const rolls: number[] = [];
  const starved: boolean[] = [];
  let out = 0;
  for (let i = 0; i < STATIONS; i++) {
    const roll = min + Math.floor(rand() * (max - min + 1));
    const available = i === 0 ? Infinity : queues[i - 1];
    const moved = Math.min(roll, available);
    if (i > 0) queues[i - 1] -= moved;
    if (i < STATIONS - 1) queues[i] += moved; else out = moved;
    rolls.push(roll);
    starved.push(moved < roll);
  }
  return { queues, rolls, starved, history: [...s.history, s.history[s.history.length - 1] + out] };
}

/** Opens on a typical finished run: its gap is close to the average over 400 runs. */
const opening = (() => {
  const rand = seeded(2);
  let s = initial;
  for (let i = 0; i < 20; i++) s = play(s, "wide", rand);
  return s;
})();

export function DiceGame({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [mode, setMode] = useState<Mode>("wide");
  const [state, setState] = useState<State>(opening);
  const rounds = state.history.length - 1;
  const done = state.history[rounds];
  const expected = rounds * AVERAGE;
  const waiting = state.queues.reduce((a, b) => a + b, 0);

  const run = (n: number) => setState((s) => { for (let i = 0; i < n; i++) s = play(s, mode); return s; });
  const change = (m: Mode) => { setMode(m); setState(initial); };

  const span = Math.max(20, rounds);
  const top = span * AVERAGE * 1.08;
  const px = (i: number) => r((i / span) * 1000);
  const py = (v: number) => r(240 - (v / top) * 240);
  const actual = state.history.map((v, i) => `${px(i)},${py(v)}`);

  return (
    <div>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <fieldset>
            <legend className="mb-2 font-semibold">{t.mode}</legend>
            <div className="flex">
              {(Object.keys(modes) as Mode[]).map((m, i) => (
                <label key={m} className={`btn relative ${i ? "-ml-px" : ""} ${mode === m ? "btn-solid" : ""} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink`}>
                  <input type="radio" name="mode" checked={mode === m} onChange={() => change(m)} className="absolute inset-0 cursor-pointer opacity-0" />
                  {t[modes[m].label]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-solid" onClick={() => run(1)}>{t.one}</button>
            <button className="btn btn-line" onClick={() => run(20)}>{t.many}</button>
            <button className="btn btn-line" onClick={() => setState(initial)} disabled={!rounds}>{t.reset}</button>
          </div>
        </div>

        <ol className="mt-9 grid grid-cols-3 gap-x-4 gap-y-4 sm:grid-cols-6">
          {Array.from({ length: STATIONS }, (_, i) => {
            const q = i === 0 ? null : state.queues[i - 1];
            const shown = Math.min(q ?? 0, 24);
            return (
              <li key={i} className="flex flex-col justify-end">
                <div className="flex min-h-20 sm:min-h-28 flex-wrap-reverse content-start gap-1" aria-hidden="true">
                  {Array.from({ length: shown }, (_, k) => <span key={k} className={`size-3.5 ${(q ?? 0) > 9 ? "bg-error" : "bg-ink"}`} />)}
                </div>
                <p className="num mt-2 text-base text-slate">{q === null ? t.unlimited : `${q} ${t.waiting}`}</p>
                <div className={`mt-1 border-t-2 pt-2 ${state.starved[i] ? "border-error" : "border-ink"}`}>
                  <p className="font-semibold">{t.station} {i + 1}</p>
                  <p className={`num min-h-[3.2em] text-base ${state.starved[i] ? "text-error" : "text-slate"}`}>
                    {state.rolls[i] ? `${t.rolled} ${state.rolls[i]}${state.starved[i] ? t.short : ""}` : t.ready}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_16rem]">
          <div>
            <svg viewBox="0 0 1000 240" preserveAspectRatio="none" className="h-52 w-full border-b-2 border-ink md:h-60" role="img"
              aria-label={`${t.aria} : ${done} / ${expected}`}>
              {rounds > 0 && <polygon points={`0,${py(0)} ${px(rounds)},${py(expected)} ${state.history.map((v, i) => `${px(i)},${py(Math.min(v, i * AVERAGE))}`).reverse().join(" ")}`} fill="var(--color-error)" opacity="0.22" />}
              <line x1="0" y1={py(0)} x2="1000" y2={py(span * AVERAGE)} stroke="var(--color-slate)" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
              <polyline points={actual.join(" ")} fill="none" stroke="var(--color-ink)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="mt-2 text-base text-slate">{t.caption}</p>
          </div>
          <dl className="num grid grid-cols-3 gap-4 md:grid-cols-1" aria-live="polite">
            <div><dt className="text-slate">{t.done} ({rounds} {t.days})</dt><dd className="font-bold tracking-tight text-3xl">{done}</dd></div>
            <div><dt className="text-slate">{t.gap}</dt><dd className={`font-bold tracking-tight text-3xl ${done < expected ? "text-error" : ""}`}>{rounds ? `${done - expected > 0 ? "+" : ""}${(done - expected).toFixed(1).replace(".0", "").replace(".", lang === "fr" ? "," : ".").replace("-", "\u2212")}` : "0"}</dd></div>
            <div><dt className="text-slate">{t.stuck}</dt><dd className="font-bold tracking-tight text-3xl">{waiting}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
