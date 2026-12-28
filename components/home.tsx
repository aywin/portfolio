import Link from "next/link";
import { certificates, competitions, education, experience, glance, otherProjects, projects, skills, ui, type Lens, type Slug } from "@/lib/content";
import { projectPath, site, type Lang } from "@/lib/site";
import { Contact, Header } from "./chrome";
import { DemoConsole } from "./demo-console";
import { Facts } from "./facts";
import { Thumb } from "./thumbs";
import { TrackedLink } from "./tracked-link";

export function Home({ lens, lang, other }: { lens: Lens; lang: Lang; other: string }) {
  const rest = (Object.keys(projects) as Slug[]).filter((s) => !lens.work.includes(s));
  return (
    <>
      <Header lang={lang} other={other} />
      <main>
        <section className="wrap grid gap-x-14 gap-y-5 pt-9 pb-8 md:grid-cols-[7fr_5fr] md:items-end md:pt-12 md:pb-9">
          <div>
            <p className="font-semibold text-accent">{site.name}, {lens.title[lang]}</p>
            <h1 className="mt-3 text-[2rem] md:text-[2.6rem]">{lens.headline[lang]}</h1>
          </div>
          <div>
            <dl className="num grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 md:text-lg">
              {[...glance, { name: ui.fields, value: lens.fields }].map((g) => (
                <div key={g.name.en} className="contents"><dt className="text-slate">{g.name[lang]}</dt><dd className="font-semibold">{g.value[lang]}</dd></div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <TrackedLink event="CV" href={lens.cv[lang]} className="btn btn-solid">{ui.cv[lang]}</TrackedLink>
              <a href="#projects" className="btn btn-line">{ui.seeProjects[lang]}</a>
            </div>
          </div>
        </section>

        <section id="experience" className="wrap pt-5 md:pt-6">
          <h2 className="text-2xl md:text-3xl">{ui.experience[lang]}</h2>
          <div className="mt-6 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {experience.map((e) => (
              <article key={e.place}>
                <h3 className="text-xl" translate="no">{e.place}</h3>
                <p className="mt-1 font-semibold">{e.role[lang]}</p>
                <p className="num text-slate">{e.dates[lang]}</p>
                <dl className="num mt-3 grid gap-2.5">
                  {(["need", "built", "result"] as const).map((k) => e[k] && (
                    <div key={k}><dt className="font-semibold text-accent">{ui[k][lang]}</dt><dd>{e[k][lang]}</dd></div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap pt-14 md:pt-20"><DemoConsole slugs={lens.work.filter((s) => s !== "open-banking")} lang={lang} /></section>

        <section id="projects" className="wrap pt-16 md:pt-24">
          <h2 className="text-3xl md:text-4xl">{ui.projects[lang]}</h2>
          <div className="mt-7 grid gap-x-10 gap-y-12 md:mt-9 md:grid-cols-2 md:gap-y-16">
            {lens.work.map((slug, i) => {
              const p = projects[slug];
              return (
                <article key={slug} className={i === lens.work.length - 1 && i % 2 === 0 ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-x-10" : ""}>
                  <Thumb slug={slug} />
                  <div>
                  <h3 className="mt-5 text-[1.35rem] md:text-2xl"><Link href={projectPath(lang, slug)} className="hover:underline">{p.title[lang]}</Link></h3>
                  <p className="num mt-1.5 text-slate">{p.context[lang]}</p>
                  <p className="mt-3">{p.text[lang]}</p>
                  {p.facts && <div className="mt-4"><Facts facts={p.facts} lang={lang} /></div>}
                  <ul className="mt-4 flex flex-wrap gap-2">{p.tags[lang].map((t) => <li key={t} className="tag">{t}</li>)}</ul>
                  <p className="mt-3"><Link href={projectPath(lang, slug)} className="link inline-block py-1" aria-label={`${ui.see[lang]} : ${p.title[lang]}`}>{ui.see[lang]}</Link></p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="wrap pt-16 md:pt-24">
          <h2 className="text-3xl md:text-4xl">{ui.skills[lang]}</h2>
          <ul className="mt-6 border-b border-line">
            {skills.map((s) => (
              <li key={s.title.en} className="num grid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[4fr_5fr_4fr] md:items-baseline">
                <h3 className="text-lg font-semibold! tracking-normal!">{s.title[lang]}</h3>
                <p className="text-slate">{s.tools[lang]}</p>
                {s.slug ? <p><Link href={projectPath(lang, s.slug)} className="link">{s.proof[lang]}</Link></p> : <p>{s.proof[lang]}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap grid gap-x-10 gap-y-10 pt-16 md:grid-cols-3 md:pt-24">
          <div>
            <h2 className="text-xl md:text-2xl">{ui.education[lang]}</h2>
            <ul className="mt-4 grid gap-4">
              {education.map((e) => (
                <li key={e.place}><p className="font-semibold" translate="no">{e.place}</p><p className="num text-slate">{e.dates}</p><p className="mt-1">{e.text[lang]}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl md:text-2xl">{ui.competitions[lang]}</h2>
            <dl className="mt-4 grid gap-4">
              {competitions.map((c) => <div key={c.title.en}><dt className="font-semibold">{c.title[lang]}</dt><dd className="num">{c.text[lang]}</dd></div>)}
            </dl>
          </div>
          <div>
            <h2 className="text-xl md:text-2xl">{ui.certificates[lang]}</h2>
            <ul className="mt-4 grid gap-1.5">{certificates[lang].map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section className="wrap pt-16 md:pt-24">
          <h2 className="text-xl md:text-2xl">{ui.others[lang]}</h2>
          <ul className="num mt-4 border-b border-line">
            {rest.map((slug) => (
              <li key={slug} className="grid gap-x-8 gap-y-1 border-t border-line py-3 md:grid-cols-[4fr_9fr]">
                <p><Link href={projectPath(lang, slug)} className="link">{projects[slug].tab[lang]}</Link></p>
                <p className="text-slate">{projects[slug].title[lang]}. {projects[slug].tags[lang].join(", ")}.</p>
              </li>
            ))}
            {otherProjects.map((o) => (
              <li key={o.title.en} className="grid gap-x-8 gap-y-1 border-t border-line py-3 md:grid-cols-[4fr_9fr]">
                <p className="font-semibold">{o.title[lang]}</p>
                <p className="text-slate">{o.text[lang]}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Contact lang={lang} cv={lens.cv[lang]} />
    </>
  );
}
