import Link from "next/link";
import { general, projects, ui, type Slug } from "@/lib/content";
import { projectPath, type Lang } from "@/lib/site";
import { Contact, Header } from "./chrome";
import { DecisionTests } from "./decision-tests";
import { Visual } from "./visuals";

/** Only projects with sections have a page. */
export const pages = general.work.filter((s) => projects[s].detail);

export function ProjectPage({ slug, lang }: { slug: Slug; lang: Lang }) {
  const p = projects[slug];
  const following = projects[pages[(pages.indexOf(slug) + 1) % pages.length]];
  return (
    <>
      <Header lang={lang} other={projectPath(lang === "fr" ? "en" : "fr", slug)} />
      <main>
        <div className={`world-${slug}`}>
          <div className="wrap py-10 md:py-16">
            <h1 className="max-w-[24ch] text-[2.3rem] md:text-6xl">{p.title[lang]}</h1>
            <p className="mt-4 max-w-2xl md:text-xl">{p.goal[lang]}</p>
            <div className="mt-9 md:mt-12"><Visual slug={slug} lang={lang} /></div>
          </div>
        </div>
        <div className="wrap">
        <div className="num flex flex-col gap-x-12 gap-y-3 py-9 md:flex-row md:items-baseline md:justify-between">
          {p.result && <p className="flex items-baseline gap-3"><span className="shrink-0 font-serif text-5xl">{p.result.value[lang]}</span><span>{p.result.label[lang]}</span></p>}
          <p className="text-slate">{p.context[lang]}</p>
        </div>
        <div className="grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
          {p.detail?.map((d) => (
            <section key={d.title.en}>
              <h2 className="text-2xl">{d.title[lang]}</h2>
              <ul className="points num mt-3">{d.items[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ))}
        </div>
        {slug === "processmate" && <div className="mt-10"><DecisionTests lang={lang} /></div>}
        <p className="mt-8 text-slate">{p.tools[lang]}</p>
        <nav aria-label={ui.next[lang]} className="mt-14 border-t border-line pt-6">
          <p className="text-slate">{ui.next[lang]}</p>
          <Link href={projectPath(lang, following.slug)} className="mt-1 inline-block font-serif text-2xl hover:underline">{following.title[lang]}</Link>
        </nav>
        </div>
      </main>
      <Contact lang={lang} cv={general.cv[lang]} />
    </>
  );
}
