import type { Lang } from "./site";

/** Every text exists in both languages, side by side. */
type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

export type Slug = "aiguebelle" | "processmate" | "bearings" | "open-banking" | "goldratt";

export type Project = {
  slug: Slug;
  /** Used in the opening index. */
  short: T;
  client: string;
  /** One line of proof in the opening index. */
  proof: T;
  title: T;
  context: T;
  goal: T;
  points: TL;
  result?: { value: T; label: T };
  tools: T;
  /** Extra sections shown on the project page only. No sections means no page. */
  detail?: { title: T; items: TL }[];
};

export const projects: Record<Slug, Project> = {
  aiguebelle: {
    slug: "aiguebelle",
    short: { fr: "Livraisons de chocolat", en: "Chocolate deliveries" },
    client: "Aiguebelle",
    proof: { fr: "16 % de MAPE, outil en production", en: "16% MAPE, tool in production" },
    title: { fr: "Modélisation des livraisons de chocolat", en: "Modelling chocolate deliveries" },
    context: { fr: "Aiguebelle, industrie agroalimentaire. Stage, avril à juillet 2025", en: "Aiguebelle, food manufacturing. Internship, April to July 2025" },
    goal: { fr: "Modéliser les livraisons pour appuyer les décisions de la direction.", en: "Model deliveries to support management decisions." },
    points: {
      fr: [
        "Analyse des données 2021-2025 et construction des variables",
        "Comparaison : lissage exponentiel, régression linéaire, Random Forest, XGBoost",
        "Mise en production : API FastAPI, interface Next.js, base PostgreSQL",
        "KPI sous Excel, classification ABC et suivi des coûts sous Power BI",
      ],
      en: [
        "Analysis of 2021-2025 data and feature engineering",
        "Benchmark: exponential smoothing, linear regression, Random Forest, XGBoost",
        "In production: FastAPI back end, Next.js interface, PostgreSQL database",
        "KPIs in Excel, ABC classification and cost tracking in Power BI",
      ],
    },
    result: { value: { fr: "16 %", en: "16%" }, label: { fr: "de MAPE chez Aiguebelle, sur le jeu de test", en: "MAPE at Aiguebelle, on the test set" } },
    tools: { fr: "Python, scikit-learn, XGBoost, FastAPI, Next.js, PostgreSQL, Power BI, Excel (VBA, xlwings)", en: "Python, scikit-learn, XGBoost, FastAPI, Next.js, PostgreSQL, Power BI, Excel (VBA, xlwings)" },
    detail: [
      {
        title: { fr: "Données", en: "Data" },
        items: {
          fr: ["Historique des livraisons de produits finis, 2021 à 2025", "Compréhension du flux : approvisionnement, transformation, stockage, livraison", "Analyse exploratoire, puis construction de variables explicatives"],
          en: ["Delivery history of finished products, 2021 to 2025", "Mapping of the flow: supply, processing, storage, delivery", "Exploratory analysis, then feature engineering"],
        },
      },
      {
        title: { fr: "Modèles", en: "Models" },
        items: {
          fr: ["Référence : lissage exponentiel et séries temporelles", "Régression linéaire, pour lire l’effet de chaque variable", "Random Forest et XGBoost, pour les relations non linéaires", "Sélection sur le même jeu de test, avec la MAPE"],
          en: ["Baseline: exponential smoothing and time series", "Linear regression, to read the effect of each variable", "Random Forest and XGBoost, for non-linear relations", "Selection on the same test set, using MAPE"],
        },
      },
      {
        title: { fr: "Livrables", en: "Deliverables" },
        items: {
          fr: ["Outil en production : FastAPI, Next.js, PostgreSQL", "Lien Excel et modèles par xlwings et VBA", "Tableaux croisés dynamiques et KPI métier pour les livraisons", "Classification ABC et suivi des coûts sous Power BI", "Restitution à la direction"],
          en: ["Tool in production: FastAPI, Next.js, PostgreSQL", "Excel connected to the models with xlwings and VBA", "Pivot tables and business KPIs on deliveries", "ABC classification and cost tracking in Power BI", "Results presented to management"],
        },
      },
    ],
  },

  processmate: {
    slug: "processmate",
    short: { fr: "Procédures bancaires", en: "Banking procedures" },
    client: "TNP Consultants",
    proof: { fr: "85 % de précision, environ 90 % de rappel", en: "85% precision, about 90% recall" },
    title: { fr: "Cartographie automatique des procédures bancaires", en: "Automated mapping of banking procedures" },
    context: { fr: "ProcessMate, TNP Consultants. Année de césure, août 2025 à août 2026", en: "ProcessMate, TNP Consultants. Gap year, August 2025 to August 2026" },
    goal: { fr: "Accélérer la formalisation des procédures bancaires en gardant la conformité.", en: "Speed up the documentation of banking procedures while keeping compliance." },
    points: {
      fr: [
        "Système multi-agents : documents, PDF, images, COBOL et WinDev convertis en BPMN",
        "Un orchestrateur et trois agents : génération, analyse réglementaire, irritants",
        "Contrôles par règles, tests automatisés et validation humaine",
        "Ateliers et démonstrations devant des directeurs de banque",
      ],
      en: [
        "Multi-agent system: documents, PDFs, images, COBOL and WinDev turned into BPMN",
        "One orchestrator and three agents: generation, regulatory analysis, pain points",
        "Rule-based checks, automated tests and human validation",
        "Workshops and demos with bank directors",
      ],
    },
    result: { value: { fr: "85 %", en: "85%" }, label: { fr: "de précision et environ 90 % de rappel, sur 10 procédures de référence", en: "precision and about 90% recall, on 10 reference procedures" } },
    tools: { fr: "Python, FastAPI, Next.js, Gemini, Qwen, Mistral, Supabase, IBM DataStage, BPMN", en: "Python, FastAPI, Next.js, Gemini, Qwen, Mistral, Supabase, IBM DataStage, BPMN" },
    detail: [
      {
        title: { fr: "Fonctionnement", en: "How it works" },
        items: {
          fr: ["Extraction depuis des sources croisées : documents, PDF, images, code", "Orchestrateur : envoi vers le bon agent, bascule sur un autre modèle en cas d’échec", "Sortie en JSON validé, puis modélisation BPMN", "Modèles : Gemini pour les agents, essais de fine-tuning sur Qwen, travaux avec Mistral"],
          en: ["Extraction from mixed sources: documents, PDFs, images, code", "Orchestrator: sends each request to the right agent, switches model on failure", "Output as validated JSON, then BPMN modelling", "Models: Gemini for the agents, fine-tuning tests on Qwen, work with Mistral"],
        },
      },
      {
        title: { fr: "Évaluation", en: "Evaluation" },
        items: {
          fr: ["10 procédures rédigées à la main comme référence", "Rappel d’environ 90 % : peu d’oublis", "Précision de 85 % : quelques ajouts à corriger par le relecteur", "Test des décisions de l’assistant sur des situations types, rejouées après chaque correction"],
          en: ["10 hand-written procedures as reference", "Recall of about 90%: few omissions", "Precision of 85%: some additions for the reviewer to correct", "Assistant decisions tested on typical situations, replayed after each correction"],
        },
      },
      {
        title: { fr: "Mission de conseil", en: "Consulting work" },
        items: {
          fr: ["Benchmark d’outils IA et de bonnes pratiques sur l’IA agentique", "Ateliers clients avec des directeurs et cadres bancaires", "Déploiement interne et contribution aux propositions commerciales", "Pipelines ETL avec IBM DataStage et Supabase"],
          en: ["Benchmark of AI tools and good practice in agentic AI", "Client workshops with bank directors and managers", "Internal deployment and contribution to commercial proposals", "ETL pipelines with IBM DataStage and Supabase"],
        },
      },
    ],
  },

  bearings: {
    slug: "bearings",
    short: { fr: "Roulements de trains", en: "Train bearings" },
    client: "SIANA",
    proof: { fr: "Données réelles, modèles SVM et CNN", en: "Real data, SVM and CNN models" },
    title: { fr: "Diagnostic des défauts de roulements de trains", en: "Fault diagnosis on train bearings" },
    context: { fr: "Projet de recherche avec SIANA, équipe de cinq. Septembre 2024 à janvier 2025", en: "Research project with SIANA, team of five. September 2024 to January 2025" },
    goal: { fr: "Détecter un défaut et identifier son type à partir des signaux de capteurs.", en: "Detect a fault and identify its type from sensor signals." },
    points: {
      fr: [
        "Revue de la littérature : capteurs, traitement du signal, méthodes de diagnostic",
        "Données réelles sur cinq états : sain, bille, bague intérieure, bague extérieure, combiné",
        "Descripteurs : kurtosis, skewness, RMS, FFT, ondelettes",
        "Entraînement et comparaison de modèles SVM et CNN",
      ],
      en: [
        "Literature review: sensors, signal processing, diagnosis methods",
        "Real data on five states: healthy, ball, inner race, outer race, combined",
        "Features: kurtosis, skewness, RMS, FFT, wavelets",
        "SVM and CNN models trained and compared",
      ],
    },
    tools: { fr: "Python, scikit-learn, Keras, PyTorch, traitement du signal", en: "Python, scikit-learn, Keras, PyTorch, signal processing" },
    detail: [
      {
        title: { fr: "État de l’art", en: "State of the art" },
        items: {
          fr: ["Cinq familles de capteurs comparées : température, vibration, acoustique, force, optique", "Emplacements étudiés : roulement, essieu, rail", "Forces et faiblesses des méthodes de diagnostic publiées"],
          en: ["Five families of sensors compared: temperature, vibration, acoustic, force, optical", "Positions studied: bearing, axle, rail", "Strengths and weaknesses of published diagnosis methods"],
        },
      },
      {
        title: { fr: "Traitement du signal", en: "Signal processing" },
        items: {
          fr: ["Débruitage et filtrage", "Domaine temporel : RMS, kurtosis, skewness", "Domaine fréquentiel : FFT", "Temps-fréquence : STFT et ondelettes"],
          en: ["Denoising and filtering", "Time domain: RMS, kurtosis, skewness", "Frequency domain: FFT", "Time-frequency: STFT and wavelets"],
        },
      },
      {
        title: { fr: "Modèles", en: "Models" },
        items: {
          fr: ["SVM sur les descripteurs extraits", "CNN, qui apprend ses propres motifs", "Résultats comparés aux études publiées, rapport scientifique et soutenance devant jury", "Données et résultats détaillés confidentiels"],
          en: ["SVM on the extracted features", "CNN, which learns its own patterns", "Results compared with published studies, scientific report and defence before a jury", "Data and detailed results are confidential"],
        },
      },
    ],
  },

  "open-banking": {
    slug: "open-banking",
    short: { fr: "Open Banking", en: "Open Banking" },
    client: "Attijariwafa Bank",
    proof: { fr: "Benchmark, sondage, stratégie", en: "Benchmark, survey, strategy" },
    title: { fr: "Stratégie d’intégration de l’Open Banking au Maroc", en: "Open Banking integration strategy in Morocco" },
    context: { fr: "Projet innovation, Attijariwafa Bank. Novembre 2024 à janvier 2025", en: "Innovation project, Attijariwafa Bank. November 2024 to January 2025" },
    goal: { fr: "Définir comment Attijariwafa Bank peut mieux se positionner, et quels services proposer.", en: "Define how Attijariwafa Bank can position itself better, and which services to offer." },
    points: {
      fr: [
        "Benchmark international : États-Unis et Union européenne",
        "Marché marocain : population, bancarisation, réglementation fintech et Bank Al-Maghrib",
        "Sondage auprès de jeunes étudiants marocains et étrangers",
        "Stratégie de bout en bout, soutenue devant des professionnels de la banque",
      ],
      en: [
        "International benchmark: United States and European Union",
        "Moroccan market: population, access to banking, fintech and Bank Al-Maghrib regulation",
        "Survey of young Moroccan and international students",
        "End-to-end strategy, defended before banking professionals",
      ],
    },
    tools: { fr: "Benchmark, analyse de marché, réglementation, sondage, pitch", en: "Benchmark, market analysis, regulation, survey, pitch" },
  },

  goldratt: {
    slug: "goldratt",
    short: { fr: "Flux et goulots", en: "Flow and bottlenecks" },
    client: "Centrale Lyon",
    proof: { fr: "Simulation jouable en ligne", en: "Playable online simulation" },
    title: { fr: "Simulation du jeu de dés de Goldratt", en: "Goldratt dice game simulation" },
    context: { fr: "Théorie des contraintes, Centrale Lyon. Novembre 2026", en: "Theory of Constraints, Centrale Lyon. November 2026" },
    goal: { fr: "Montrer l’effet de la variabilité sur les stocks et le débit d’une ligne.", en: "Show how variability affects stock and throughput on a line." },
    points: {
      fr: ["Simulation 2D en Python, développée en groupe", "Présentée à des partenaires lors d’une journée supply chain", "Version jouable en ligne, réécrite en TypeScript"],
      en: ["2D simulation in Python, developed as a group", "Presented to partners at a supply chain day", "Playable online version, rewritten in TypeScript"],
    },
    tools: { fr: "Python, TypeScript, simulation de flux", en: "Python, TypeScript, flow simulation" },
    detail: [
      {
        title: { fr: "Règle du jeu", en: "Rules" },
        items: {
          fr: ["Six postes en série, capacité moyenne de 3,5 pièces par jour chacun", "Un poste ne traite que les pièces qui attendent devant lui"],
          en: ["Six stations in a row, average capacity of 3.5 items a day each", "A station only processes the items waiting in front of it"],
        },
      },
      {
        title: { fr: "Constat", en: "What it shows" },
        items: {
          fr: ["Les retards se transmettent d’un poste à l’autre, les avances très peu", "À capacité moyenne égale, moins de variabilité donne plus de débit", "Leviers : réduire la variabilité, protéger le goulot par un stock"],
          en: ["Delays travel down the line, gains hardly do", "With the same average capacity, less variability means more output", "Levers: reduce variability, protect the bottleneck with a buffer"],
        },
      },
    ],
  },
};

