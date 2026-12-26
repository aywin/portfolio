export type Lang = "fr" | "en";

export const site = {
  name: "Aymar Ouedraogo",
  email: "aymar-windintare.ouedraogo@etu.ec-lyon.fr",
  linkedin: "https://www.linkedin.com/in/aymar-ouedraogo-995490232",
  github: "https://github.com/aywin",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
};

export const homePath = (l: Lang) => (l === "fr" ? "/" : "/en");
export const projectPath = (l: Lang, slug: string) => (l === "fr" ? `/projets/${slug}` : `/en/projects/${slug}`);
