import Link from "next/link";
import type { Lens } from "@/lib/lenses";
import { otherWork, projects } from "@/lib/projects";
import { Contact, Header } from "./chrome";
import { ProjectFigure } from "./figures";
import { SmoothingLab } from "./smoothing-lab";
import { TrackedLink } from "./tracked-link";

const experience = [
  {
    place: "TNP Consultants", role: "Junior Consultant, Data & AI (gap year)", dates: "Aug 2025 to Aug 2026",
    text: "Built a multi-agent system that turns banking documents and legacy code into process maps. Ran client workshops and demos with bank directors and senior managers. Built ETL pipelines with IBM DataStage and Supabase.",
    href: "/work/processmate", link: "ProcessMate case",
  },
  {
    place: "Aiguebelle", role: "Data Science Engineering Intern", dates: "Apr to Jul 2025",
    text: "Modelled chocolate deliveries and put the tool in production. Built business indicators in Excel, an ABC classification and cost tracking in Power BI for delivery directors.",
    href: "/work/aiguebelle", link: "Aiguebelle case",
  },
  {
    place: "Kertys", role: "Data Science Summer Intern", dates: "Jul to Aug 2024",
    text: "Built a recommendation system for banking products from client transactions (KNN), and a document management platform with Django, a REST API and M-Files.",
  },
];

const education = [
  { place: "École Centrale de Lyon", dates: "2026 to 2027", text: "Engineering degree, final year. Computer science (AI, data, DevOps) with supply chain and business performance." },
  { place: "École Centrale Casablanca", dates: "2023 to 2025", text: "Data science and digital transformation. Stochastic processes, statistics, operations research, PDEs." },
  { place: "Preparatory classes, MPSI/MP", dates: "2021 to 2023", text: "Mathematics and physics, Ouagadougou." },
];

const tools = [
  ["Modelling", "Python, R, scikit-learn, XGBoost, PyTorch, Keras, time series, statistics"],
  ["Language models", "Gemini, Claude, OpenAI, Qwen, Mistral, Hugging Face, RAG, tool calling, fine-tuning, evaluation"],
  ["Production", "FastAPI, Flask, Django, Next.js, Docker, Git, Linux, GCP, AWS"],
  ["Data", "SQL, PostgreSQL, Supabase, Neo4j, IBM DataStage, Power BI, Excel (VBA)"],
];

export function Home({ lens }: { lens: Lens }) {
  return (
    <>
      <Header />
      <main>
        <section className="wrap pt-10 pb-12 md:pt-16 md:pb-16">
          <p className="text-lg text-slate">{lens.title}</p>
          <h1 className="mt-4 max-w-[19ch] text-[2.6rem] md:text-7xl">{lens.headline}</h1>
          <div className="mt-7 flex flex-col gap-7 md:mt-9 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg md:text-xl">{lens.intro}</p>
            <div className="flex gap-3">
              <a href="#work" className="btn btn-solid">See the work</a>
              <TrackedLink event="CV English" href={lens.cv} className="btn btn-line">CV (PDF)</TrackedLink>
            </div>
          </div>
        </section>

        <SmoothingLab />

        <section id="work" className="wrap pt-20 md:pt-28">
          <h2 className="text-4xl md:text-5xl">Work</h2>
          <div className="mt-10 grid gap-16 md:mt-14 md:gap-20">
            {lens.work.map((slug) => {
              const p = projects[slug];
              return (
                <article key={slug} className="grid gap-6 md:grid-cols-2 md:items-center md:gap-14">
                  <ProjectFigure slug={slug} />
                  <div>
                    <h3 className="text-[1.75rem] md:text-4xl">{p.title}</h3>
                    <p className="mt-2 text-slate">{p.context}</p>
                    <p className="mt-4 max-w-lg">{p.summary}</p>
                    {p.result && (
                      <p className="num mt-4 flex items-baseline gap-3">
                        <span className="font-serif text-3xl">{p.result.value}</span>
                        <span className="text-slate">{p.result.meaning}</span>
                      </p>
                    )}
                    <Link href={p.href} className="link mt-4 inline-block py-1 font-semibold">{p.cta}</Link>
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="mt-20 text-3xl">Other projects</h3>
          <ul className="mt-6 grid gap-x-14 gap-y-8 md:grid-cols-2">
            {otherWork.map((o) => (
              <li key={o.title}>
                <p className="font-semibold">{o.title}</p>
                <p className="mt-1">{o.text}</p>
                <p className="num text-slate">{o.year}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="wrap pt-20 md:pt-28">
          <h2 className="text-4xl md:text-5xl">Experience</h2>
          <div className="mt-8 border-b border-line md:mt-10">
            {experience.map((e) => (
              <article key={e.place} className="grid gap-x-14 gap-y-3 border-t border-line py-7 md:grid-cols-[1fr_1.4fr]">
                <div>
                  <h3 className="text-2xl">{e.place}</h3>
                  <p className="mt-1">{e.role}</p>
                  <p className="num text-slate">{e.dates}</p>
                </div>
                <div>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="link mt-2 inline-block py-1">{e.link}</Link>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap grid gap-14 pt-20 md:grid-cols-2 md:pt-28">
          <div>
            <h2 className="text-3xl md:text-4xl">Education</h2>
            <ul className="mt-6 grid gap-6">
              {education.map((e) => (
                <li key={e.place}>
                  <p className="font-semibold">{e.place}</p>
                  <p className="num text-slate">{e.dates}</p>
                  <p className="mt-1 max-w-md">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Tools</h2>
            <dl className="mt-6 grid gap-4">
              {tools.map(([k, v]) => (<div key={k}><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Competitions</h2>
            <ul className="mt-6 grid gap-2">
              <li>African Fintech Hackathon, Mastercard jury</li>
              <li>Strategy Consulting Hackathon, BCG jury</li>
              <li>L&apos;Oréal Brandstorm 2025</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Certificates and languages</h2>
            <ul className="mt-6 grid gap-2">
              <li>IBM Data Science, IBM Data Analyst</li>
              <li>Google Project Management</li>
              <li>French (DALF C1), English (C1)</li>
            </ul>
          </div>
        </section>
      </main>
      <Contact resume={lens.cv} />
    </>
  );
}
