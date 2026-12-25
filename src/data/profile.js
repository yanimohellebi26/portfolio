/*
 * Facts shown across the site, in both languages. They follow the PDF résumé
 * (Portfolio-Profil/cv/cv.tex): when one changes, change the other.
 * Texts are typed plainly; apostrophes and French spacing are fixed at display (src/i18n.js).
 */

export const SITE_URL = "https://www.yanimohellebi.tech";

export const links = {
  email: "yanimohellebi@gmail.com",
  github: "https://github.com/yanimohellebi26",
  githubHandle: "yanimohellebi26",
  linkedin: "https://www.linkedin.com/in/yani-m/",
  linkedinHandle: "in/yani-m",
};

export const person = {
  name: "Yani Mohellebi",
  role: { fr: "Ingénieur IA", en: "AI engineer" },
  location: { fr: "Paris et Lyon", en: "Paris and Lyon, France" },
  // The line under the name.
  tagline: {
    fr: "Ingénieur IA. Je construis des agents LLM et je mesure ce qu'ils valent.",
    en: "AI engineer. I build LLM agents and measure how well they work.",
  },
  // One paragraph for search engines, link previews and the site assistant.
  intro: {
    fr: "Ingénieur R&D IA en alternance chez Siemens Digital Industries Software à Lyon et étudiant en master 2 IASD à l'Université Paris Dauphine-PSL. Agents LLM, RAG, évaluation et explicabilité sur graphes. Disponible en septembre 2027.",
    en: "Apprentice AI R&D engineer at Siemens Digital Industries Software in Lyon and Master 2 IASD student at Université Paris Dauphine-PSL. LLM agents, RAG, evaluation and explainability on graphs. Available from September 2027.",
  },
  availability: {
    fr: "Disponible en septembre 2027 pour un CDI, un graduate programme ou une thèse.",
    en: "Available from September 2027 for a permanent position, a graduate programme or a PhD.",
  },
  bio: {
    fr: "Depuis octobre 2025, je travaille chez Siemens Digital Industries Software à Lyon, dans l'équipe Simcenter AI Services, en alternance avec mon master. Je termine le master 2 IASD de Paris Dauphine-PSL en septembre 2027.",
    en: "Since October 2025 I have worked at Siemens Digital Industries Software in Lyon, in the Simcenter AI Services team, alongside my master's. I finish the IASD master's at Paris Dauphine-PSL in September 2027.",
  },
  researchLine: {
    fr: "Je travaille sur deux sujets : l'explicabilité de l'apprentissage sur graphes et les systèmes multi-agents LLM. Je cherche aussi une thèse, CIFRE comprise, à partir de septembre 2027.",
    en: "I work on two subjects: explainability of machine learning on graphs, and multi-agent LLM systems. I am also looking for a PhD, industry-funded ones included, from September 2027.",
  },
  // Shown as the last line of the summary on the home page, the date highlighted.
  availabilityRow: {
    label: { fr: "Disponibilité", en: "Availability" },
    when: { fr: "Septembre 2027", en: "September 2027" },
    rest: {
      fr: ", pour un CDI, un graduate programme ou une thèse.",
      en: ", for a permanent position, a graduate programme or a PhD.",
    },
  },
  contactLine: {
    fr: "Pour un poste, une thèse ou une question sur un projet, écrivez-moi. Je réponds en français ou en anglais.",
    en: "For a position, a PhD or a question about a project, write to me. I answer in French or English.",
  },
  // The three lines under the tagline, read like the header of a résumé.
  summary: [
    {
      label: { fr: "Poste", en: "Role" },
      text: {
        fr: "Ingénieur R&D IA en alternance chez Siemens Digital Industries Software, à Lyon. Développeur principal de la chaîne de revue d'AI GitLab Reviewer, qui relit les merge requests de 14 équipes de développement.",
        en: "Apprentice AI R&D engineer at Siemens Digital Industries Software in Lyon. Lead developer of the review pipeline in AI GitLab Reviewer, the merge-request reviewer used by 14 development teams.",
      },
    },
    {
      label: { fr: "Formation", en: "Education" },
      text: {
        fr: "Master 2 IASD, Université Paris Dauphine-PSL, avec Mines Paris-PSL et l'ENS-PSL. Classé 1er de ma promotion de master 1.",
        en: "Master 2 IASD at Université Paris Dauphine-PSL, with Mines Paris-PSL and ENS-PSL. Ranked 1st of my Master 1 cohort.",
      },
    },
    {
      label: { fr: "Recherche", en: "Research" },
      text: {
        fr: "Explicabilité de l'apprentissage sur graphes et systèmes multi-agents LLM.",
        en: "Explainability of machine learning on graphs, and multi-agent LLM systems.",
      },
    },
  ],
};