export const otherProjects: { title: T; text: T; tools: T }[] = [
  {
    title: { fr: "Classification de signaux ECG", en: "ECG signal classification" },
    text: { fr: "Régression logistique, F1-score de 98 % sur 1 000 battements de test. API et interface web, entraînement et prédiction dans deux conteneurs.", en: "Logistic regression, 98% F1-score on 1,000 test heartbeats. API and web interface, training and prediction in two containers." },
    tools: { fr: "Python, scikit-learn, Flask, Docker Compose", en: "Python, scikit-learn, Flask, Docker Compose" },
  },
  {
    title: { fr: "Dynamique moléculaire d’un électrolyte", en: "Molecular dynamics of an electrolyte" },
    text: { fr: "7 000 atomes, équilibration à 300 K, 40 ps de simulation. Coefficient de diffusion : 1,5 × 10⁻⁵ cm²/s. En binôme.", en: "7,000 atoms, equilibration at 300 K, 40 ps of simulation. Diffusion coefficient: 1.5 × 10⁻⁵ cm²/s. In a pair." },
    tools: { fr: "LAMMPS, Packmol, VMD, Python, Linux", en: "LAMMPS, Packmol, VMD, Python, Linux" },
  },
  {
    title: { fr: "Boulga AI", en: "Boulga AI" },
    text: { fr: "Plateforme de production de documents par IA : choix du modèle selon la tâche et gestion des coûts.", en: "AI document production platform: model chosen by task, cost control." },
    tools: { fr: "OpenRouter, Gemini, tool calling", en: "OpenRouter, Gemini, tool calling" },
  },
  {
    title: { fr: "Excellence opérationnelle, projet intégratif", en: "Operational excellence, integrative project" },
    text: { fr: "Mission en cabinet de six, en compétition, pour un industriel du nucléaire : saturation des ateliers, 3 500 m² à libérer pour 7 machines.", en: "Consulting team of six, in competition, for a nuclear manufacturer: saturated workshops, 3,500 m² to free for 7 machines." },
    tools: { fr: "Diagnostic, proposition commerciale, classeur d’analyse", en: "Diagnosis, commercial proposal, analysis workbook" },
  },
  {
    title: { fr: "Données génomiques du cancer du côlon", en: "Colon cancer genomic data" },
    text: { fr: "Prétraitement, régression logistique et SVM. Évaluation par précision, rappel et matrice de confusion.", en: "Preprocessing, logistic regression and SVM. Evaluated with precision, recall and confusion matrix." },
    tools: { fr: "Python, scikit-learn, Power BI", en: "Python, scikit-learn, Power BI" },
  },
];

