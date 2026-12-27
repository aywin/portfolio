"use client";

import { useState } from "react";
import data from "@/lib/deliveries.json";
import { r } from "@/lib/random";
import type { Lang } from "@/lib/site";

const text = {
  fr: { pick: "Choisir un modèle", names: { smoothing: "Lissage exponentiel", linear: "Régression linéaire", forest: "Random Forest", xgboost: "XGBoost" }, history: "Historique, 2021 à 2024", test: "Année de test, 2025", real: "Livraisons", model: "Modèle", error: "d’erreur sur ces données fictives", note: "Données fictives, modèles réels entraînés en Python (scikit-learn, XGBoost). Les données d’Aiguebelle ne sont pas publiées." },
  en: { pick: "Choose a model", names: { smoothing: "Exponential smoothing", linear: "Linear regression", forest: "Random Forest", xgboost: "XGBoost" }, history: "History, 2021 to 2024", test: "Test year, 2025", real: "Deliveries", model: "Model", error: "error on this made-up data", note: "Made-up data, real models trained in Python (scikit-learn, XGBoost). Aiguebelle’s data is not published." },
};
type Model = keyof typeof data.models;
const names = Object.keys(data.models) as Model[];
const test = data.actual.slice(data.cut);
const history = data.actual.slice(0, data.cut);

export function DeliveryLab({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [model, setModel] = useState<Model>("smoothing");
  const m = data.models[model];
  const W = 1000, H = 300, top = 195;
  const x = (i: number) => r(((i + 0.5) / test.length) * W);
  const y = (v: number) => r(H - (v / top) * H);
  const hx = (i: number) => r((i / (history.length - 1)) * W);
  const hy = (v: number) => r(90 - (v / top) * 90);
  const mape = lang === "fr" ? `${m.mape.toFixed(1).replace(".", ",")}\u00a0%` : `${m.mape.toFixed(1)}%`;

  return (
    <figure>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <fieldset>
          <legend className="mb-2">{t.pick}</legend>
          <div className="grid grid-cols-2 gap-2 md:flex">
            {names.map((n) => (
              <label key={n} className={`btn relative px-4! ${model === n ? "btn-solid" : ""} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink`}>
                <input type="radio" name="model" checked={model === n} onChange={() => setModel(n)} className="absolute inset-0 cursor-pointer opacity-0" />
                {t.names[n]}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="num" aria-live="polite"><span className="font-bold tracking-tight text-4xl text-error md:text-5xl">{mape}</span><br />{t.error}</p>
      </div>

      <p className="mt-7 mb-2 text-slate">{t.test}</p>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-56 w-full md:h-80" role="img" aria-label={`${t.names[model]}, ${mape} ${t.error}`}>
        {/* Bars broken like the squares of a chocolate bar. */}
        {test.map((v, i) => Array.from({ length: Math.ceil(v / 20) }, (_, k) => {
          const hi = Math.min(v, (k + 1) * 20 - 1.6);
          return hi > k * 20 ? <rect key={`${i}-${k}`} x={x(i) - 8.2} width="16.4" y={y(hi)} height={r(((hi - k * 20) / top) * H)} fill="var(--bar)" /> : null;
        }))}
        <polyline points={m.test.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="var(--color-error)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-3 flex gap-6">
        <span className="flex items-center gap-2"><span className="size-3.5 bg-(--bar)" />{t.real}</span>
        <span className="flex items-center gap-2"><span className="h-1 w-6 bg-error" />{t.model}</span>
      </div>

      <p className="mt-7 mb-2 text-slate">{t.history}</p>
      <svg viewBox={`0 0 ${W} 90`} preserveAspectRatio="none" className="h-16 w-full md:h-20" aria-hidden="true">
        <polygon points={`0,90 ${history.map((v, i) => `${hx(i)},${hy(v)}`).join(" ")} ${W},90`} fill="var(--bar)" />
      </svg>
      <figcaption className="mt-4 text-slate">{t.note}</figcaption>
    </figure>
  );
}
