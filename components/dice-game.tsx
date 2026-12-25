"use client";

import { useState } from "react";
import { r } from "@/lib/random";

const STATIONS = 6;
const START = 4;
const AVERAGE = 3.5;
const modes = {
  wide: { label: "1 to 6", min: 1, max: 6 },
  narrow: { label: "3 or 4", min: 3, max: 4 },
} as const;
type Mode = keyof typeof modes;

type State = { queues: number[]; rolls: number[]; starved: boolean[]; history: number[] };
const initial: State = { queues: Array(STATIONS - 1).fill(START), rolls: [], starved: [], history: [0] };

/** One round: stations play in order and can only move what is waiting in front of them. */
function play(s: State, mode: Mode): State {
  const { min, max } = modes[mode];
  const queues = [...s.queues];
  const rolls: number[] = [];
  const starved: boolean[] = [];
  let out = 0;
  for (let i = 0; i < STATIONS; i++) {
    const roll = min + Math.floor(Math.random() * (max - min + 1));
    const available = i === 0 ? Infinity : queues[i - 1];
    const moved = Math.min(roll, available);
    if (i > 0) queues[i - 1] -= moved;
    if (i < STATIONS - 1) queues[i] += moved; else out = moved;
    rolls.push(roll);
    starved.push(moved < roll);
  }
  return { queues, rolls, starved, history: [...s.history, s.history[s.history.length - 1] + out] };
}

export function DiceGame() {
  const [mode, setMode] = useState<Mode>("wide");
  const [state, setState] = useState<State>(initial);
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
    <div className="bg-mist">
      <div className="wrap py-8 md:py-10">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <fieldset>
            <legend className="mb-2 font-semibold">Each station can move</legend>
            <div className="flex">
              {(Object.keys(modes) as Mode[]).map((m, i) => (
                <label key={m} className={`btn relative ${i ? "-ml-px" : ""} ${mode === m ? "btn-solid" : ""} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink`}>
                  <input type="radio" name="mode" checked={mode === m} onChange={() => change(m)} className="absolute inset-0 cursor-pointer opacity-0" />
                  {modes[m].label} items
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-solid" onClick={() => run(1)}>Roll one day</button>
            <button className="btn btn-line" onClick={() => run(20)}>Run 20 days</button>
            <button className="btn btn-line" onClick={() => setState(initial)} disabled={!rounds}>Start again</button>
          </div>
        </div>

        <ol className="mt-9 grid grid-cols-3 gap-x-4 gap-y-4 sm:grid-cols-6">
          {Array.from({ length: STATIONS }, (_, i) => {
            const q = i === 0 ? null : state.queues[i - 1];
            const shown = Math.min(q ?? 0, 24);
            return (
              <li key={i} className="flex flex-col justify-end">
                <div className="flex min-h-20 sm:min-h-28 flex-wrap-reverse content-start gap-1" aria-hidden="true">
                  {Array.from({ length: shown }, (_, k) => <span key={k} className={`size-3.5 ${(q ?? 0) > 12 ? "bg-error" : "bg-ink"}`} />)}
                </div>
                <p className="num mt-2 text-base text-slate">{q === null ? "No limit" : `${q} waiting`}</p>
                <div className={`mt-1 border-t-2 pt-2 ${state.starved[i] ? "border-error" : "border-ink"}`}>
                  <p className="font-semibold">Station {i + 1}</p>
                  <p className={`num min-h-[3.2em] text-base ${state.starved[i] ? "text-error" : "text-slate"}`}>
                    {state.rolls[i] ? `Rolled ${state.rolls[i]}${state.starved[i] ? ", short of work" : ""}` : "Ready"}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_16rem]">
          <div>
            <svg viewBox="0 0 1000 240" preserveAspectRatio="none" className="h-52 w-full border-b-2 border-ink md:h-60" role="img"
              aria-label={`After ${rounds} days, ${done} items finished against ${expected} expected`}>
              {rounds > 0 && <polygon points={`0,${py(0)} ${px(rounds)},${py(expected)} ${state.history.map((v, i) => `${px(i)},${py(Math.min(v, i * AVERAGE))}`).reverse().join(" ")}`} fill="var(--color-error)" opacity="0.22" />}
              <line x1="0" y1={py(0)} x2="1000" y2={py(span * AVERAGE)} stroke="var(--color-slate)" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
              <polyline points={actual.join(" ")} fill="none" stroke="var(--color-ink)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="mt-2 text-base text-slate">Finished items over time. The dashed line is what the average of 3.5 a day promises.</p>
          </div>
          <dl className="num grid grid-cols-3 gap-4 md:grid-cols-1" aria-live="polite">
            <div><dt className="text-slate">Finished in {rounds} days</dt><dd className="font-serif text-3xl">{done}</dd></div>
            <div><dt className="text-slate">Against the average</dt><dd className={`font-serif text-3xl ${done < expected ? "text-error" : ""}`}>{rounds ? `${done - expected > 0 ? "+" : ""}${(done - expected).toFixed(1).replace(".0", "").replace("-", "\u2212")}` : "0"}</dd></div>
            <div><dt className="text-slate">Stuck between stations</dt><dd className="font-serif text-3xl">{waiting}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