export const experience: { place: string; role: T; dates: T; points: TL }[] = [
  {
    place: "TNP Consultants",
    role: { fr: "Consultant junior, Data & IA (césure)", en: "Junior Consultant, Data & AI (gap year)" },
    dates: { fr: "Août 2025 à août 2026", en: "Aug 2025 to Aug 2026" },
    points: {
      fr: ["Système multi-agents pour la cartographie des procédures bancaires", "Ateliers et démonstrations clients, propositions commerciales", "Pipelines ETL : IBM DataStage, Supabase"],
      en: ["Multi-agent system for mapping banking procedures", "Client workshops and demos, commercial proposals", "ETL pipelines: IBM DataStage, Supabase"],
    },
  },
  {
    place: "Aiguebelle",
    role: { fr: "Assistant ingénieur, Data Science", en: "Data Science Engineering Intern" },
    dates: { fr: "Avril à juillet 2025", en: "Apr to Jul 2025" },
    points: {
      fr: ["Modélisation des livraisons, MAPE de 16 %", "Outil en production et KPI pour la direction"],
      en: ["Delivery modelling, 16% MAPE", "Tool in production and KPIs for management"],
    },
  },
  {
    place: "Kertys",
    role: { fr: "Stage d’été, Data Science", en: "Data Science Summer Intern" },
    dates: { fr: "Juillet à août 2024", en: "Jul to Aug 2024" },
    points: {
      fr: ["Recommandation de produits bancaires à partir des transactions (KNN)", "Plateforme de gestion documentaire : Django, API REST, M-Files"],
      en: ["Banking product recommendation from transactions (KNN)", "Document management platform: Django, REST API, M-Files"],
    },
  },
];