/*
 * My manager at Siemens agreed in December 2026 to these points being published. The repository
 * is public: no internal URL, ticket number, colleague's name, registration ID or team code goes
 * here, not even in a comment or a test. Every claim comes from ~/Projets/siemens-projects-2026.md.
 * The same sentences are in the résumé (cv/cv.tex): change both together.
 */
const siemensPoints = [
  {
    fr: "Développeur principal de la chaîne de revue d'**AI GitLab Reviewer**, qui relit les merge requests de **14 équipes de développement**. Refonte sous LangGraph autour d'agents spécialisés : plusieurs relectures indépendantes de chaque modification, un vote par consensus qui garde les constats solides, et un modèle plus puissant qui vérifie les cas douteux.",
    en: "Lead developer of the review pipeline in **AI GitLab Reviewer**, the merge-request reviewer used by **14 development teams**. Rebuilt it in LangGraph around specialist agents: each change gets independent review passes, a consensus vote keeps the findings that hold, and a stronger model verifies the uncertain ones.",
  },
  {
    fr: "Écriture de l'essentiel du serveur MCP GitLab de l'équipe, qui donne aux agents le vrai code autour d'une modification, et du banc d'évaluation hors ligne du relecteur (précision, rappel, taux d'hallucination).",
    en: "Wrote most of the team's GitLab MCP server, whose code-search and file-reading tools give the agents the real code around a change, and the offline benchmark that measures the reviewer's precision, recall and hallucination rate.",
  },
  {
    fr: "Seul développeur de **Team Agent**, qui répond aux questions sur les réunions, tickets, documents et code de l'équipe, sources à l'appui, avec une précision de 89 % sur un jeu de test. Collecte des tickets, pages, transcriptions de réunion et documents, organisés en une archive expurgée et indexée où les agents de **RAG agentique** trouvent l'information avec le moins de latence et de tokens possible (chat web, serveur MCP).",
    en: "Sole developer of **Team Agent**, an assistant that answers questions on the team's meetings, tickets, documents and code, citing its sources, with 89% precision on a test set. Collected the tickets, pages, meeting transcripts and documents and organised them into a redacted, indexed archive where the **agentic RAG** agents find what they need with as little latency and as few tokens as possible; served as a web chat and MCP server.",
  },
  {
    fr: "Développement du **bot de support** du produit d'agents IA de l'équipe, qui sert **plus de 3 000 utilisateurs** dans deux canaux Teams : il répond à partir d'une base de connaissances (cas passés, tickets, documentation), juge quand une réponse est attendue et tient la liste des fils qui attendent encore un humain.",
    en: "Built the **support bot** of the team's AI agent product, which serves **more than 3,000 users** in two Teams channels: it answers from a knowledge base of past cases, tickets and documentation, judges when a reply is expected and tracks the threads still waiting for a human.",
  },
  {
    fr: "**Serveur MCP Microsoft 365** (mail, agenda, Teams et OneDrive via Microsoft Graph, en accès délégué) et première demande d'accès de l'équipe à ces données : applications Entra ID en OAuth avec PKCE, revues AI Act, données personnelles, cybersécurité et contrôle export, puis guide interne pour les équipes suivantes.",
    en: "Built a **Microsoft 365 MCP server** (mail, calendar, Teams and OneDrive through Microsoft Graph, delegated access only) and prepared the team's first request to read that data: Entra ID apps with OAuth and PKCE, EU AI Act, privacy, cybersecurity and export-control reviews, and an internal guide for the teams that follow.",
  },
];

