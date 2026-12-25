import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...Object.values(projects).map((p) => p.href)].map((path) => ({ url: new URL(path, site.url).href }));
}
