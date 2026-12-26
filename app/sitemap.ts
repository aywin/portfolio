import type { MetadataRoute } from "next";
import { pages } from "@/components/project-page";
import { homePath, projectPath, site, type Lang } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["fr", "en"] as Lang[]).flatMap((l) => [homePath(l), ...pages.map((s) => projectPath(l, s))]).map((path) => ({ url: new URL(path, site.url).href }));
}
