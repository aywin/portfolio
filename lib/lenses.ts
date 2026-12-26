import { cv, site } from "./site";
import type { Slug } from "./projects";

export type Lens = {
  title: string;
  headline: string;
  intro: string;
  work: Slug[];
  cv: string;
};

export const home: Lens = {
  title: site.title,
  headline: "I help companies make better decisions with their data.",
  intro:
    "I start from the business problem, build the model, measure where it goes wrong, and put it into production.",
  work: ["aiguebelle", "bearings", "processmate", "dice"],
  cv: cv.general,
};

/** Versions to link from an application: same facts, different opening and order. */
export const lenses: Record<string, Lens> = {
  ai: {
    title: "Data Scientist · Agentic AI",
    headline: "I build AI systems whose results can be checked.",
    intro:
      "Agents that read documents, images and legacy code, tested against references written by hand, then put in front of the people who need them.",
    work: ["processmate", "bearings", "aiguebelle", "dice"],
    cv: cv.general,
  },
  finance: {
    title: "Data Scientist · Quantitative Methods",
    headline: "I model uncertain systems and measure how wrong the model can be.",
    intro:
      "Probability, stochastic processes and time series, applied so far to deliveries, production lines and molecular simulation.",
    work: ["aiguebelle", "dice", "bearings", "processmate"],
    cv: cv.quantitative,
  },
  "supply-chain": {
    title: "Data Scientist · Supply Chain",
    headline: "I help operations teams see where the flow breaks.",
    intro:
      "Deliveries modelled from their history, bottlenecks simulated, machine faults studied through their signals.",
    work: ["aiguebelle", "dice", "bearings", "processmate"],
    cv: cv.supplyChain,
  },
};
