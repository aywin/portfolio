import Link from "next/link";
import { ui } from "@/lib/content";
import { homePath, site, type Lang } from "@/lib/site";
import { TrackedLink } from "./tracked-link";

export function Header({ lang, other }: { lang: Lang; other: string }) {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4 md:py-5">
      <Link href={homePath(lang)} className="py-2 font-serif text-xl">{site.name}</Link>
      <nav aria-label={lang === "fr" ? "Principal" : "Main"} className="flex gap-x-5 md:gap-x-7">
        <Link className="py-2 hover:underline" href={`${homePath(lang)}#projects`}>{ui.projects[lang]}</Link>
        <Link className="hidden py-2 hover:underline sm:block" href={`${homePath(lang)}#experience`}>{ui.experience[lang]}</Link>
        <a className="py-2 hover:underline" href="#contact">{ui.contact[lang]}</a>
        {/* A full page load, because each language has its own <html lang>. */}
        <a className="py-2 font-semibold hover:underline" href={other} hrefLang={lang === "fr" ? "en" : "fr"}>{lang === "fr" ? "English" : "Français"}</a>
      </nav>
    </header>
  );
}

export function Contact({ lang, cv }: { lang: Lang; cv: string }) {
  const links = [
    [ui.cv[lang], cv, "CV"],
    ["LinkedIn", site.linkedin, "LinkedIn"],
    ["GitHub", site.github, "GitHub"],
  ];
  return (
    <footer id="contact" className="mt-20 bg-ink text-white md:mt-28">
      <div className="wrap py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl">{ui.contact[lang]}</h2>
        <p className="mt-3 text-[#d5dcea]">{ui.availability[lang]}</p>
        <ul className="mt-6 flex flex-col gap-x-10 gap-y-1 md:flex-row md:flex-wrap">
          <li><TrackedLink event="Email" href={`mailto:${site.email}`} className="inline-block py-2 break-all underline underline-offset-4 focus-visible:outline-white">{site.email}</TrackedLink></li>
          {links.map(([label, href, event]) => (
            <li key={event}><TrackedLink event={event} href={href} className="inline-block py-2 underline underline-offset-4 focus-visible:outline-white">{label}</TrackedLink></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
