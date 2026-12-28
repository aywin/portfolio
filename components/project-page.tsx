import Link from "next/link";
import { general, projects, ui, type Slug } from "@/lib/content";
import { projectPath, type Lang } from "@/lib/site";
import { Contact, Header } from "./chrome";
import { DecisionTests } from "./decision-tests";
import { Facts } from "./facts";
import { Visual } from "./visuals";

/** Only projects with sections have a page. */
export const pages = [...new Set([...general.work, ...(Object.keys(projects) as Slug[])])].filter((s) => projects[s].detail);

export function ProjectPage({ slug, lang }: { slug: Slug; lang: Lang }) {
  const p = projects[slug];
  const following = projects[pages[(pages.indexOf(slug) + 1) % pages.length]];
  return (
    <>
      <Header lang={lang} other={projectPath(lang === "fr" ? "en" : "fr", slug)} />
      <main className="wrap pt-9 md:pt-12">
        <div className="grid gap-x-14 gap-y-5 md:grid-cols-[7fr_5fr] md:items-end">
          <div>
            <p className="num text-slate">{p.context[lang]}</p>
            <h1 className="mt-2 text-[1.9rem] md:text-[2.6rem]">{p.title[lang]}</h1>
          </div>
          <p className="md:text-lg">{p.text[lang]}</p>
        </div>
        <div className={`panel panel-${slug} mt-7 p-4 sm:p-6 md:mt-9 md:p-8`}><Visual slug={slug} lang={lang} /></div>
        {p.facts && <div className="mt-8"><Facts facts={p.facts} lang={lang} /></div>}
        <div className="mt-9 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
          {p.detail?.map((d) => (
            <section key={d.title.en}>
              <h2 className="text-xl">{d.title[lang]}</h2>
              <ul className="points num mt-3">{d.items[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ))}
        </div>
        {slug === "processmate" && <div className="mt-10"><DecisionTests lang={lang} /></div>}
        <p className="mt-8"><span className="font-semibold">{ui.tools[lang]}{lang === "fr" ? "\u00a0: " : ": "}</span><span className="text-slate">{p.tools[lang]}</span></p>
        <nav aria-label={ui.next[lang]} className="mt-12 border-t border-line pt-6">
          <p className="text-slate">{ui.next[lang]}</p>
          <Link href={projectPath(lang, following.slug)} className="link mt-1 inline-block text-xl">{following.title[lang]}</Link>
        </nav>
      </main>
      <Contact lang={lang} cv={general.cv[lang]} />
    </>
  );
}