export const education: { place: string; dates: string; text: T }[] = [
  { place: "École Centrale de Lyon", dates: "2026-2027", text: { fr: "Dernière année. Informatique (IA, data, DevOps), supply chain et performance de l’entreprise.", en: "Final year. Computer science (AI, data, DevOps), supply chain and business performance." } },
  { place: "École Centrale Casablanca", dates: "2023-2025", text: { fr: "Science des données et digitalisation. Processus stochastiques, statistiques, recherche opérationnelle, EDP.", en: "Data science and digital transformation. Stochastic processes, statistics, operations research, PDEs." } },
  { place: "CPGE Menapln, Ouagadougou", dates: "2021-2023", text: { fr: "Classes préparatoires MPSI/MP.", en: "Preparatory classes in mathematics and physics (MPSI/MP)." } },
];

export const skills: { title: T; text: T }[] = [
  { title: { fr: "Data science", en: "Data science" }, text: { fr: "Python, R, SQL, scikit-learn, XGBoost, PyTorch, Keras, séries temporelles, statistiques", en: "Python, R, SQL, scikit-learn, XGBoost, PyTorch, Keras, time series, statistics" } },
  { title: { fr: "IA générative", en: "Generative AI" }, text: { fr: "Gemini, Claude, OpenAI, Qwen, Mistral, Hugging Face, RAG, LangChain, agents, tool calling, fine-tuning, évaluation", en: "Gemini, Claude, OpenAI, Qwen, Mistral, Hugging Face, RAG, LangChain, agents, tool calling, fine-tuning, evaluation" } },
  { title: { fr: "Développement et déploiement", en: "Development and deployment" }, text: { fr: "FastAPI, Flask, Django, Next.js, Docker, Git, Linux, GCP, AWS", en: "FastAPI, Flask, Django, Next.js, Docker, Git, Linux, GCP, AWS" } },
  { title: { fr: "Data et BI", en: "Data and BI" }, text: { fr: "PostgreSQL, Supabase, Neo4j, IBM DataStage, Power BI, Excel (VBA)", en: "PostgreSQL, Supabase, Neo4j, IBM DataStage, Power BI, Excel (VBA)" } },
];

