import Link from "next/link";
import { certificates, competitions, education, experience, otherProjects, projects, skills, ui, type Lens, type Slug } from "@/lib/content";
import { projectPath, site, type Lang } from "@/lib/site";
import { Contact, Header } from "./chrome";
import { Portrait } from "./portrait";
import { Thumb } from "./thumbs";
import { Timeline } from "./timeline";
import { TrackedLink } from "./tracked-link";
import { Visual } from "./visuals";

export function Home({ lens, lang, other }: { lens: Lens; lang: Lang; other: string }) {
  // Projects done in a job are shown with that job; the others follow the order of the profile.
  const told = experience.map((e) => e.slug);
  const work = [...new Set([...lens.work, ...(Object.keys(projects) as Slug[])])].filter((s) => !told.includes(s));
  return (
    <>
      <Header lang={lang} other={other} home />
      <main>
        <section className="wrap flex flex-wrap-reverse items-end justify-between gap-x-14 gap-y-8 pt-6 pb-12 md:flex-nowrap md:pt-4 md:pb-12">
          <div>
            <h1 className="name" translate="no">Aymar<br />Ouedraogo</h1>
            <p className="mt-6 text-2xl leading-tight font-semibold md:mt-6 md:text-[1.75rem]">{lens.title[lang]}</p>
            <p className="mt-3 max-w-2xl text-lg">{lens.intro[lang]}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <TrackedLink event="CV" href={lens.cv[lang]} className="btn btn-solid">{ui.cv[lang]}</TrackedLink>
              <a href="#contact" className="btn btn-line">{ui.write[lang]}</a>
            </div>
          </div>
          <Portrait />
        </section>

        <Timeline lang={lang} />

        <section id="experience" className="wrap pt-16 md:pt-24">
          <h2 className="big">{ui.experience[lang]}</h2>
          {experience.map((e) => (
            <article key={e.place} id={e.id} className="mt-12 md:mt-16">
              <div className="num grid gap-x-14 gap-y-4 md:grid-cols-[5fr_8fr]">
                <div>
                  <h3 className="text-3xl md:text-[2.2rem]" translate="no">{e.place}</h3>
                  <p className="mt-1.5 text-lg font-semibold">{e.role[lang]}</p>
                  <p className="text-slate">{e.dates[lang]}</p>
                  {e.slug && <p className="mt-3"><Link href={projectPath(lang, e.slug)} className="link inline-block py-1" aria-label={`${ui.see[lang]} : ${projects[e.slug].title[lang]}`}>{ui.see[lang]}</Link></p>}
                </div>
                <ul className="points text-lg">{e.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              {e.slug && <div className={`panel panel-${e.slug} mt-7 p-4 sm:p-6 md:p-9`}><Visual slug={e.slug} lang={lang} /></div>}
            </article>
          ))}
        </section>

        <section id="projects" className="wrap pt-20 md:pt-28">
          <h2 className="big">{ui.projects[lang]}</h2>
          <div className="mt-9 grid gap-x-10 gap-y-14 md:mt-12 md:grid-cols-2">
            {work.map((slug) => {
              const p = projects[slug];
              return (
                <article key={slug}>
                  <Link href={projectPath(lang, slug)} tabIndex={-1} aria-hidden="true"><Thumb slug={slug} /></Link>
                  <h3 className="mt-5 text-2xl md:text-[1.75rem]"><Link href={projectPath(lang, slug)} className="hover:underline">{p.title[lang]}</Link></h3>
                  <p className="num mt-2 text-slate">{p.context[lang]}</p>
                  <p className="mt-3">{p.text[lang]}</p>
                  <p className="mt-2 font-semibold">{p.tags[lang].join(", ")}</p>
                </article>
              );
            })}
          </div>
          <ul className="num mt-14 grid gap-x-10 gap-y-7 md:grid-cols-2">
            {otherProjects.map((o) => <li key={o.title.en}><p className="text-lg font-bold">{o.title[lang]}</p><p className="mt-1">{o.text[lang]}</p><p className="mt-1 text-slate">{o.tools[lang]}</p></li>)}
          </ul>
        </section>

        <section className="mt-20 bg-band py-16 md:mt-28 md:py-20">
          <div className="wrap">
            <h2 className="big">{ui.skills[lang]}</h2>
            <ul className="mt-9 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <li key={s.title.en}>
                  <h3 className="text-xl">{s.title[lang]}</h3>
                  <p className="mt-1.5">{s.tools[lang]}</p>
                  <p className="num mt-1.5">{s.slug ? <Link href={projectPath(lang, s.slug)} className="link">{s.proof[lang]}</Link> : s.proof[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap grid gap-x-12 gap-y-12 pt-16 md:grid-cols-3 md:pt-20">
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.education[lang]}</h2>
            <ul className="mt-5 grid gap-5">{education.map((e) => <li key={e.place}><p className="text-lg font-bold" translate="no">{e.place}</p><p className="num text-slate">{e.dates}</p><p className="mt-1">{e.text[lang]}</p></li>)}</ul>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.competitions[lang]}</h2>
            <dl className="mt-5 grid gap-5">{competitions.map((c) => <div key={c.title.en}><dt className="text-lg font-bold">{c.title[lang]}</dt><dd className="num">{c.text[lang]}</dd></div>)}</dl>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">{ui.certificates[lang]}</h2>
            <ul className="mt-5 grid gap-2 text-lg">{certificates[lang].map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>
      </main>
      <Contact lang={lang} cv={lens.cv[lang]} />
    </>
  );
}
