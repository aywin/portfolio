import Link from "next/link";
import { general, projects, ui, type Slug } from "@/lib/content";
import { projectPath, type Lang } from "@/lib/site";
import { BearingLab } from "./bearing-lab";
import { Contact, Header } from "./chrome";
import { DecisionTests } from "./decision-tests";
import { DiceGame } from "./dice-game";
import { SmoothingLab } from "./smoothing-lab";

const figures: Partial<Record<Slug, (p: { lang: Lang }) => React.ReactNode>> = {
  aiguebelle: SmoothingLab,
  processmate: DecisionTests,
  bearings: BearingLab,
  goldratt: DiceGame,
};

/** Only projects with sections have a page. */
export const pages = general.work.filter((s) => projects[s].detail);

export function ProjectPage({ slug, lang }: { slug: Slug; lang: Lang }) {
  const p = projects[slug];
  const following = projects[pages[(pages.indexOf(slug) + 1) % pages.length]];
  const Figure = figures[slug];
  const colon = lang === "fr" ? " : " : ": ";
  return (
    <>
      <Header lang={lang} other={projectPath(lang === "fr" ? "en" : "fr", slug)} />
      <main className="wrap pt-8 md:pt-14">
        <h1 className="max-w-[26ch] text-[2.1rem] md:text-5xl">{p.title[lang]}</h1>
        <p className="num mt-3 text-slate">{p.context[lang]}</p>
        <p className="mt-5 md:text-lg"><span className="font-semibold">{ui.goal[lang]}{colon}</span>{p.goal[lang]}</p>
        {p.result && (
          <p className="num mt-5 flex items-baseline gap-3">
            <span className="shrink-0 font-serif text-4xl md:text-5xl">{p.result.value[lang]}</span>
            <span className="text-slate">{p.result.label[lang]}</span>
          </p>
        )}
        <div className="mt-9 grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
          {p.detail?.map((d) => (
            <section key={d.title.en}>
              <h2 className="text-2xl">{d.title[lang]}</h2>
              <ul className="points num mt-3">{d.items[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ))}
        </div>
        {Figure && <div className="mt-10"><Figure lang={lang} /></div>}
        <p className="mt-8"><span className="font-semibold">{ui.tools[lang]}{colon}</span>{p.tools[lang]}</p>
        <nav aria-label={ui.next[lang]} className="mt-14 border-t border-line pt-6">
          <p className="text-slate">{ui.next[lang]}</p>
          <Link href={projectPath(lang, following.slug)} className="mt-1 inline-block font-serif text-2xl hover:underline">{following.title[lang]}</Link>
        </nav>
      </main>
      <Contact lang={lang} cv={general.cv[lang]} />
    </>
  );
}
