import type { Metadata } from "next";
import { Home } from "@/components/home";
import { lenses } from "@/lib/content";
import { lensMetadata } from "@/lib/document";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(lenses).map((lens) => ({ lens }));

type Props = { params: Promise<{ lens: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return lensMetadata("fr", lenses[(await params).lens]);
}

export default async function Page({ params }: Props) {
  const { lens } = await params;
  return <Home lang="fr" lens={lenses[lens]} other={`/en/${lens}`} />;
}
