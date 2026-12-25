import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const pagella = localFont({
  variable: "--font-pagella",
  src: [
    { path: "../fonts/Pagella-regular.woff2", weight: "400" },
    { path: "../fonts/Pagella-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/Pagella-bold.woff2", weight: "700" },
  ],
});
const instrument = localFont({ variable: "--font-instrument", src: "../fonts/InstrumentSans.woff2", weight: "400 700" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, Data Scientist`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pagella.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