export const competitions: { title: T; text: T }[] = [
  { title: { fr: "African Fintech Hackathon, 1er prix", en: "African Fintech Hackathon, 1st prize" }, text: { fr: "Paiement sécurisé pour les e-commerçants. Jury Mastercard, mai 2024.", en: "Secure payment for online merchants. Mastercard jury, May 2024." } },
  { title: { fr: "Strategy Consulting Hackathon", en: "Strategy Consulting Hackathon" }, text: { fr: "Gestion immobilière : solution numérique et business plan. Jury BCG, janvier 2024.", en: "Property management: digital solution and business plan. BCG jury, January 2024." } },
  { title: { fr: "UNLEASH Hack Morocco", en: "UNLEASH Hack Morocco" }, text: { fr: "Irrigation intelligente : algorithme et tableau de bord. Janvier 2025.", en: "Smart irrigation: algorithm and dashboard. January 2025." } },
  { title: { fr: "L’Oréal Brandstorm", en: "L’Oréal Brandstorm" }, text: { fr: "Participation, 2025.", en: "Participant, 2025." } },
];

export const certificates: TL = {
  fr: ["IBM Data Science", "IBM Data Analyst", "Google Project Management", "Français (DALF C1), anglais (C1)"],
  en: ["IBM Data Science", "IBM Data Analyst", "Google Project Management", "French (DALF C1), English (C1)"],
};

