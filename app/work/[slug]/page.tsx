import type { Metadata } from "next";
import Link from "next/link";
import { Contact, Header } from "@/components/chrome";
import { projects, type Slug } from "@/lib/projects";

const cases = {
  aiguebelle: () => import("@/content/work/aiguebelle.mdx"),
  bearings: () => import("@/content/work/bearings.mdx"),
  processmate: () => import("@/content/work/processmate.mdx"),
};
type Case = keyof typeof cases;
const next: Record<Case, Slug> = { aiguebelle: "bearings", bearings: "processmate", processmate: "dice" };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(cases).map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projects[(await params).slug as Case];
  return { title: p.title, description: p.summary, alternates: { canonical: p.href } };
}

export default async function Page({ params }: Props) {
  const slug = (await params).slug as Case;
  const p = projects[slug];
  const following = projects[next[slug]];
  const { default: Body, facts } = await cases[slug]();
  return (
    <>
      <Header />
      <main className="wrap pt-10 md:pt-16">
        <h1 className="max-w-[24ch] text-[2.4rem] md:text-6xl">{p.title}</h1>
        <p className="mt-5 max-w-2xl text-lg md:text-xl">{p.summary}</p>
        <dl className="num mt-9 grid gap-x-10 gap-y-5 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k}><dt className="text-slate">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
        <article className="prose"><Body /></article>
        <nav aria-label="Next project" className="mt-20 border-t border-line pt-7">
          <p className="text-slate">Next project</p>
          <Link href={following.href} className="mt-1 inline-block font-serif text-2xl hover:underline md:text-3xl">{following.title}</Link>
        </nav>
      </main>
      <Contact />
    </>
  );
}
