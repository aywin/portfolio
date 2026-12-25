import { card } from "@/lib/og";
import { projects, type Slug } from "@/lib/projects";

export const alt = "Case study by Aymar Ouedraogo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => ["aiguebelle", "bearings", "processmate"].map((slug) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return card(projects[(await params).slug as Slug].title);
}