export type Lens = { title: T; intro: T; work: Slug[]; cv: T };

const cv = (fr: string, en: string): T => ({ fr: `/cv/${fr}.pdf`, en: `/cv/${en}.pdf` });

export const general: Lens = {
  title: { fr: "Data Scientist · Intelligence artificielle", en: "Data Scientist · Artificial Intelligence" },
  intro: {
    fr: "Un an de conseil Data & IA dans la banque, des modèles mis en production dans l’industrie. En dernière année à Centrale Lyon.",
    en: "One year of Data & AI consulting in banking, models in production in manufacturing. Final year at Centrale Lyon.",
  },
  work: ["aiguebelle", "processmate", "bearings", "open-banking", "goldratt"],
  cv: cv("CV-Aymar-Ouedraogo", "Resume-Aymar-Ouedraogo"),
};

/** Same facts, another order and another CV. One address per type of application. */
export const lenses: Record<string, Lens> = {
  ai: {
    title: { fr: "Data Scientist · IA agentique", en: "Data Scientist · Agentic AI" },
    intro: {
      fr: "Systèmes multi-agents, LLM et évaluation : un an de projets IA dans la banque chez TNP. En dernière année à Centrale Lyon.",
      en: "Multi-agent systems, LLMs and evaluation: one year of AI projects in banking at TNP. Final year at Centrale Lyon.",
    },
    work: ["processmate", "bearings", "aiguebelle", "open-banking", "goldratt"],
    cv: general.cv,
  },
  finance: {
    title: { fr: "Data Scientist · Banque et finance", en: "Data Scientist · Quantitative Methods" },
    intro: {
      fr: "Statistiques, processus stochastiques et séries temporelles, avec un an de conseil dans la banque. En dernière année à Centrale Lyon.",
      en: "Statistics, stochastic processes and time series, with one year of consulting in banking. Final year at Centrale Lyon.",
    },
    work: ["aiguebelle", "open-banking", "processmate", "goldratt", "bearings"],
    cv: cv("CV-Aymar-Ouedraogo-Finance", "Resume-Aymar-Ouedraogo-Quantitative"),
  },
  "supply-chain": {
    title: { fr: "Data & IA · Supply chain", en: "Data & AI · Supply Chain" },
    intro: {
      fr: "Modélisation des livraisons, simulation de flux et maintenance prédictive. En dernière année à Centrale Lyon, métier supply chain.",
      en: "Delivery modelling, flow simulation and predictive maintenance. Final year at Centrale Lyon, supply chain track.",
    },
    work: ["aiguebelle", "goldratt", "bearings", "processmate", "open-banking"],
    cv: cv("CV-Aymar-Ouedraogo-Supply-Chain", "Resume-Aymar-Ouedraogo-Supply-Chain"),
  },
  conseil: {
    title: { fr: "Consultant · Data & IA", en: "Consultant · Data & AI" },
    intro: {
      fr: "Un an chez TNP : benchmarks, ateliers avec des directeurs de banque, solutions IA livrées. En dernière année à Centrale Lyon.",
      en: "One year at TNP: benchmarks, workshops with bank directors, AI solutions delivered. Final year at Centrale Lyon.",
    },
    work: ["processmate", "open-banking", "aiguebelle", "goldratt", "bearings"],
    cv: cv("CV-Aymar-Ouedraogo-Conseil", "Resume-Aymar-Ouedraogo-Consulting"),
  },
};

export const ui = {
  projects: { fr: "Projets", en: "Projects" },
  experience: { fr: "Expérience", en: "Experience" },
  contact: { fr: "Contact", en: "Contact" },
  others: { fr: "Autres projets", en: "Other projects" },
  education: { fr: "Formation", en: "Education" },
  skills: { fr: "Compétences", en: "Skills" },
  competitions: { fr: "Compétitions", en: "Competitions" },
  certificates: { fr: "Certificats et langues", en: "Certificates and languages" },
  cv: { fr: "CV (PDF)", en: "CV (PDF)" },
  detail: { fr: "Voir le détail", en: "See the details" },
  next: { fr: "Projet suivant", en: "Next project" },
  availability: { fr: "Stage de fin d’études de 6 mois, à partir d’avril 2027.", en: "Six-month final-year internship, from April 2027." },
} satisfies Record<string, T>;
