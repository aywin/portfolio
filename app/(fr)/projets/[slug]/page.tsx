import type { Metadata } from "next";
import { pages, ProjectPage } from "@/components/project-page";
import type { Slug } from "@/lib/content";
import { projectMetadata } from "@/lib/document";

export const dynamicParams = false;
export const generateStaticParams = () => pages.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata("fr", (await params).slug as Slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage lang="fr" slug={(await params).slug as Slug} />;
}
