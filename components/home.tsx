import Link from "next/link";
import { certificates, competitions, education, experience, otherProjects, projects, skills, ui, type Lens } from "@/lib/content";
import { projectPath, site, type Lang } from "@/lib/site";
import { Contact, Header } from "./chrome";
import { ProjectFigure } from "./figures";
import { TrackedLink } from "./tracked-link";

export function Home({ lens, lang, other }: { lens: Lens; lang: Lang; other: string }) {
  return (
    <>
      <Header lang={lang} other={other} />
      <main>
        <section className="wrap pt-8 pb-14 md:pt-16 md:pb-20">
          <h1 className="text-[2.75rem] md:text-7xl">{site.name}</h1>
          <p className="mt-3 font-serif text-2xl text-slate md:text-3xl">{lens.title[lang]}</p>
          <p className="mt-6 max-w-2xl md:text-lg">{lens.intro[lang]}</p>
          <div className="mt-7 flex gap-3">
            <a href="#projects" className="btn btn-solid">{ui.seeProjects[lang]}</a>
            <TrackedLink event="CV" href={lens.cv[lang]} className="btn btn-line">{ui.cv[lang]}</TrackedLink>
          </div>
        </section>

        <section id="projects" className="wrap">
          <h2 className="text-3xl md:text-5xl">{ui.projects[lang]}</h2>
          <div className="mt-6 md:mt-8">
            {lens.work.map((slug) => {
              const p = projects[slug];
              return (
                <article key={slug} className="grid gap-x-12 gap-y-5 border-t border-line py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-12">
                  <div>
                    <ProjectFigure slug={slug} />
                    {p.result && (
                      <p className="num mt-4 flex items-baseline gap-3">
                        <span className="shrink-0 font-serif text-4xl">{p.result.value[lang]}</span>
                        <span className="text-slate">{p.result.label[lang]}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <h3 className="text-[1.65rem] md:text-[2.1rem]">{p.title[lang]}</h3>
                    <p className="num mt-2 text-slate">{p.context[lang]}</p>
                    <p className="mt-4"><span className="font-semibold">{ui.goal[lang]}{lang === "fr" ? " : " : ": "}</span>{p.goal[lang]}</p>
                    <ul className="points num mt-3">{p.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
                    <p className="mt-4 text-slate"><span className="font-semibold text-ink">{ui.tools[lang]}{lang === "fr" ? " : " : ": "}</span>{p.tools[lang]}</p>
                    {p.detail && <Link href={projectPath(lang, slug)} className="link mt-3 inline-block py-1 font-semibold">{(slug === "goldratt" ? ui.play : ui.detail)[lang]}</Link>}
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="border-t border-line pt-9 text-2xl md:text-3xl">{ui.others[lang]}</h3>
          <ul className="mt-6 grid gap-x-14 gap-y-7 md:grid-cols-2">
            {otherProjects.map((o) => (
              <li key={o.title.en}>
                <h4 className="font-semibold">{o.title[lang]}</h4>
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
