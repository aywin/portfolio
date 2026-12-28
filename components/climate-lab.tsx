"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BAND, CAPACITY, FRAMES, habitat, LENGTH, simulate, SPEED, WIDTH, YEARS, type Growth, type Passage } from "@/lib/climate";
import { r } from "@/lib/random";
import type { Lang } from "@/lib/site";

const text = {
  fr: { passage: "Passage vers le nord", passages: { open: "Sans obstacle", narrow: "Étroit, 2 km", flared: "Étroit puis évasé" }, law: "Croissance", laws: { logistic: "Logistique", allee: "Avec seuil (effet Allee)" }, play: "Lancer 30 ans", stop: "Arrêter", year: "Année", south: "Sud", north: "Nord", map: "Densité de population sur le territoire", zone: "Climat favorable", total: "Population totale", people: "individus",
    end: { dead: "La population s’éteint : trop dispersée après le passage, elle passe sous le seuil.", dip: "La population chute au passage, puis se rétablit.", live: "La population suit son climat." }, note: "Équation et paramètres du projet FreeFEM, recalculés ici en volumes finis sur une grille de 1 km." },
  en: { passage: "Passage to the north", passages: { open: "No obstacle", narrow: "Narrow, 2 km", flared: "Narrow, then widening" }, law: "Growth", laws: { logistic: "Logistic", allee: "With a threshold (Allee effect)" }, play: "Run 30 years", stop: "Stop", year: "Year", south: "South", north: "North", map: "Population density across the territory", zone: "Favourable climate", total: "Total population", people: "individuals",
    end: { dead: "The population dies out: too scattered after the passage, it falls below the threshold.", dip: "The population drops at the passage, then recovers.", live: "The population follows its climate." }, note: "Equation and parameters of the FreeFEM project, recomputed here with finite volumes on a 1 km grid." },
};
const W = 1000, H = 150, TOP = 6600;

export function ClimateLab({ lang }: { lang: Lang }) {
  const t = text[lang], id = useId();
  const [passage, setPassage] = useState<Passage>("narrow");
  const [growth, setGrowth] = useState<Growth>("allee");
  const [frame, setFrame] = useState(22);
  const [playing, setPlaying] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { maps, population } = useMemo(() => simulate(passage, growth), [passage, growth]);
  const land = useMemo(() => habitat(passage), [passage]);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(LENGTH, WIDTH), u = maps[frame];
    for (let y = 0; y < LENGTH; y++) for (let x = 0; x < WIDTH; x++) {
      const i = y * WIDTH + x, p = (x * LENGTH + y) * 4, d = Math.min(1, u[i] / CAPACITY);
      // White to teal with density; the walls keep the grey of the panel.
      const c = land[i] ? [255 - 224 * d, 255 - 144 * d, 255 - 135 * d] : [198, 208, 210];
      img.data.set([c[0], c[1], c[2], 255], p);
    }
    ctx.putImageData(img, 0, 0);
  }, [maps, land, frame]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setFrame((f) => { if (f >= FRAMES) { setPlaying(false); return f; } return f + 1; }), 110);
    return () => clearInterval(timer);
  }, [playing]);

  const choose = (fn: () => void) => { fn(); setFrame(0); setPlaying(true); };
  const year = frame / 2, last = population[FRAMES], low = Math.min(...population);
  const x = (f: number) => r((f / FRAMES) * W), y = (v: number) => r(H - (v / TOP) * H);
  const said = last < 100 ? t.end.dead : low < 0.8 * last ? t.end.dip : t.end.live;
  const radio = <K extends string>(legend: string, names: Record<K, string>, on: K, set: (k: K) => void) => (
    <fieldset>
      <legend className="mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(names) as K[]).map((k) => (
          <label key={k} className={`btn relative px-4! ${on === k ? "btn-solid" : ""} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink`}>
            <input type="radio" name={`${id}-${legend}`} checked={on === k} onChange={() => choose(() => set(k))} className="absolute inset-0 cursor-pointer opacity-0" />
            {names[k]}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <figure>
      <div className="flex flex-wrap gap-x-10 gap-y-5">
        {radio(t.passage, t.passages, passage, setPassage)}
        {radio(t.law, t.laws, growth, setGrowth)}
      </div>

      <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6">
        <p className="font-semibold">{t.map}</p>
        <p className="flex items-center gap-2 text-slate"><span className="h-4 w-6 border-2 border-dashed border-ink" />{t.zone}</p>
      </div>
      <div className="relative mt-2 overflow-hidden rounded-lg">
        <canvas ref={canvas} width={LENGTH} height={WIDTH} className="block h-32 w-full md:h-44" role="img" aria-label={`${t.map}, ${t.year} ${Math.floor(year)}`} />
        <span className="absolute inset-y-0 border-2 border-dashed border-ink" style={{ left: `${(SPEED * year * 100) / LENGTH}%`, width: `${(BAND * 100) / LENGTH}%` }} />
      </div>
      <div className="mt-1 flex justify-between text-slate"><span>{t.south}</span><span>{t.north}</span></div>

      <div className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-[1fr_15rem]">
        <div>
          <p className="font-semibold">{t.total}</p>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="mt-1 h-24 w-full border-b-2 border-ink md:h-28" aria-hidden="true">
            <polyline points={population.map((v, f) => `${x(f)},${y(v)}`).join(" ")} fill="none" stroke="var(--color-line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <polyline points={population.slice(0, frame + 1).map((v, f) => `${x(f)},${y(v)}`).join(" ")} fill="none" stroke="var(--color-error)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <label htmlFor={id} className="sr-only">{t.year}</label>
          <input id={id} type="range" min={0} max={FRAMES} value={frame} onChange={(e) => { setPlaying(false); setFrame(Number(e.target.value)); }} aria-valuetext={`${t.year} ${Math.floor(year)}`} />
        </div>
        <div className="num">
          <p className="text-slate">{t.year} {Math.floor(year)} / {YEARS}</p>
          <p className="text-3xl font-bold">{population[frame].toLocaleString(lang === "fr" ? "fr-FR" : "en-GB")}</p>
          <p className="text-slate">{t.people}</p>
          <button className="btn btn-line mt-3" onClick={() => { if (!playing && frame >= FRAMES) setFrame(0); setPlaying(!playing); }}>{playing ? t.stop : t.play}</button>
        </div>
      </div>
      <p className="mt-4 text-lg font-bold md:text-xl">{said}</p>
      <figcaption className="mt-3 text-slate">{t.note}</figcaption>
    </figure>
  );
}
