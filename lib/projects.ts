export type Slug = "aiguebelle" | "bearings" | "processmate" | "dice";

export type Project = {
  slug: Slug;
  href: string;
  title: string;
  context: string;
  summary: string;
  result?: { value: string; meaning: string };
  cta: string;
};

export const projects: Record<Slug, Project> = {
  aiguebelle: {
    slug: "aiguebelle",
    href: "/work/aiguebelle",
    title: "Modelling chocolate deliveries",
    context: "Aiguebelle, food manufacturing, 2025",
    summary:
      "Delivery history from 2021 to 2025, several models compared, and the result put in production as a decision tool with its own interface and database.",
    result: { value: "16%", meaning: "average error (MAPE) on the test set" },
    cta: "Read the Aiguebelle case",
  },
  bearings: {
    slug: "bearings",
    href: "/work/bearings",
    title: "Hearing a train bearing fail",
    context: "SIANA research project, team of five, 2024 to 2025",
    summary:
      "Real data from healthy and damaged bearings, turned into features with statistics, spectra and wavelets, then used to train and compare SVM and CNN models.",
    cta: "Read the bearing case",
  },
  processmate: {
    slug: "processmate",
    href: "/work/processmate",
    title: "Turning bank documents and COBOL into process maps",
    context: "ProcessMate, TNP Consultants, 2025 to 2026",
    summary:
      "A multi-agent system reads documents, images and legacy code, then draws the process. An evaluation against hand-written references shows how much of it is right.",
    result: { value: "85%", meaning: "precision, with about 90% recall, on 10 reference procedures" },
    cta: "Read the ProcessMate case",
  },
  dice: {
    slug: "dice",
    href: "/play/dice-game",
    title: "Why a balanced line still falls behind",
    context: "Goldratt dice game, Centrale Lyon, 2026",
    summary:
      "Six stations with the same average capacity, and output still falls short. First built in Python with a team for a supply chain day, rebuilt here so you can play it.",
    cta: "Play the dice game",
  },
};

export const otherWork = [
  {
    title: "Heartbeat classification from ECG signals",
    text: "Logistic regression on heartbeats of 140 points. F1-score of 98%: 16 errors on 1,000 test heartbeats. Served with a Flask API and a web page, with training and prediction in separate Docker services.",
    year: "2025",
  },
  {
    title: "Molecular dynamics of a battery electrolyte",
    text: "In a pair, simulated 7,000 atoms with LAMMPS: 800 molecules packed, brought to equilibrium at 300 K, then followed for 40 picoseconds. Fitted the mean squared displacement in Python and found a diffusion coefficient of 1.5 × 10⁻⁵ cm²/s.",
    year: "2025",
  },
  {
    title: "Boulga AI",
    text: "Personal project. A platform that writes documents with several language models, choosing the model by task and keeping cost under control.",
    year: "2025 to 2026",
  },
  {
    title: "Open banking strategy for Attijariwafa Bank",
    text: "Compared US and EU practice with Moroccan regulation, then presented an integration strategy to a jury of banking professionals.",
    year: "2024 to 2025",
  },
  {
    title: "Colon cancer and gene expression",
    text: "Prepared biomedical data and compared logistic regression with SVM on precision, recall and confusion matrices.",
    year: "2024",
  },
];
