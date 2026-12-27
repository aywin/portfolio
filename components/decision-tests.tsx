import type { Lang } from "@/lib/site";

const runs = [
  { fr: "Premier passage", en: "First run", right: 48, total: 53 },
  { fr: "Avec un glossaire commun", en: "With a shared glossary", right: 52, total: 53 },
  { fr: "Avec plus de situations", en: "With more situations", right: 60, total: 60 },
];
const text = {
  fr: { lead: "Tests des décisions de l’assistant.", legend: "Un carré, une situation.", red: "Rouge : mauvaise décision.", of: "sur", note: "Novembre 2026. Tests de non-régression : le système a été corrigé sur ces mêmes situations." },
  en: { lead: "Tests of the assistant’s decisions.", legend: "One square, one situation.", red: "Red: wrong decision.", of: "of", note: "November 2026. Regression tests: the system was corrected on these same situations." },
};

export function DecisionTests({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <figure className="rounded-2xl bg-mist p-5 md:p-8">
      <p className="mb-5"><span className="font-semibold">{t.lead}</span> {t.legend} <span className="font-semibold text-error">{t.red}</span></p>
      <dl className="grid gap-5">
        {runs.map((r) => (
          <div key={r.en} className="grid gap-x-8 gap-y-2 md:grid-cols-[14rem_1fr_7rem] md:items-center">
            <dt className="font-semibold">{r[lang]}</dt>
            <dd className="flex flex-wrap gap-1" aria-hidden="true">
              {Array.from({ length: r.total }, (_, i) => <span key={i} className={`size-3.5 ${i < r.right ? "bg-ink" : "bg-error"}`} />)}
            </dd>
            <dd className="num md:text-right"><span className="font-bold tracking-tight text-2xl">{r.right}</span> {t.of} {r.total}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-5 text-slate">{t.note}</figcaption>
    </figure>
  );
}
