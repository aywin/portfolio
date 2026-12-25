import type { Metadata } from "next";
import { Home } from "@/components/home";
import { home } from "@/lib/lenses";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: "Data Scientist",
    url: site.url, sameAs: [site.linkedin, site.github],
    affiliation: { "@type": "CollegeOrUniversity", name: "École Centrale de Lyon" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Home lens={home} />
    </>
  );
}