export const experience = [
  {
    id: "siemens",
    current: true,
    title: { fr: "Ingénieur R&D IA (alternance)", en: "AI R&D engineer (apprenticeship)" },
    org: "Siemens Digital Industries Software",
    place: { fr: "Lyon", en: "Lyon, France" },
    when: { fr: "oct. 2025 – sept. 2027", en: "Oct 2025 – Sep 2027" },
    // The home page's short version: words taken from the points below, nothing they do not say.
    brief: {
      fr: "Développeur principal de la chaîne de revue d'**AI GitLab Reviewer**, qui relit les merge requests de **14 équipes de développement**. Seul développeur de **Team Agent** (RAG agentique). Développement d'un **bot de support** et d'un **serveur MCP Microsoft 365**.",
      en: "Lead developer of the review pipeline in **AI GitLab Reviewer**, the merge-request reviewer used by **14 development teams**. Sole developer of **Team Agent** (agentic RAG). Built a **support bot** and a **Microsoft 365 MCP server**.",
    },
    points: siemensPoints,
    stack: ["TypeScript", "Python", "LangGraph", "MCP", "Azure OpenAI", "Codex CLI", "FastAPI", "Docker", "GitLab CI"],
  },
  {
    id: "le2i",
    title: { fr: "Stagiaire de recherche, IA et vision 3D", en: "Research intern, AI and 3D computer vision" },
    org: { fr: "Laboratoire LE2I, Université de Bourgogne", en: "LE2I lab, Université de Bourgogne" },
    place: { fr: "Dijon", en: "Dijon, France" },
    when: { fr: "juin – août 2025", en: "Jun – Aug 2025" },
    points: [
      {
        fr: "Segmentation sémantique point par point de relevés LiDAR de Paris et de Lille (Paris-Lille-3D) avec PointNet++ : écriture de la chaîne qui lit les scans, les découpe en blocs, puis entraîne et évalue le modèle.",
        en: "Per-point semantic segmentation of urban LiDAR scans of Paris and Lille (Paris-Lille-3D) with PointNet++: wrote the pipeline that parses the scans, cuts them into blocks, then trains and evaluates the model.",
      },
      {
        fr: "Maisons 3D étiquetées générées avec l'API Python de Blender pour entraîner PointNet++ (murs, toits, portes, fenêtres).",
        en: "Generated labelled 3D houses with Blender's Python API to train PointNet++ on walls, roofs, doors and windows.",
      },
    ],
    stack: ["Python", "PyTorch", "PointNet++", "Blender"],
    project: "point-cloud-3d",
  },
];

export const education = [
  {
    id: "m2",
    title: {
      fr: "Master 2 IASD (Intelligence Artificielle, Systèmes, Données)",
      en: "Master 2 IASD (Artificial Intelligence, Systems, Data)",
    },
    org: "Université Paris Dauphine-PSL",
    when: "2026 – 2027",
    text: {
      fr: "Programme commun de PSL avec Mines Paris-PSL et l'ENS-PSL, en alternance. Cours : Deep Learning, Reinforcement Learning, Generative AI, NLP, Computer Vision, Optimization for ML, Agentic AI, Large-Scale ML.",
      en: "Joint PSL programme with Mines Paris-PSL and ENS-PSL, apprenticeship track. Coursework: Deep Learning, Reinforcement Learning, Generative AI, NLP, Computer Vision, Optimization for ML, Agentic AI, Large-Scale ML.",
    },
  },
  {
    id: "m1",
    title: {
      fr: "Master 1 Informatique, parcours Bases de données et IA",
      en: "Master 1 Computer Science, Databases and AI track",
    },
    org: "Université de Bourgogne Europe",
    when: "2025 – 2026",
    text: {
      fr: "**Classé 1er de la promotion.** En alternance ; cours d'IA, de bases de données, de systèmes distribués et de cloud.",
      en: "**Ranked 1st in the cohort.** Apprenticeship track; coursework in AI, database systems, distributed systems and cloud.",
    },
  },
  {
    id: "licence",
    title: { fr: "Licence Informatique", en: "Bachelor's in Computer Science" },
    org: "Université de Bourgogne",
    when: "2022 – 2025",
    text: { fr: "DEUG mention Bien en 2024.", en: "DEUG with honours in 2024." },
  },
];

