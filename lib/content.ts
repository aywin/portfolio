import type { Lang } from "./site";

/** Every text exists in both languages, side by side. */
type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

export type Slug = "aiguebelle" | "processmate" | "bearings" | "open-banking" | "goldratt" | "climate";

export type Project = {
  slug: Slug;
  /** Label of the demo tab. */
  tab: T;
  client: string;
  title: T;
  /** Two sentences for the card on the home page. */
  text: T;
  tags: TL;
  context: T;
  goal: T;
  /** Measured facts, shown as tiles. */
  facts?: { value: T; label: T }[];
  tools: T;
  /** Extra sections shown on the project page only. No sections means no page. */
  detail?: { title: T; items: TL }[];
};

export const projects: Record<Slug, Project> = {
  aiguebelle: {
    slug: "aiguebelle",
    tab: { fr: "Livraisons", en: "Deliveries" },
    client: "Aiguebelle",
    title: { fr: "Modélisation des livraisons de chocolat", en: "Modelling chocolate deliveries" },
    text: {
      fr: "Lissage exponentiel, régression, Random Forest et XGBoost comparés sur les livraisons de 2021 à 2025. La direction dispose d’une application web, d’un lien avec Excel et d’indicateurs de volumes et de coûts.",
      en: "Exponential smoothing, regression, Random Forest and XGBoost compared on deliveries from 2021 to 2025. Management gets a web application, a link with Excel, and indicators on volumes and costs.",
    },
    tags: { fr: ["En production", "Séries temporelles", "Machine learning"], en: ["In production", "Time series", "Machine learning"] },
    context: { fr: "Aiguebelle, industrie agroalimentaire. Stage, avril à juillet 2025", en: "Aiguebelle, food manufacturing. Internship, April to July 2025" },
    goal: { fr: "Modéliser les livraisons pour appuyer les décisions de la direction.", en: "Model deliveries to support management decisions." },
    facts: [
      { value: { fr: "16 %", en: "16%" }, label: { fr: "MAPE sur le jeu de test", en: "MAPE on the test set" } },
      { value: { fr: "2021-2025", en: "2021-2025" }, label: { fr: "données de livraison", en: "delivery data" } },
    ],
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
    tab: { fr: "Processus bancaires", en: "Banking processes" },
    client: "TNP Consultants",
    title: { fr: "Automatiser la formalisation des processus bancaires", en: "Automating the documentation of banking processes" },
    text: {
      fr: "Système multi-agents conçu et déployé en interne chez TNP : extraction de l’information, analyse réglementaire et modélisation en BPMN, avec contrôles automatiques et validation humaine.",
      en: "Multi-agent system designed and deployed internally at TNP: information extraction, regulatory analysis and BPMN modelling, with automatic checks and human validation.",
    },
    tags: { fr: ["IA agentique", "LLM", "Évaluation"], en: ["Agentic AI", "LLM", "Evaluation"] },
    context: { fr: "ProcessMate, TNP Consultants. Année de césure, août 2025 à août 2026", en: "ProcessMate, TNP Consultants. Gap year, August 2025 to August 2026" },
    goal: { fr: "Accélérer la formalisation des procédures bancaires en gardant la conformité.", en: "Speed up the documentation of banking procedures while keeping compliance." },
    facts: [
      { value: { fr: "85 %", en: "85%" }, label: { fr: "de précision", en: "precision" } },
      { value: { fr: "≈ 90 %", en: "≈ 90%" }, label: { fr: "de rappel", en: "recall" } },
      { value: { fr: "10", en: "10" }, label: { fr: "procédures de référence", en: "reference procedures" } },
    ],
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
    tab: { fr: "Roulement", en: "Bearing" },
    client: "SIANA",
    title: { fr: "Reconnaître le défaut d’un roulement de train à son signal", en: "Recognising a train bearing fault from its signal" },
    text: {
      fr: "Des données réelles sur cinq états, du roulement sain au défaut combiné. Traitement du signal, puis modèles SVM et CNN entraînés et comparés, dans une équipe de cinq.",
      en: "Real data on five states, from a healthy bearing to a combined fault. Signal processing, then SVM and CNN models trained and compared, in a team of five.",
    },
    tags: { fr: ["Recherche", "Traitement du signal", "Deep learning"], en: ["Research", "Signal processing", "Deep learning"] },
    context: { fr: "Projet de recherche avec SIANA, équipe de cinq. Septembre 2024 à janvier 2025", en: "Research project with SIANA, team of five. September 2024 to January 2025" },
    goal: { fr: "Détecter un défaut et identifier son type à partir des signaux de capteurs.", en: "Detect a fault and identify its type from sensor signals." },
    facts: [
      { value: { fr: "5", en: "5" }, label: { fr: "états de roulement", en: "bearing states" } },
      { value: { fr: "2", en: "2" }, label: { fr: "modèles comparés, SVM et CNN", en: "models compared, SVM and CNN" } },
    ],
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
    tab: { fr: "Open Banking", en: "Open Banking" },
    client: "Attijariwafa Bank",
    title: { fr: "Quelle place pour Attijariwafa Bank dans l’Open Banking ?", en: "What place for Attijariwafa Bank in Open Banking?" },
    text: {
      fr: "Benchmark des États-Unis et de l’Union européenne, marché et réglementation au Maroc, sondage auprès d’étudiants. La stratégie a été soutenue devant des professionnels de la banque.",
      en: "Benchmark of the United States and the European Union, market and regulation in Morocco, survey of students. The strategy was defended before banking professionals.",
    },
    tags: { fr: ["Stratégie", "Benchmark", "Banque"], en: ["Strategy", "Benchmark", "Banking"] },
    context: { fr: "Projet innovation, Attijariwafa Bank. Novembre 2024 à janvier 2025", en: "Innovation project, Attijariwafa Bank. November 2024 to January 2025" },
    goal: { fr: "Définir comment Attijariwafa Bank peut mieux se positionner, et quels services proposer.", en: "Define how Attijariwafa Bank can position itself better, and which services to offer." },
    tools: { fr: "Benchmark, analyse de marché, réglementation, sondage, pitch", en: "Benchmark, market analysis, regulation, survey, pitch" },
    detail: [
      {
        title: { fr: "Analyse", en: "Analysis" },
        items: {
          fr: ["Benchmark international : États-Unis et Union européenne", "Marché marocain : population et bancarisation", "Réglementation fintech et textes de Bank Al-Maghrib"],
          en: ["International benchmark: United States and European Union", "Moroccan market: population and access to banking", "Fintech regulation and Bank Al-Maghrib texts"],
        },
      },
      {
        title: { fr: "Écoute", en: "Survey" },
        items: { fr: ["Sondage auprès de jeunes étudiants marocains et étrangers"], en: ["Survey of young Moroccan and international students"] },
      },
      {
        title: { fr: "Proposition", en: "Proposal" },
        items: {
          fr: ["Positionnement de la banque et services à proposer", "Stratégie d’intégration de bout en bout", "Soutenance devant des professionnels de la banque et des enseignants-chercheurs"],
          en: ["Positioning of the bank and services to offer", "End-to-end integration strategy", "Defence before banking professionals and researchers"],
        },
      },
    ],
  },

  climate: {
    slug: "climate",
    tab: { fr: "Population et climat", en: "Population and climate" },
    client: "Projet enjeux",
    title: { fr: "Un passage trop étroit peut éteindre une population", en: "A passage too narrow can wipe out a population" },
    text: {
      fr: "Une espèce doit suivre un climat qui se déplace vers le nord. Équation de réaction-diffusion résolue par éléments finis avec FreeFEM, pour deux lois de croissance et trois géométries, puis comparée à un article publié.",
      en: "A species has to follow a climate that moves north. Reaction-diffusion equation solved with finite elements in FreeFEM, for two growth laws and three geometries, then compared with a published article.",
    },
    tags: { fr: ["EDP", "Éléments finis", "Simulation"], en: ["PDE", "Finite elements", "Simulation"] },
    context: { fr: "Projet enjeux, équipe de cinq. Avril 2025", en: "Team project, five students. April 2025" },
    goal: { fr: "Mesurer l’effet d’un passage étroit sur la survie d’une population face au changement climatique.", en: "Measure how a narrow passage affects the survival of a population facing climate change." },
    facts: [
      { value: { fr: "6", en: "6" }, label: { fr: "cas simulés", en: "cases simulated" } },
      { value: { fr: "2 km", en: "2 km" }, label: { fr: "de passage : extinction avec effet Allee", en: "passage: extinction with the Allee effect" } },
    ],
    tools: { fr: "FreeFEM, éléments finis P2, Euler implicite", en: "FreeFEM, P2 finite elements, implicit Euler" },
    detail: [
      {
        title: { fr: "Modèle", en: "Model" },
        items: {
          fr: ["Équation de réaction-diffusion en deux dimensions", "Zone favorable de 30 km qui avance de 2,5 km par an", "Deux croissances : logistique, et avec seuil critique (effet Allee)"],
          en: ["Reaction-diffusion equation in two dimensions", "Favourable zone of 30 km moving 2.5 km a year", "Two growth laws: logistic, and with a critical threshold (Allee effect)"],
        },
      },
      {
        title: { fr: "Calcul", en: "Computation" },
        items: {
          fr: ["Éléments finis P2 et schéma d’Euler semi-implicite sous FreeFEM", "Phase de relaxation, puis 30 ans de simulation", "Trois géométries : rectangle, passage étroit, passage évasé"],
          en: ["P2 finite elements and semi-implicit Euler scheme in FreeFEM", "Relaxation phase, then 30 years of simulation", "Three geometries: rectangle, narrow passage, widening passage"],
        },
      },
      {
        title: { fr: "Résultat", en: "Result" },
        items: {
          fr: ["Croissance logistique : la population franchit le passage et se rétablit", "Effet Allee : extinction avec un passage de 2 km", "Une ouverture progressive suffit à la sauver", "Résultats cohérents avec Roques et al. (2008)"],
          en: ["Logistic growth: the population gets through and recovers", "Allee effect: extinction with a 2 km passage", "A gradual opening is enough to save it", "Results consistent with Roques et al. (2008)"],
        },
      },
    ],
  },

  goldratt: {
    slug: "goldratt",
    tab: { fr: "Jeu de dés", en: "Dice game" },
    client: "Centrale Lyon",
    title: { fr: "Pourquoi une ligne équilibrée prend quand même du retard", en: "Why a balanced line still falls behind" },
    text: {
      fr: "Six postes de même capacité moyenne, et la production attendue n’est pas atteinte. Simulation développée en groupe, présentée à des partenaires lors d’une journée supply chain.",
      en: "Six stations with the same average capacity, and output still falls short. Simulation developed as a group and presented to partners at a supply chain day.",
    },
    tags: { fr: ["Simulation", "Supply chain", "Théorie des contraintes"], en: ["Simulation", "Supply chain", "Theory of Constraints"] },
    context: { fr: "Théorie des contraintes, Centrale Lyon. Novembre 2026", en: "Theory of Constraints, Centrale Lyon. November 2026" },
    goal: { fr: "Montrer l’effet de la variabilité sur les stocks et le débit d’une ligne.", en: "Show how variability affects stock and throughput on a line." },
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

/** CV style, most recent first: each line is something done, with its purpose or its measure. */
export const experience: { place: string; role: T; dates: T; points: TL; id: string; slug?: Slug }[] = [
  {
    place: "TNP Consultants",
    id: "tnp",
    slug: "processmate",
    role: { fr: "Consultant junior, Data & IA (césure)", en: "Junior Consultant, Data & AI (gap year)" },
    dates: { fr: "Août 2025 à août 2026", en: "Aug 2025 to Aug 2026" },
    points: {
      fr: ["Automatisation de la formalisation des processus bancaires avec un système multi-agents (FastAPI, Next.js, BPMN)", "Extraction de données depuis des sources hétérogènes : documents, PDF, images, code COBOL et WinDev", "Évaluation sur 10 procédures de référence : environ 90 % de rappel, 85 % de précision", "Ateliers et démonstrations devant des directeurs de banque, puis déploiement en interne"],
      en: ["Automated the documentation of banking processes with a multi-agent system (FastAPI, Next.js, BPMN)", "Extracted data from heterogeneous sources: documents, PDFs, images, COBOL and WinDev code", "Evaluated it on 10 reference procedures: about 90% recall, 85% precision", "Ran workshops and demos for bank directors, then deployed the tool internally"],
    },
  },
  {
    place: "Aiguebelle",
    id: "aiguebelle",
    slug: "aiguebelle",
    role: { fr: "Assistant ingénieur, Data Science", en: "Data Science Engineering Intern" },
    dates: { fr: "Avril à juillet 2025", en: "Apr to Jul 2025" },
    points: {
      fr: ["Développement et comparaison de modèles de séries temporelles et de machine learning pour les livraisons de chocolat : MAPE de 16 % sur le jeu de test", "Mise en production : API FastAPI, interface Next.js, base PostgreSQL et lien avec Excel", "Indicateurs de volumes et de coûts pour la direction, sous Power BI et Excel"],
      en: ["Developed and compared time series and machine learning models for chocolate deliveries: 16% MAPE on the test set", "Put it into production: FastAPI, Next.js interface, PostgreSQL database and a link with Excel", "Built volume and cost indicators for management in Power BI and Excel"],
    },
  },
  {
    place: "Kertys",
    id: "kertys",
    role: { fr: "Stage d’été, Data Science", en: "Data Science Summer Intern" },
    dates: { fr: "Juillet à août 2024", en: "Jul to Aug 2024" },
    points: {
      fr: ["Système de recommandation de produits bancaires à partir des transactions des clients (KNN)", "Plateforme de gestion documentaire reliée à M-Files (Django, API REST)"],
      en: ["Built a banking product recommendation system from customer transactions (KNN)", "Built a document management platform connected to M-Files (Django, REST API)"],
    },
  },
];

export const education: { place: string; dates: string; text: T }[] = [
  { place: "École Centrale de Lyon", dates: "2026-2027", text: { fr: "Dernière année. Informatique (IA, data, DevOps), supply chain et performance de l’entreprise.", en: "Final year. Computer science (AI, data, DevOps), supply chain and business performance." } },
  { place: "École Centrale Casablanca", dates: "2023-2025", text: { fr: "Science des données et digitalisation. Processus stochastiques, statistiques, recherche opérationnelle, EDP.", en: "Data science and digital transformation. Stochastic processes, statistics, operations research, PDEs." } },
  { place: "CPGE Menapln, Ouagadougou", dates: "2021-2023", text: { fr: "Classes préparatoires MPSI/MP.", en: "Preparatory classes in mathematics and physics (MPSI/MP)." } },
];

/** What data internships ask for, and where to see it here. */
export const skills: { title: T; tools: T; proof: T; slug?: Slug }[] = [
  {
    title: { fr: "Python, SQL, statistiques", en: "Python, SQL, statistics" },
    tools: { fr: "Pandas, NumPy, scikit-learn, R, PostgreSQL", en: "Pandas, NumPy, scikit-learn, R, PostgreSQL" },
    proof: { fr: "Livraisons Aiguebelle, 2021 à 2025", en: "Aiguebelle deliveries, 2021 to 2025" },
    slug: "aiguebelle",
  },
  {
    title: { fr: "Machine learning et deep learning", en: "Machine learning and deep learning" },
    tools: { fr: "XGBoost, Random Forest, SVM, CNN, PyTorch, Keras", en: "XGBoost, Random Forest, SVM, CNN, PyTorch, Keras" },
    proof: { fr: "Roulements de trains, données réelles", en: "Train bearings, real data" },
    slug: "bearings",
  },
  {
    title: { fr: "LLM et agents, avec évaluation", en: "LLMs and agents, with evaluation" },
    tools: { fr: "Gemini, Claude, OpenAI, Qwen, Mistral, RAG, LangChain, fine-tuning, Hugging Face", en: "Gemini, Claude, OpenAI, Qwen, Mistral, RAG, LangChain, fine-tuning, Hugging Face" },
    proof: { fr: "ProcessMate, 10 procédures de référence", en: "ProcessMate, 10 reference procedures" },
    slug: "processmate",
  },
  {
    title: { fr: "Mise en production", en: "Production" },
    tools: { fr: "FastAPI, Flask, Docker, Next.js, Git, Linux, GCP, AWS", en: "FastAPI, Flask, Docker, Next.js, Git, Linux, GCP, AWS" },
    proof: { fr: "Outil Aiguebelle : API, interface, base", en: "Aiguebelle tool: API, interface, database" },
    slug: "aiguebelle",
  },
  {
    title: { fr: "Restitution au métier", en: "Working with business teams" },
    tools: { fr: "Power BI, Excel (VBA), ateliers, présentations", en: "Power BI, Excel (VBA), workshops, presentations" },
    proof: { fr: "Ateliers TNP avec des directeurs de banque", en: "TNP workshops with bank directors" },
    slug: "processmate",
  },
  {
    title: { fr: "Data engineering", en: "Data engineering" },
    tools: { fr: "IBM DataStage, Supabase, PostgreSQL, Neo4j", en: "IBM DataStage, Supabase, PostgreSQL, Neo4j" },
    proof: { fr: "Pipelines ETL chez TNP", en: "ETL pipelines at TNP" },
  },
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
  title: { fr: "Data Scientist, intelligence artificielle", en: "Data Scientist, artificial intelligence" },
    intro: {
      fr: "Un an d’expérience en conseil data et IA chez TNP : missions pour des banques, systèmes multi-agents pour automatiser la formalisation des processus bancaires. Chez Aiguebelle, modèles de machine learning et de séries temporelles développés et comparés pour les livraisons de chocolat.",
      en: "One year of data and AI consulting at TNP: projects for banks, multi-agent systems to automate the documentation of banking processes. At Aiguebelle, machine learning and time series models developed and compared for chocolate deliveries.",
    },
  work: ["aiguebelle", "processmate", "bearings", "open-banking"],
  cv: cv("CV-Aymar-Ouedraogo", "Resume-Aymar-Ouedraogo"),
};

/** Same facts, another order and another CV. One address per type of application. */
export const lenses: Record<string, Lens> = {
  ai: {
    title: { fr: "Data Scientist, IA agentique", en: "Data Scientist, Agentic AI" },
    intro: {
      fr: "Un an d’expérience en conseil data et IA chez TNP : missions pour des banques, systèmes multi-agents pour automatiser la formalisation des processus bancaires. Chez Aiguebelle, modèles de machine learning et de séries temporelles développés et comparés pour les livraisons de chocolat.",
      en: "One year of data and AI consulting at TNP: projects for banks, multi-agent systems to automate the documentation of banking processes. At Aiguebelle, machine learning and time series models developed and compared for chocolate deliveries.",
    },
    work: ["processmate", "aiguebelle", "bearings", "open-banking"],
    cv: general.cv,
  },
  finance: {
    title: { fr: "Data Scientist, banque et finance", en: "Data Scientist, quantitative methods" },
    intro: {
      fr: "Un an d’expérience en conseil data et IA chez TNP : missions pour des banques, systèmes multi-agents pour automatiser la formalisation des processus bancaires. Chez Aiguebelle, modèles de machine learning et de séries temporelles développés et comparés pour les livraisons de chocolat. Formation en processus stochastiques, statistiques et EDP.",
      en: "One year of data and AI consulting at TNP: projects for banks, multi-agent systems to automate the documentation of banking processes. At Aiguebelle, machine learning and time series models developed and compared for chocolate deliveries. Training in stochastic processes, statistics and PDEs.",
    },
    work: ["aiguebelle", "processmate", "open-banking", "bearings"],
    cv: cv("CV-Aymar-Ouedraogo-Finance", "Resume-Aymar-Ouedraogo-Quantitative"),
  },
  "supply-chain": {
    title: { fr: "Data & IA, supply chain", en: "Data & AI, supply chain" },
    intro: {
      fr: "Chez Aiguebelle, modèles de machine learning et de séries temporelles développés et comparés pour les livraisons de chocolat. Un an d’expérience en conseil data et IA chez TNP : missions pour des banques, systèmes multi-agents pour automatiser la formalisation des processus bancaires.",
      en: "At Aiguebelle, machine learning and time series models developed and compared for chocolate deliveries. One year of data and AI consulting at TNP: projects for banks, multi-agent systems to automate the documentation of banking processes.",
    },
    work: ["aiguebelle", "goldratt", "bearings", "processmate"],
    cv: cv("CV-Aymar-Ouedraogo-Supply-Chain", "Resume-Aymar-Ouedraogo-Supply-Chain"),
  },
  conseil: {
    title: { fr: "Consultant, Data & IA", en: "Consultant, Data & AI" },
    intro: {
      fr: "Un an d’expérience en conseil data et IA chez TNP : missions pour des banques, ateliers avec des directeurs, propositions commerciales, et systèmes multi-agents pour automatiser la formalisation des processus bancaires. Chez Aiguebelle, modèles de machine learning et de séries temporelles développés et comparés pour les livraisons de chocolat.",
      en: "One year of data and AI consulting at TNP: projects for banks, workshops with directors, commercial proposals, and multi-agent systems to automate the documentation of banking processes. At Aiguebelle, machine learning and time series models developed and compared for chocolate deliveries.",
    },
    work: ["processmate", "open-banking", "aiguebelle", "goldratt"],
    cv: cv("CV-Aymar-Ouedraogo-Conseil", "Resume-Aymar-Ouedraogo-Consulting"),
  },
};

/** The career band on the home page. Months count from September 2023. */
type Step = { kind: "school" | "gap" | "job" | "next"; place: string; placeEn?: string; length?: T; from: number; to: number; when: T; text: T; id?: string; label?: number; width?: string };
export const timeline: Step[] = [
  { kind: "school", place: "Centrale Casablanca", from: 0, to: 23, when: { fr: "Sept. 2023 à 2025", en: "Sept 2023 to 2025" }, text: { fr: "", en: "" } },
  { kind: "gap", place: "Année de césure", placeEn: "Gap year", from: 23, to: 36, when: { fr: "Août 2025 à août 2026", en: "Aug 2025 to Aug 2026" }, text: { fr: "chez TNP", en: "at TNP" } },
  { kind: "school", place: "Centrale Lyon", from: 36, to: 48, when: { fr: "Dès sept. 2026", en: "Sept 2026" }, text: { fr: "", en: "" } },
  { kind: "job", place: "Kertys", id: "kertys", from: 10, to: 12, width: "12rem", when: { fr: "Juillet à août 2024", en: "Jul to Aug 2024" }, text: { fr: "Recommandation de produits bancaires", en: "Banking product recommendation" } },
  { kind: "job", place: "Aiguebelle", id: "aiguebelle", from: 19, to: 23, length: { fr: "4 mois", en: "4 months" }, width: "12.5rem", when: { fr: "Avril à juillet 2025", en: "Apr to Jul 2025" }, text: { fr: "Modèles de livraison en production", en: "Delivery models in production" } },
  { kind: "job", place: "TNP Consultants", id: "tnp", from: 23, to: 36, length: { fr: "1 an", en: "1 year" }, label: 29, width: "17rem", when: { fr: "Août 2025 à août 2026", en: "Aug 2025 to Aug 2026" }, text: { fr: "Conseil data et IA pour des banques, système multi-agents", en: "Data and AI consulting for banks, multi-agent system" } },
  { kind: "next", place: "Vous ?", from: 43, to: 49, when: { fr: "Dès avril 2027", en: "From April 2027" }, text: { fr: "Stage de 6 mois", en: "6-month internship" } },
];

export const ui = {
  path: { fr: "Parcours", en: "Career path" },
  write: { fr: "Me contacter", en: "Contact me" },
  projects: { fr: "Projets", en: "Projects" },
  experience: { fr: "Expérience", en: "Experience" },
  contact: { fr: "Contact", en: "Contact" },
  see: { fr: "Voir le projet", en: "See the project" },
  tools: { fr: "Outils", en: "Tools" },
  education: { fr: "Formation", en: "Education" },
  skills: { fr: "Compétences", en: "Skills" },
  competitions: { fr: "Compétitions", en: "Competitions" },
  certificates: { fr: "Certificats et langues", en: "Certificates and languages" },
  cv: { fr: "Télécharger le CV", en: "Download CV" },
  next: { fr: "Projet suivant", en: "Next project" },
  talk: { fr: "Stage de fin d’études, 6 mois dès avril 2027", en: "Final-year internship, 6 months from April 2027" },
} satisfies Record<string, T>;
