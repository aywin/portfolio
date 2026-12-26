import Link from "next/link";
import { certificates, competitions, education, experience, otherProjects, projects, skills, ui, type Lens } from "@/lib/content";
import { projectPath, site, type Lang } from "@/lib/site";
import { Contact, Header } from "./chrome";
import { TrackedLink } from "./tracked-link";
import { Visual } from "./visuals";

export function Home({ lens, lang, other }: { lens: Lens; lang: Lang; other: string }) {
  return (
    <>
      <Header lang={lang} other={other} />
      <main>
        <section className="wrap pt-8 pb-10 md:pt-16 md:pb-14">
          <h1 className="text-[2.9rem] md:text-8xl">{site.name}</h1>
          <div className="mt-5 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-serif text-2xl md:text-3xl">{lens.title[lang]}</p>
              <p className="mt-3 max-w-xl text-slate md:text-lg">{lens.intro[lang]}</p>
            </div>
            <TrackedLink event="CV" href={lens.cv[lang]} className="btn btn-solid self-start md:self-auto">{ui.cv[lang]}</TrackedLink>
          </div>
        </section>

        <nav id="projects" aria-label={ui.projects[lang]} className="wrap">
          <ul className="border-b border-line">
            {lens.work.map((slug) => {
              const p = projects[slug];
              return (
                <li key={slug} className="border-t border-line">
                  <a href={`#${slug}`} className="group grid gap-x-8 py-3.5 md:grid-cols-[4fr_3fr_4fr] md:items-baseline md:py-4">
                    <span className="font-serif text-xl underline-offset-4 group-hover:underline md:text-2xl">{p.short[lang]}</span>
                    <span className="text-slate">{p.client}</span>
                    <span className="num">{p.proof[lang]}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {lens.work.map((slug) => {
          const p = projects[slug];
          return (
            <section key={slug} id={slug} className="wrap pt-16 md:pt-28">
              <h2 className="max-w-[28ch] text-[1.9rem] md:text-[2.75rem]">{p.title[lang]}</h2>
              <p className="num mt-2 text-slate">{p.context[lang]}</p>
              <p className="mt-4 max-w-2xl md:text-lg">{p.goal[lang]}</p>
              <div className={`panel panel-${slug} mt-7 p-5 md:mt-9 md:p-9`}><Visual slug={slug} lang={lang} /></div>
              <div className="num mt-6 grid gap-x-12 gap-y-4 md:grid-cols-2">
                {p.result
                  ? <p className="flex items-baseline gap-3"><span className="shrink-0 font-serif text-4xl">{p.result.value[lang]}</span><span>{p.result.label[lang]}</span></p>
                  : <ul className="points">{p.points[lang].slice(0, p.detail ? 2 : 4).map((x) => <li key={x}>{x}</li>)}</ul>}
                <div>
                  <p className="text-slate">{p.tools[lang]}</p>
                  {p.detail && <Link href={projectPath(lang, slug)} className="link mt-2 inline-block py-1 font-semibold">{ui.detail[lang]}</Link>}
                </div>
              </div>
            </section>
          );
        })}

        <section className="wrap pt-16 md:pt-24">
          <h2 className="text-3xl md:text-5xl">{ui.others[lang]}</h2>
          <ul className="mt-6 grid gap-x-14 gap-y-7 md:grid-cols-2">
            {otherProjects.map((o) => (
              <li key={o.title.en}>
                <p className="font-semibold">{o.title[lang]}</p>
                <p className="num mt-1">{o.text[lang]}</p>
                <p className="mt-1 text-slate">{o.tools[lang]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="wrap pt-16 md:pt-24">
          <h2 className="text-3xl md:text-5xl">{ui.experience[lang]}</h2>
          <div className="mt-6 border-b border-line md:mt-8">
            {experience.map((e) => (
              <article key={e.place} className="grid gap-x-12 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div>
                  <h3 className="text-2xl" translate="no">{e.place}</h3>
                  <p className="mt-1">{e.role[lang]}</p>
                  <p className="num text-slate">{e.dates[lang]}</p>
                </div>
                <ul className="points num">{e.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap grid gap-x-14 gap-y-12 pt-16 md:grid-cols-2 md:pt-24">
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.education[lang]}</h2>
            <ul className="mt-5 grid gap-5">
              {education.map((e) => (
                <li key={e.place}>
                  <p className="flex flex-wrap justify-between gap-x-4"><span className="font-semibold" translate="no">{e.place}</span><span className="num text-slate">{e.dates}</span></p>
                  <p className="mt-1">{e.text[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.skills[lang]}</h2>
            <dl className="mt-5 grid gap-4">
              {skills.map((s) => <div key={s.title.en}><dt className="font-semibold">{s.title[lang]}</dt><dd>{s.text[lang]}</dd></div>)}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.competitions[lang]}</h2>
            <dl className="mt-5 grid gap-4">
              {competitions.map((c) => <div key={c.title.en}><dt className="font-semibold">{c.title[lang]}</dt><dd className="num">{c.text[lang]}</dd></div>)}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.certificates[lang]}</h2>
            <ul className="mt-5 grid gap-1.5">{certificates[lang].map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>
      </main>
      <Contact lang={lang} cv={lens.cv[lang]} />
    </>
  );
}
