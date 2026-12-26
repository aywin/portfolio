import { Home } from "@/components/home";
import { general } from "@/lib/content";
import { homeMetadata } from "@/lib/document";

export const metadata = homeMetadata("en");

export default function Page() {
  return <Home lang="en" lens={general} other="/" />;
}