/* Each group names the project cards (ids of src/data/projects.js) where the skills can be checked. */
export const skills = [
  {
    id: "llm",
    title: { fr: "LLM et agents", en: "LLM and agents" },
    items: {
      fr: "LangGraph, LangChain, serveurs MCP, RAG agentique, recherche hybride et re-ranking, évaluation (précision, rappel, juges LLM), Langfuse, Azure OpenAI, LiteLLM",
      en: "LangGraph, LangChain, MCP servers, agentic RAG, hybrid search and re-ranking, evaluation (precision, recall, LLM judges), Langfuse, Azure OpenAI, LiteLLM",
    },
    proof: ["hemicycle-12", "course-assistant-m1", "aiguilleur", "verified-cypher", "cine-agent"],
  },
  {
    id: "ml",
    title: { fr: "Machine learning", en: "Machine learning" },
    items: {
      fr: "PyTorch, scikit-learn, réseaux de neurones sur graphes (R-GCN, LightGCN), explicabilité, nuages de points 3D (PointNet++)",
      en: "PyTorch, scikit-learn, graph neural networks (R-GCN, LightGCN), explainability, 3D point clouds (PointNet++)",
    },
    proof: ["xai-graph", "topk-smoothing", "point-cloud-3d", "spam"],
  },
  {
    id: "data",
    title: { fr: "Web et données", en: "Web and data" },
    items: {
      fr: "FastAPI, React, Next.js, PostgreSQL, Supabase, Cassandra, Redis, Neo4j (Cypher, GDS), Qdrant, ChromaDB",
      en: "FastAPI, React, Next.js, PostgreSQL, Supabase, Cassandra, Redis, Neo4j (Cypher, GDS), Qdrant, ChromaDB",
    },
    proof: ["aiguilleur", "lyon", "ais", "serie"],
  },
  {
    id: "eng",
    title: { fr: "Langages et outils", en: "Languages and tooling" },
    items: {
      fr: "Python, TypeScript, SQL, Java, C/C++ ; Git, Docker, GitLab CI/CD, GitHub Actions, pytest, Vitest, Linux, Microsoft Graph, Entra ID (OAuth 2.0)",
      en: "Python, TypeScript, SQL, Java, C/C++; Git, Docker, GitLab CI/CD, GitHub Actions, pytest, Vitest, Linux, Microsoft Graph, Entra ID (OAuth 2.0)",
    },
    proof: ["shield", "ais", "portfolio"],
  },
];

/* Shown on the résumé page: month of the last `make site` in ../cv. */
export const cvUpdated = { fr: "décembre 2026", en: "December 2026" };

export const spoken = {
  fr: "français (bilingue), anglais (courant), arabe (langue maternelle).",
  en: "French (bilingual), English (fluent), Arabic (native).",
};

export const engagements = [
  {
    id: "hackathon",
    when: "2026",
    text: {
      fr: "Mistral Hackathon 2026 : prototype de jeu de rôle dont le maître du jeu et les personnages sont des agents Mistral.",
      en: "Mistral Hackathon 2026: prototype of a role-playing game whose game master and characters are Mistral agents.",
    },
    project: "hackathon",
  },
  {
    id: "cfvu",
    text: {
      fr: "Élu étudiant à la Commission de la formation et de la vie universitaire (CFVU) de l'Université de Bourgogne.",
      en: "Elected student representative on the education and student life committee (CFVU) of Université de Bourgogne.",
    },
  },
  {
    id: "entrep",
    when: "2022 – 2023",
    text: {
      fr: "Responsable technique d'un projet de start-up étudiante sur le recyclage de vêtements (Les Entrep' Bourgogne).",
      en: "Tech lead of a student start-up project on clothing recycling (Les Entrep' Bourgogne).",
    },
  },
  {
    id: "agorae",
    text: {
      fr: "Bénévole à l'AGORAé, une épicerie solidaire étudiante.",
      en: "Volunteer at AGORAé, a solidarity grocery for students.",
    },
  },
  {
    id: "ctf",
    text: {
      fr: "Joueur de CTF avec le club PolyBreach.",
      en: "CTF player with the PolyBreach club.",
    },
  },
];

/* The two subjects, each with the works (ids of `research` below) that belong to it. */
export const researchThemes = [
  {
    id: "graphs",
    works: ["whypath", "xai"],
    title: { fr: "Explicabilité de l'apprentissage sur graphes", en: "Explainability of machine learning on graphs" },
    short: { fr: "Explicabilité sur graphes", en: "Explainability on graphs" },
    text: {
      fr: "Quand un modèle prédit un lien dans un graphe, quels chemins justifient vraiment la prédiction ? Je cherche des explications que le modèle lui-même confirme : sans elles la prédiction tombe, avec elles seules elle tient.",
      en: "When a model predicts a link in a graph, which paths really justify the prediction? I look for explanations that the model itself confirms: without them the prediction falls, with them alone it holds.",
    },
  },
  {
    id: "agents",
    works: ["hemicycle", "angry-repro"],
    title: { fr: "Systèmes multi-agents LLM", en: "Multi-agent LLM systems" },
    short: { fr: "Systèmes multi-agents", en: "Multi-agent systems" },
    text: {
      fr: "Que se passe-t-il quand plusieurs modèles de langage débattent et votent ? Dans Hémicycle 12 et la reproduction de 12 Angry Men, je mesure tour par tour si leurs positions convergent ou se polarisent, et qui influence qui.",
      en: "What happens when several language models debate and vote? In Hémicycle 12 and the 12 Angry Men reproduction, I measure round by round whether their positions converge or polarise, and who influences whom.",
    },
  },
];

