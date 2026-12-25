"use client";

import { useId, useMemo, useState } from "react";
import { gaussian, r, seeded } from "@/lib/random";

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

export function SmoothingLab() {
  const id = useId();
  const [value, setValue] = useState(6);
  const model = useMemo(() => smooth(value / 100), [value]);
  const error = errors[value - 3];
  const gap = error - best;
  const reading =
    gap < 0.2
      ? "This is about as good as this method gets here. What remains is noise, or something the model has not been told."
      : value < errors.indexOf(best) + 3
        ? "The model reacts late. When deliveries jump, it needs weeks to catch up."
        : "The model chases last week's noise and mistakes it for a trend.";

  return (
    <figure className="bg-mist">
      <div className="wrap py-8 md:py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="max-w-xl">
            <span className="font-semibold">Try to beat the error.</span> Dots are weekly deliveries, the line is the model,{" "}
            <span className="font-semibold text-error">red is what it got wrong</span>.
          </p>
          <p className="num font-serif text-3xl md:text-4xl" aria-live="polite">
            {error.toFixed(1)}% <span className="font-sans text-base text-slate">average error</span>
          </p>
        </div>
        <Plot model={model} from={0} width={1080} height={250} className="mt-5 hidden w-full sm:block" />
        <Plot model={model} from={WEEKS - 30} width={350} height={190} className="mt-5 w-full sm:hidden" />
        <div className="mt-3 grid items-center gap-x-10 gap-y-2 md:grid-cols-[minmax(0,26rem)_1fr]">
          <div>
            <label htmlFor={id} className="block font-semibold">How fast the model reacts</label>
            <input id={id} type="range" min={3} max={97} value={value} onChange={(e) => setValue(Number(e.target.value))}
              aria-valuetext={`Smoothing ${(value / 100).toFixed(2)}, average error ${error.toFixed(1)} percent`} />
            <div className="flex justify-between text-base text-slate"><span>Slowly</span><span>At once</span></div>
          </div>
          <p className="min-h-[3.2em] max-w-md">{reading}</p>
        </div>
        <figcaption className="mt-5 text-base text-slate">
          Invented data, real calculation: exponential smoothing, one week ahead.
        </figcaption>
      </div>
    </figure>
  );
}
