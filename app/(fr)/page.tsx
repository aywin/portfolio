import { Home } from "@/components/home";
import { general } from "@/lib/content";
import { homeMetadata } from "@/lib/document";

export const metadata = homeMetadata("fr");

export default function Page() {
  return <Home lang="fr" lens={general} other="/en" />;
}
