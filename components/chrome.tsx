import Link from "next/link";
import { ui } from "@/lib/content";
import { homePath, site, type Lang } from "@/lib/site";
import { TrackedLink } from "./tracked-link";

export function Header({ lang, other }: { lang: Lang; other: string }) {
  return (
    <header className="border-b border-line">
      <div className="wrap flex items-center justify-between gap-x-6 py-2.5">
        <Link href={homePath(lang)} className="py-2 text-lg font-bold tracking-tight">{site.name}</Link>
        <nav aria-label={lang === "fr" ? "Principal" : "Main"} className="flex gap-x-5 md:gap-x-7">
          <Link className="hidden py-2 hover:underline sm:block" href={`${homePath(lang)}#projects`}>{ui.projects[lang]}</Link>
          <Link className="hidden py-2 hover:underline sm:block" href={`${homePath(lang)}#experience`}>{ui.experience[lang]}</Link>
          <a className="py-2 hover:underline" href="#contact">{ui.contact[lang]}</a>
          {/* A full page load, because each language has its own <html lang>. */}
          <a className="py-2 text-slate hover:underline" href={other} hrefLang={lang === "fr" ? "en" : "fr"} aria-label={lang === "fr" ? "English version" : "Version française"}>{lang === "fr" ? "EN" : "FR"}</a>
        </nav>
      </div>
    </header>
  );
}

export function Contact({ lang, cv }: { lang: Lang; cv: string }) {
  return (
    <footer id="contact" className="mt-20 border-t border-line bg-mist md:mt-28">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between md:py-16">
        <div>
          <h2 className="text-2xl md:text-3xl">{ui.talk[lang]}</h2>
          <p className="mt-2 text-slate">{ui.availability[lang]}</p>
          <TrackedLink event="Email" href={`mailto:${site.email}`} className="link mt-4 inline-block py-1 break-all md:text-lg">{site.email}</TrackedLink>
        </div>
        <div className="flex flex-wrap gap-3">
          <TrackedLink event="CV" href={cv} className="btn btn-solid">{ui.cv[lang]}</TrackedLink>
          <TrackedLink event="LinkedIn" href={site.linkedin} className="btn btn-line">LinkedIn</TrackedLink>
          <TrackedLink event="GitHub" href={site.github} className="btn btn-line">GitHub</TrackedLink>
        </div>
      </div>
    </footer>
  );
}
