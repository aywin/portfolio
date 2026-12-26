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
        <div className="wrap pt-8 md:pt-14">
        <h1 className="max-w-[28ch] text-[2.1rem] md:text-[3.25rem]">{p.title[lang]}</h1>
        <p className="num mt-3 text-slate">{p.context[lang]}</p>
        <p className="mt-5 max-w-2xl md:text-lg">{p.goal[lang]}</p>
        <div className={`panel panel-${slug} mt-8 p-5 md:mt-10 md:p-9`}><Visual slug={slug} lang={lang} /></div>
        {p.result && <p className="num mt-7 flex items-baseline gap-3"><span className="shrink-0 font-serif text-4xl md:text-5xl">{p.result.value[lang]}</span><span>{p.result.label[lang]}</span></p>}
        <div className="grid gap-x-12 mt-9 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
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
