import type { Metadata } from "next";
import { Home } from "@/components/home";
import { lenses } from "@/lib/lenses";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(lenses).map((lens) => ({ lens }));

type Props = { params: Promise<{ lens: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lens = lenses[(await params).lens];
  // Same content in another order, so search engines are pointed to the main page.
  return { description: `${lens.headline} ${lens.intro}`, alternates: { canonical: "/" }, robots: { index: false, follow: true } };
}

export default async function Page({ params }: Props) {
  return <Home lens={lenses[(await params).lens]} />;
}
