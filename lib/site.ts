export const site = {
  name: "Aymar Ouedraogo",
  title: "Data Scientist · Artificial Intelligence",
  description:
    "Aymar Ouedraogo, data scientist. I start from the business problem, build the model, measure where it goes wrong, and put it into production.",
  email: "aymar-windintare.ouedraogo@etu.ec-lyon.fr",
  linkedin: "https://www.linkedin.com/in/aymar-ouedraogo-995490232",
  github: "https://github.com/aywin",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
};

export const cv = {
  general: "/cv/Resume-Aymar-Ouedraogo.pdf",
  french: "/cv/CV-Aymar-Ouedraogo.pdf",
  quantitative: "/cv/Resume-Aymar-Ouedraogo-Quantitative.pdf",
  supplyChain: "/cv/Resume-Aymar-Ouedraogo-Supply-Chain.pdf",
};