/*
 * Research work, most recent first. `project` is a card id of src/data/projects.js: its demo,
 * code and report links are reused. `links` ([{ label: { fr, en }, href }]) is for a work
 * without a card.
 */
export const research = [
  {
    id: "whypath",
    title: "WhyPath",
    kind: { fr: "Article en préparation", en: "Paper in preparation" },
    when: "2026",
    text: {
      fr: "Explications de prédictions de liens sur des graphes, vérifiées auprès du modèle : chacune doit être nécessaire et suffisante. Étude sur 3 graphes et 4 prédicteurs, dont R-GCN et LightGCN. Le code (bibliothèque Python, plugin Neo4j, serveur MCP) reste privé jusqu'à la prépublication.",
      en: "Explains link predictions on graphs and verifies with the model that each explanation is necessary and sufficient. Studied on 3 graphs and 4 predictors, including R-GCN and LightGCN. The code (Python library, Neo4j plugin, MCP server) stays private until the preprint.",
    },
    stack: ["PyTorch", "Neo4j GDS", "Java"],
  },
  {
    id: "hemicycle",
    project: "hemicycle-12",
    title: "Hémicycle 12",
    kind: { fr: "Mémoire de recherche en cours", en: "Research thesis in progress" },
    when: "2026",
    text: {
      fr: "12 agents LLM de 7 fournisseurs, ancrés par RAG sur des rapports institutionnels, débattent et votent sur des projets de loi de la présidentielle. Leurs dynamiques d'opinion sont mesurées tour par tour : convergence des opinions, entropie de Shannon, polarisation, graphe d'influence. La même base de code fait débattre des citoyens tirés du recensement INSEE, pour voir ce que les LLM simulent vraiment de l'électorat.",
      en: "12 LLM agents from 7 providers, each grounded by RAG on French institutional reports, debate and vote on presidential bills. Their opinion dynamics are measured round by round: opinion convergence, Shannon entropy, polarisation, influence graph. The same code base has citizens drawn from the INSEE census debate, to see what LLMs really simulate of the electorate.",
    },
    stack: ["Python", "LiteLLM", "RAG", "FastAPI", "D3.js"],
  },
  {
    id: "angry-repro",
    project: "angry-repro",
    title: { fr: "Reproduction computationnelle de 12 Angry Men", en: "Computational reproduction of 12 Angry Men" },
    kind: { fr: "Étude expérimentale multi-agents", en: "Multi-agent experimental study" },
    when: "2026",
    text: {
      fr: "Douze jurés LLM dotés des tempéraments du film de 1957 délibèrent sur un procès pour meurtre, sans jamais nommer le film ni dicter les bascules. Sur 10 jurys Gemini 3.5 Flash (12 tours, 1 560 appels), la trajectoire se rapproche du film (DTW 7,6 contre 20,5 pour une référence heuristique, corrélation de Spearman 0,88 sur l'ordre de bascule, contre 0,75 pour la référence), mais aucun jury n'atteint l'unanimité. L'expérience ne sépare pas l'effet de la délibération de ce que le modèle sait déjà du film.",
      en: "Twelve LLM jurors given the temperaments of the 1957 film deliberate a murder trial, without naming the film or scripting switches. Across 10 Gemini 3.5 Flash juries (12 rounds, 1,560 calls), the trajectory moves closer to the film (DTW 7.6 versus 20.5 for a heuristic baseline, Spearman 0.88 on switching order, versus 0.75 for the baseline), though no jury reaches unanimity. The experiment does not separate the effect of the deliberation from what the model already knows about the film.",
    },
    stack: ["Python", "LiteLLM", "Vertex AI", "SciPy", "NetworkX"],
  },
  {
    id: "cypher",
    project: "verified-cypher",
    title: { fr: "Vérifier une requête réécrite par un LLM", en: "Checking a query rewritten by an LLM" },
    kind: { fr: "Étude personnelle, trois pilotes", en: "Personal study, three pilots" },
    when: "2026",
    text: {
      fr: "Un LLM accélère des requêtes Cypher, mais rendre les mêmes lignes sur la base cible ne prouve pas qu'elles sont équivalentes : 44 à 55 % des réécritures fausses passent ce contrôle sur LDBC SNB BI. Des graphes proposés par un modèle et confirmés par l'exécution ont repéré les 18 réécritures fausses réservées au test.",
      en: "An LLM speeds up Cypher queries, but returning the same rows on the target database does not prove they are equivalent: 44 to 55% of the wrong rewrites pass that check on LDBC SNB BI. Graphs proposed by a model and confirmed by execution caught all 18 wrong rewrites held out for the test.",
    },
    stack: ["Neo4j", "Cypher", "Vertex AI", "MCP"],
  },
  {
    id: "xai",
    project: "xai-graph",
    title: { fr: "Peut-on expliquer une prédiction à partir du graphe ?", en: "Can a prediction be explained from the graph itself?" },
    kind: { fr: "Projet de recherche, Paris Dauphine-PSL", en: "Research project, Paris Dauphine-PSL" },
    when: "2026",
    text: {
      fr: "Prédiction de liens sur un graphe Neo4j (MovieLens et TMDB), avec un modèle transparent par chemins et une boîte noire. Les explications sont notées en nécessité, suffisance et stabilité. Résultat principal : leur qualité dépend de la redondance. Sous une trentaine de chemins effectifs entre l'utilisateur et le film, trois chemins expliquent presque tout pour le modèle transparent ; au-delà, presque rien.",
      en: "Link prediction on a Neo4j graph (MovieLens and TMDB), with a transparent path-based model and a black box. Explanations are scored on necessity, sufficiency and stability. Main finding: their quality depends on redundancy. Below about thirty effective paths between user and film, three paths explain almost everything for the transparent model; above, almost nothing.",
    },
    stack: ["Neo4j", "Cypher", "scikit-learn"],
  },
  {
    id: "topk-smoothing",
    project: "topk-smoothing",
    title: { fr: "Lissage stochastique de la perte hinge top-K calibrée", en: "Stochastic smoothing of the top-K calibrated hinge loss" },
    kind: { fr: "Reproduction et ablations (ICML 2022), Master 2 IASD", en: "Reproduction and ablations (ICML 2022), Master 2 IASD" },
    when: "2026",
    text: {
      fr: "Reproduction en PyTorch de Garcin et al. (ICML 2022), avec quatre expériences et un guide d'étude de 56 pages. Les mesures sur DenseNet-BC 40-40 confirment la parcimonie du gradient et le coût constant en K. En précision, avec un ResNet-32, la perte lissée ne bat pas l'entropie croisée : 65,7 % contre 66,7 % de top-5 macro sur CIFAR-100-LT (test, 2 graines). Deux références absentes de l'article font mieux que les deux : LDAM-DRW (68,2 %) et Logit Adjustment (71,0 %).",
      en: "PyTorch reproduction of Garcin et al. (ICML 2022), with four experiments and a 56-page study guide. Measurements on DenseNet-BC 40-40 confirm gradient sparsity and flat cost in K. In accuracy, with a ResNet-32, the smoothed loss does not beat cross-entropy: 65.7% against 66.7% macro top-5 on CIFAR-100-LT (test set, 2 seeds). Two baselines absent from the paper do better than both: LDAM-DRW (68.2%) and Logit Adjustment (71.0%).",
    },
    stack: ["PyTorch", "CUDA", "LaTeX"],
  },
  {
    id: "pointclouds",
    project: "point-cloud-3d",
    title: { fr: "Segmentation de nuages de points 3D", en: "Segmentation of 3D point clouds" },
    kind: { fr: "Stage de recherche, laboratoire LE2I", en: "Research internship, LE2I lab" },
    when: "2025",
    text: {
      fr: "Étiquetage point par point de scènes urbaines (Paris-Lille-3D) et de maisons synthétiques avec PointNet++. Les maisons sont générées avec Blender, ce qui fournit des étiquettes exactes pour les murs, les toits, les portes et les fenêtres.",
      en: "Per-point labelling of urban scenes (Paris-Lille-3D) and synthetic houses with PointNet++. The houses are generated with Blender, which gives exact labels for walls, roofs, doors and windows.",
    },
    stack: ["PyTorch", "PointNet++", "Blender"],
  },
];
