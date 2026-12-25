import Link from "next/link";
import { cv, site } from "@/lib/site";
import { TrackedLink } from "./tracked-link";

export function Header() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
      <Link href="/" className="font-serif text-xl">{site.name}</Link>
      <nav aria-label="Main" className="flex gap-x-5 md:gap-x-7">
        <Link className="py-2 hover:underline" href="/#work">Work</Link>
        <Link className="py-2 hover:underline" href="/#experience">Experience</Link>
        <Link className="py-2 hover:underline" href="#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Contact({ resume = cv.general }: { resume?: string }) {
  return (
    <footer id="contact" className="mt-24 bg-ink text-white md:mt-32">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1fr_auto] md:gap-20 md:py-20">
        <div>
          <h2 className="text-4xl md:text-5xl">Let’s talk about your data.</h2>
          <p className="mt-5 max-w-lg text-[#d5dcea]">
            I am looking for a six-month final-year internship from April 2027. Write to me in English or French.
          </p>
          <TrackedLink event="Email" href={`mailto:${site.email}`} className="mt-7 inline-block text-lg break-all underline underline-offset-4 hover:decoration-2 focus-visible:outline-white">
            {site.email}
          </TrackedLink>
        </div>
        <ul className="flex flex-col gap-1">
          {[
            ["CV in English (PDF)", resume, "CV English"],
            ["CV in French (PDF)", cv.french, "CV French"],
            ["LinkedIn", site.linkedin, "LinkedIn"],
            ["GitHub", site.github, "GitHub"],
          ].map(([label, href, event]) => (
            <li key={label}>
              <TrackedLink event={event} href={href} className="inline-block py-2 underline underline-offset-4 hover:decoration-2 focus-visible:outline-white">{label}</TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
