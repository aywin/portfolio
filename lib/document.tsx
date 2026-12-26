import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { general, projects, type Lens, type Slug } from "./content";
import { homePath, projectPath, site, type Lang } from "./site";

const pagella = localFont({
  variable: "--font-pagella",
  src: [{ path: "../fonts/Pagella-regular.woff2", weight: "400" }],
});
const instrument = localFont({ variable: "--font-instrument", src: "../fonts/InstrumentSans.woff2", weight: "400 700" });

/** One root layout per language, so <html lang> is right and browsers do not translate the page. */
export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} translate="no" className={`${pagella.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

export const baseMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, Data Scientist`, template: `%s | ${site.name}` },
  other: { google: "notranslate" },
  openGraph: { type: "website", siteName: site.name, locale: lang === "fr" ? "fr_FR" : "en_GB" },
  twitter: { card: "summary_large_image" },
});

const alternates = (lang: Lang, path: (l: Lang) => string) => ({ canonical: path(lang), languages: { fr: path("fr"), en: path("en") } });

export const homeMetadata = (lang: Lang): Metadata => ({ description: general.intro[lang], alternates: alternates(lang, homePath) });

/** Same facts as the home page in another order: kept out of search engines. */
export const lensMetadata = (lang: Lang, lens: Lens): Metadata => ({
  title: { absolute: `${site.name}, ${lens.title[lang].replace(" · ", ", ")}` },
  description: lens.intro[lang],
  alternates: { canonical: homePath(lang) },
  robots: { index: false, follow: true },
});

export const projectMetadata = (lang: Lang, slug: Slug): Metadata => ({
  title: projects[slug].title[lang],
  description: projects[slug].goal[lang],
  alternates: alternates(lang, (l) => projectPath(l, slug)),
});
