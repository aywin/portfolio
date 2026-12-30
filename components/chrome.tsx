import Link from "next/link";
import { ui } from "@/lib/content";
import { homePath, site, type Lang } from "@/lib/site";
import { TrackedLink } from "./tracked-link";

export function Header({ lang, other, home = false }: { lang: Lang; other: string; home?: boolean }) {
  return (
    <header>
      <div className="wrap flex items-center justify-between gap-x-6 py-4">
        {home ? <span /> : <Link href={homePath(lang)} className="py-2 text-xl font-extrabold tracking-tight text-accent">{site.name}</Link>}
        <nav aria-label={lang === "fr" ? "Principal" : "Main"} className="flex gap-x-5 font-semibold text-accent md:gap-x-8">
          <Link className="hidden py-2 hover:underline sm:block" href={`${homePath(lang)}#projects`}>{ui.projects[lang]}</Link>
          <Link className="hidden py-2 hover:underline sm:block" href={`${homePath(lang)}#experience`}>{ui.experience[lang]}</Link>
          <a className="py-2 hover:underline" href="#contact">{ui.contact[lang]}</a>
          {/* A full page load, because each language has its own <html lang>. */}
          <a className="py-2 hover:underline" href={other} hrefLang={lang === "fr" ? "en" : "fr"} aria-label={lang === "fr" ? "English version" : "Version française"}>{lang === "fr" ? "English" : "Français"}</a>
        </nav>
      </div>
    </header>
  );
}

export function Contact({ lang, cv }: { lang: Lang; cv: string }) {
  return (
    <footer id="contact" className="mt-20 bg-accent text-white md:mt-28">
      <div className="wrap flex flex-col gap-9 py-14 md:flex-row md:items-end md:justify-between md:py-20">
        <div>
          <h2 className="big max-w-2xl text-white!">{ui.talk[lang]}</h2>
          <TrackedLink event="Email" href={`mailto:${site.email}`} className="mt-6 inline-block py-1 font-semibold [overflow-wrap:anywhere] text-[0.95rem] underline underline-offset-4 md:text-xl">{site.email}</TrackedLink>
        </div>
        <div className="flex flex-wrap gap-3 md:shrink-0 md:flex-nowrap">
          <TrackedLink event="CV" href={cv} className="btn border-white! text-accent">{ui.cv[lang]}</TrackedLink>
          <TrackedLink event="LinkedIn" href={site.linkedin} className="btn border-white/60! bg-transparent! hover:bg-white/10!">LinkedIn</TrackedLink>
          <TrackedLink event="GitHub" href={site.github} className="btn border-white/60! bg-transparent! hover:bg-white/10!">GitHub</TrackedLink>
        </div>
      </div>
    </footer>
  );
}
