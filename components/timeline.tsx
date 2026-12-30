import { timeline, ui } from "@/lib/content";
import type { Lang } from "@/lib/site";

/** Months since September 2023, the left edge of the band, which ends with September 2027. */
const SPAN = 49, at = (m: number) => `${(m / SPAN) * 100}%`;
const years = [{ y: 2023, m: 0 }, { y: 2024, m: 4 }, { y: 2025, m: 16 }, { y: 2026, m: 28 }, { y: 2027, m: 40 }];

const initials = { fr: "JFMAMJJASOND", en: "JFMAMJJASOND" };
const monthNames = (lang: Lang, i: number) => new Date(Date.UTC(2023, 8 + i, 1)).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const months = Array.from({ length: SPAN }, (_, i) => ({ i, m: (8 + i) % 12 }));

export function Timeline({ lang }: { lang: Lang }) {
  const schools = timeline.filter((t) => t.kind === "school" || t.kind === "gap"), jobs = timeline.filter((t) => t.kind === "job"), next = timeline.find((t) => t.kind === "next")!;
  return (
    <section aria-label={ui.path[lang]} className="bg-band py-9 md:py-11">
      <div className="wrap">
        {/* Wide screens: one band, to scale. */}
        <div className="num hidden lg:block">
          <div className="relative h-7 font-bold">{years.map(({ y, m }) => <span key={y} className="absolute" style={{ left: at(m) }}>{y}</span>)}</div>
          <div className="flex text-center text-[0.85rem] text-slate">
            {months.map(({ i, m }) => <abbr key={i} title={monthNames(lang, i)} className={`flex-1 border-l py-0.5 no-underline ${m === 0 ? "border-slate font-bold text-ink" : "border-line"}`}>{initials[lang][m]}</abbr>)}
          </div>
          <div className="relative h-60">
            {months.map(({ i, m }) => <span key={i} className={`absolute top-0 h-[8.25rem] w-px ${m === 0 ? "bg-slate" : "bg-line/60"}`} style={{ left: at(i) }} />)}
            {schools.map((s) => <p key={s.place} className={`absolute top-2 flex h-11 items-center gap-x-2 rounded-md px-3 ${s.kind === "gap" ? "border-2 border-accent bg-white" : "bg-school"}`} style={{ left: at(s.from), width: `calc(${at(s.to - s.from)} - 3px)` }}><strong className="whitespace-nowrap">{(lang === "en" && s.placeEn) || s.place}</strong><span className="text-[0.95rem] whitespace-nowrap">{s.text[lang] || s.when[lang]}</span></p>)}
            {jobs.map((j) => (
              <div key={j.place}>
                <a href={`#${j.id}`} aria-label={j.place} className="absolute top-[4.25rem] flex h-16 items-center justify-center rounded-md bg-accent text-[0.95rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-ink" style={{ left: at(j.from), width: `calc(${at(j.to - j.from)} - 3px)` }}>{j.length?.[lang]}</a>
                <p className="absolute top-[9rem] leading-snug" style={{ left: at(j.label ?? j.from), width: j.width }}><a href={`#${j.id}`} className="font-bold hover:underline">{j.place}</a><br /><span className="text-[0.95rem] text-slate">{j.when[lang]}</span><br /><span className="text-[0.95rem]">{j.text[lang]}</span></p>
              </div>
            ))}
            <a href="#contact" className="absolute top-[4.25rem] flex h-16 items-center justify-center rounded-md bg-spot text-xl font-extrabold text-white" style={{ left: at(next.from), width: at(SPAN - next.from) }}>{lang === "en" ? "You?" : next.place}</a>
            <p className="absolute top-[9rem] right-0 w-40 text-right leading-snug text-spot"><strong>{next.when[lang]}</strong><br /><span className="text-[0.95rem]">{next.text[lang]}</span></p>
          </div>
        </div>
        {/* Small screens: the same steps, most recent first. */}
        <ol className="num grid gap-3 lg:hidden">
          {[...timeline].sort((a, b) => b.from - a.from).map((t) => (
            <li key={t.place} className={`grid grid-cols-[1fr_auto] items-baseline gap-x-3 rounded-md px-3.5 py-3 ${t.kind === "next" ? "bg-spot text-white" : t.kind === "job" ? "bg-accent text-white" : t.kind === "gap" ? "border-2 border-accent bg-white" : "bg-school"}`}>
              <span className="font-bold">{t.kind === "next" ? t.text[lang] : (lang === "en" && t.placeEn) || t.place}</span><span className="text-[0.95rem]">{t.when[lang]}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
