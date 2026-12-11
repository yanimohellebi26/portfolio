/* Project data shared by the Projects page and the Home page. */
/* Real screenshots and figures taken from the repos and live demos. */
/*
 * Links:
 *   ghLink      public repository (must not answer 404 to an anonymous visitor)
 *   privateRepo the repository exists but is private: the card shows a badge
 *               instead of a dead link. When the repo goes public, replace
 *               `privateRepo: true` with its `ghLink`.
 *   demoLink    live demo or video
 *   collabLink  "open an issue" link, only for public repositories
 */
import spamEvalImg from "../Assets/Projects/real/spam-eval.webp";
import bookbotImg from "../Assets/Projects/real/bookbot-demo.webp";
import lyonImg from "../Assets/Projects/real/lyonbynight-demo.webp";
import moviecardImg from "../Assets/Projects/real/moviecard-demo.webp";
import pontifexImg from "../Assets/Projects/real/pontifex-demo.webp";
import shieldImg from "../Assets/Projects/real/shield-table.webp";
import hemicycleImg from "../Assets/Projects/real/hemicycle-12.webp";
import ragM1Img from "../Assets/Projects/real/rag-m1-architecture.webp";
import xaiGraphImg from "../Assets/Projects/real/xai-graph-explication.webp";
import serieImg from "../Assets/Projects/real/serie-screens.webp";
import aisImg from "../Assets/Projects/real/ais-map.webp";
import recoImg from "../Assets/Projects/real/reco-maison-preds.webp";
import cubeImg from "../Assets/Projects/real/seg-cube-3d.webp";
import bucketImg from "../Assets/Projects/real/bucket-sort-perf.webp";
import graphImg from "../Assets/Projects/real/graph-dsatur.webp";
import mindImg from "../Assets/Projects/mind.webp";
import drollImg from "../Assets/Projects/droll.webp";
import cheatImg from "../Assets/Projects/real/cheat-pipeline.webp";
import neutraviewImg from "../Assets/Projects/real/neutraview-demo.webp";
import subsenseImg from "../Assets/Projects/subsense.webp";
import nutrimindImg from "../Assets/Projects/nutrimand.webp";
import rawviewImg from "../Assets/Projects/rawview-gemini.webp";
import ragImg from "../Assets/Projects/real/rag-master1-evaluation.webp";
import segUrbanImg from "../Assets/Projects/reconnaissance-maison.webp";
import ecommerceImg from "../Assets/Projects/ecommerce.webp";
import angryGeoImg from "../Assets/Projects/real/angry-geopol-abc.webp";
import angryReproImg from "../Assets/Projects/angry-men-repro.webp";
import cineAgentImg from "../Assets/Projects/cine-agent.webp";
import legendesImg from "../Assets/Projects/legendes-amazighes.webp";
import linkedinImg from "../Assets/Projects/linkedin-chatbot.webp";
import movieQuotesImg from "../Assets/Projects/movie-quotes.webp";
import hackathonImg from "../Assets/Projects/hackathon-mistral.webp";
import poissonImg from "../Assets/Projects/poisson-opengl.webp";
import question2Img from "../Assets/Projects/question2-ml.webp";
import flowersImg from "../Assets/Projects/flowers.webp";

export const CATEGORIES = [
  { id: "all",       icon: "🔥", en: "All",               fr: "Tous" },
  { id: "featured",  icon: "⭐", en: "Favorites",          fr: "Favoris" },
  { id: "academic",  icon: "🎓", en: "Academic",          fr: "Académique" },
  { id: "deployed",  icon: "🚀", en: "Deployed",          fr: "Déployé" },
  { id: "agentic",   icon: "🤖", en: "Agentic Workflow",  fr: "Agentic Workflow" },
  { id: "ml",        icon: "🧠", en: "ML & Data",         fr: "Machine Learning & Data" },
  { id: "else",      icon: "🎮", en: "Games & Creative",  fr: "Jeux & Créatif" },
];

export const projects = [
  /* ── Agentic AI, LLM & RAG ─────────────────────── */
  {
    id: "angry-geopol",
    imgPath: angryGeoImg,
    category: "agentic",
    featured: true,
    title: {
      en: "12 Angry Agents — Geopolitical Debate Simulator",
      fr: "12 Angry Agents — Simulateur de Débat Géopolitique",
    },
    description: {
      en: "Twelve LLM agents (9 model families, 7 providers via LiteLLM) with geopolitical personas debate in rounds and vote, under a strict Pydantic-validated JSON contract. A 3-layer RAG pipeline (embedding, Qdrant, Cohere rerank) over a frozen corpus grounds one configuration. Convergence, entropy, polarization, flip rate, PageRank influence and Louvain communities stream live over WebSocket to a D3 dashboard. First 12-agent sweep (2 debates per configuration, indicative only): same-model agents converge, mixed models and then RAG make the group more polarized.\n\n**Tech stack:** Python, LiteLLM, Pydantic, FastAPI (REST + WebSocket), PostgreSQL (async SQLAlchemy), Qdrant, Cohere Rerank, NetworkX, D3.js, Docker, pytest, GitHub Actions",
      fr: "Douze agents LLM (9 familles de modèles, 7 fournisseurs via LiteLLM) aux personas géopolitiques débattent par tours et votent, sous un contrat JSON strict validé par Pydantic. Un RAG à 3 couches (embedding, Qdrant, rerank Cohere) sur un corpus figé ancre l'une des configurations. Convergence, entropie, polarisation, taux de revirement, influence (PageRank) et communautés (Louvain) sont diffusés en direct par WebSocket vers un dashboard D3. Première campagne à 12 agents (2 débats par configuration, résultat indicatif) : avec un seul modèle les agents convergent ; avec des modèles différents, puis le RAG, le groupe se polarise.\n\n**Technologies utilisées :** Python, LiteLLM, Pydantic, FastAPI (REST + WebSocket), PostgreSQL (SQLAlchemy async), Qdrant, Cohere Rerank, NetworkX, D3.js, Docker, pytest, GitHub Actions",
    },
    privateRepo: true,
  },
  {
    id: "hemicycle-12",
    imgPath: hemicycleImg,
    category: "agentic",
    featured: true,
    title: {
      en: "Hémicycle 12 — Multi-Agent Simulation of French Political Deliberation",
      fr: "Hémicycle 12 — Simulation multi-agents de délibération politique française",
    },
    description: {
      en: "12 AI commissioners (parties, unions, employers, Constitutional Council, Court of Audit) served by 7 LLM providers debate and vote on the flagship bills of the French presidential race, each grounded by RAG on French institutional reports. A live D3 dashboard tracks convergence, Shannon entropy, bimodal polarisation and an influence graph (PageRank, Louvain). The same code base simulates citizens drawn from the INSEE census to test what LLMs really simulate of the French electorate (master's research thesis, in progress).\n\n**Tech stack:** Python, FastAPI, WebSocket, LiteLLM, RAG, PostgreSQL, NetworkX, D3.js, pytest, GitHub Actions",
      fr: "12 commissaires IA (partis, syndicats, patronat, Conseil constitutionnel, Cour des comptes) servis par 7 fournisseurs de LLM débattent et votent sur les projets de loi phares de la présidentielle, chacun ancré par RAG dans des rapports institutionnels français. Un tableau de bord D3 en direct mesure convergence, entropie de Shannon, polarisation bimodale et graphe d'influence (PageRank, Louvain). La même base de code fait débattre des citoyens tirés du recensement INSEE pour mesurer ce que les LLM simulent vraiment de l'électorat français (mémoire de master recherche en cours).\n\n**Technologies utilisées :** Python, FastAPI, WebSocket, LiteLLM, RAG, PostgreSQL, NetworkX, D3.js, pytest, GitHub Actions",
    },
    privateRepo: true,
  },
  {
    id: "rag",
    imgPath: ragImg,
    category: "agentic",
    featured: true,
    title: {
      en: "RAG-Master1 — AI Teaching Assistant",
      fr: "RAG-Master1 — Assistant Pédagogique IA",
    },
    description: {
      en: "RAG teaching assistant for the Master 1 Computer Science courses at Université de Bourgogne: query rewriting, hybrid BM25 + semantic search over ChromaDB, optional LLM re-ranking, streamed answers with cited sources and per-subject filters. Built-in evaluation module (faithfulness, relevance, completeness, semantic similarity, latency) with its own dashboard. Revision tools (quizzes, flashcards, mind maps) through the GitHub Copilot SDK, and a registry of MCP servers for content acquisition. Offline test suite, GitHub Actions CI, Docker image with a public demo mode (per-IP quota).\n\n**Tech stack:** Python, Flask, LangChain, ChromaDB, OpenAI (gpt-4o-mini, text-embedding-3-small), React/Vite, GitHub Copilot SDK, MCP, Docker, GitHub Actions",
      fr: "Assistant pédagogique RAG sur les cours du Master 1 Informatique de l'Université de Bourgogne : reformulation de requête, recherche hybride BM25 + sémantique sur ChromaDB, re-ranking LLM optionnel, réponses en streaming avec sources citées et filtre par matière. Module d'évaluation automatique (fidélité, pertinence, complétude, similarité sémantique, latence) avec son tableau de bord. Outils de révision (quiz, flashcards, cartes mentales) via le SDK GitHub Copilot, et registre de serveurs MCP pour l'acquisition de contenu. Tests hors ligne, CI GitHub Actions, image Docker avec mode démo public (quota par IP).\n\n**Technologies utilisées :** Python, Flask, LangChain, ChromaDB, OpenAI (gpt-4o-mini, text-embedding-3-small), React/Vite, GitHub Copilot SDK, MCP, Docker, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/RAG-Master1",
  },
  {
    id: "rag-m1",
    imgPath: ragM1Img,
    imgFit: "figure",
    category: "agentic",
    title: {
      en: "RAG-M1 — Multi-Agent Course Assistant",
      fr: "RAG-M1 — Assistant de cours multi-agents",
    },
    description: {
      en: "Multi-agent RAG system for revising Master 1 Computer Science courses. An LLM orchestrator routes each question (JSON decision: primary agent, supporting agents, subject and document-type filters) to six specialised agents — course Q&A, revision notes, exercises, flashcards and quizzes, Angular/TypeScript, research — then merges their answers. Retrieval: BAAI/bge-m3 embeddings in Qdrant (20 candidates), re-ranked by the bge-reranker-v2-m3 cross-encoder down to 5 excerpts cited as sources. Typer/Rich CLI, FastAPI API, Qdrant under Docker Compose, pytest and GitHub Actions CI.\n\n**Tech stack:** Python, GitHub Copilot SDK, sentence-transformers (BGE-M3, BGE reranker), Qdrant, FastAPI, Typer, Rich, PyMuPDF, Docker Compose, pytest, GitHub Actions",
      fr: "Système RAG multi-agents pour réviser les cours de Master 1 Informatique. Un orchestrateur LLM route chaque question (décision JSON : agent principal, agents de support, filtres matière et type de document) vers six agents spécialisés — questions de cours, fiches de révision, exercices, flashcards et quiz, Angular/TypeScript, recherche documentaire — puis fusionne leurs réponses. Retrieval : embeddings BAAI/bge-m3 dans Qdrant (20 candidats), re-classés par le cross-encoder bge-reranker-v2-m3 pour garder 5 extraits cités en sources. CLI Typer/Rich, API FastAPI, Qdrant sous Docker Compose, tests pytest et CI GitHub Actions.\n\n**Technologies utilisées :** Python, GitHub Copilot SDK, sentence-transformers (BGE-M3, reranker BGE), Qdrant, FastAPI, Typer, Rich, PyMuPDF, Docker Compose, pytest, GitHub Actions",
    },
    privateRepo: true,
  },
  {
    id: "hackathon",
    imgPath: hackathonImg,
    category: "agentic",
    featured: true,
    title: {
      en: "Amazigh Odyssey — Multi-agent RPG with Mistral",
      fr: "Amazigh Odyssey — RPG multi-agents avec Mistral",
    },
    description: {
      en: "3D role-playing game prototype set in a mythologised ancient North Africa, built at the Mistral Hackathon 2026. A Godot 4 client sends player actions over WebSocket to a FastAPI backend, where an orchestrator routes them to four Mistral agents (game master, narrator, combat, dialogue) that draw on a 289-entry Kabyle cultural corpus. Combat is resolved in code, then narrated by the AI; spells are cast by combining Tifinagh letters. Also a 286-example fine-tuning dataset with LoRA scripts (TRL, PEFT), W&B Weave evaluations and 42 pytest tests in GitHub Actions.\n\n**Tech stack:** Python, FastAPI, WebSocket, Mistral Agents API, Godot 4 (GDScript), Hugging Face TRL/PEFT, W&B Weave, ElevenLabs, pytest, GitHub Actions",
      fr: "Prototype de jeu de rôle 3D dans une Afrique du Nord antique mythifiée, réalisé au Mistral Hackathon 2026. Un client Godot 4 envoie les actions du joueur par WebSocket à un backend FastAPI, où un orchestrateur les confie à quatre agents Mistral (maître du jeu, narrateur, combat, dialogue) qui puisent dans un corpus culturel kabyle de 289 entrées. Le combat est résolu par le code, puis raconté par l'IA ; les sorts se lancent en combinant des lettres tifinagh. Comprend aussi un jeu de données de fine-tuning de 286 exemples avec des scripts LoRA (TRL, PEFT), des évaluations W&B Weave et 42 tests pytest dans GitHub Actions.\n\n**Technologies utilisées :** Python, FastAPI, WebSocket, Mistral Agents API, Godot 4 (GDScript), Hugging Face TRL/PEFT, W&B Weave, ElevenLabs, pytest, GitHub Actions",
    },
    privateRepo: true,
  },
  {
    id: "cine-agent",
    imgPath: cineAgentImg,
    category: "agentic",
    status: "wip", // built and tested, no live demo yet (task P1 of IA/cineAgent)
    title: {
      en: "CineAgent — AI Alternate Film Endings",
      fr: "CineAgent — Fins alternatives de films par IA",
    },
    description: {
      en: "Enter a film, pick a twist (change one moment, swap the genre, or hand the ending to a famous director) and watch five LangGraph agents work live: one looks the film up on Wikipedia, one plans the new ending, one writes it token by token, one scores it on four axes and sends it back for a rewrite below 6/10, one assembles the result. FastAPI streams each step as Server-Sent Events; any OpenAI-compatible LLM works, with the key kept server-side behind per-IP quotas. 49 offline tests (scripted fake LLM, mocked HTTP), CI, Docker images. Live demo in progress.\n\n**Tech stack:** Python, LangGraph, LangChain, FastAPI, SSE, SQLAlchemy, Wikipedia API, Next.js 16, React 19, Tailwind CSS, pytest, GitHub Actions, Docker",
      fr: "On saisit un film, on choisit un twist (changer un moment, changer de genre, ou confier la fin à un grand réalisateur) et on regarde cinq agents LangGraph travailler en direct : l'un cherche le film sur Wikipédia, un autre planifie la nouvelle fin, un troisième l'écrit mot à mot, un critique la note sur quatre axes et la renvoie en réécriture sous 6/10, le dernier met en forme le résultat. FastAPI diffuse chaque étape en Server-Sent Events ; tout LLM compatible OpenAI convient, la clé restant côté serveur derrière des quotas par IP. 49 tests hors ligne (faux LLM scripté, HTTP simulé), CI, images Docker. Démo en ligne en cours.\n\n**Technologies utilisées :** Python, LangGraph, LangChain, FastAPI, SSE, SQLAlchemy, API Wikipédia, Next.js 16, React 19, Tailwind CSS, pytest, GitHub Actions, Docker",
    },
    privateRepo: true,
  },
  {
    id: "lyon",
    imgPath: lyonImg,
    category: "deployed",
    title: {
      en: "Lyon Night Guide — Nightlife PWA with an AI Assistant",
      fr: "Lyon Night Guide — PWA nocturne avec assistant IA",
    },
    description: {
      en: "Nightlife guide for Lyon: 791 geocoded bars and clubs on a clustered Mapbox map, filters (music, price, district, rating, open tonight), a venue comparator and an events calendar scraped every week by a GitHub Action. The AI assistant retrieves matching venues from the local data and streams an answer limited to them (Gemini 2.0 Flash, GPT-4o-mini fallback), with each venue rendered as a clickable card. Bilingual FR/EN, light/dark theme, PWA. 104 Vitest tests and Playwright end-to-end tests.\n\n**Tech stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Mapbox GL JS, Vercel AI SDK, Gemini, OpenAI, Supabase, next-intl, Vitest, Playwright",
      fr: "Guide de la vie nocturne lyonnaise : 791 bars et clubs géocodés sur une carte Mapbox avec regroupement, filtres (musique, prix, arrondissement, note, ouvert ce soir), comparateur de lieux et agenda d'événements collecté chaque semaine par une GitHub Action. L'assistant IA retrouve les lieux correspondants dans les données locales et diffuse une réponse limitée à ces lieux (Gemini 2.0 Flash, repli GPT-4o-mini), chaque lieu s'affichant en fiche cliquable. Bilingue FR/EN, thème clair/sombre, PWA. 104 tests Vitest et tests Playwright de bout en bout.\n\n**Technologies utilisées :** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Mapbox GL JS, Vercel AI SDK, Gemini, OpenAI, Supabase, next-intl, Vitest, Playwright",
    },
    ghLink: "https://github.com/yanimohellebi26/LyonByNight",
    demoLink: "https://lyon-inky.vercel.app/fr",
  },
  {
    id: "pontifex",
    imgPath: pontifexImg,
    category: "deployed",
    title: {
      en: "Pontifex — Solitaire Cipher + RAG Assistant",
      fr: "Pontifex — Chiffre de Solitaire + Assistant RAG",
    },
    description: {
      en: "Bruce Schneier's Solitaire stream cipher (the “Pontifex” of Cryptonomicon) in a Streamlit app: encryption and decryption, a step-by-step demo animating the five deck operations, and keystream analysis (Schneier's test vectors, χ², entropy, index of coincidence, NIST runs test, avalanche effect, Crowley's bias, key-reuse attack). A RAG assistant (ChromaDB + Gemini) answers from Schneier's paper and Crowley's analysis, with an offline mode when no API key is set. 173 pytest tests, GitHub Actions CI, 16-page report.\n\n**Tech stack:** Python, Streamlit, Google Gemini, ChromaDB, NumPy, SciPy, pandas, Plotly, Pillow, pytest, GitHub Actions",
      fr: "Le chiffrement par flux Solitaire de Bruce Schneier (le « Pontifex » de Cryptonomicon) dans une application Streamlit : chiffrement et déchiffrement, démonstration pas à pas qui anime les cinq opérations sur le paquet, et analyse du flux de clés (vecteurs de test de Schneier, χ², entropie, indice de coïncidence, test des runs NIST, effet avalanche, biais de Crowley, attaque par réutilisation de clé). Un assistant RAG (ChromaDB + Gemini) répond à partir de l'article de Schneier et de l'analyse de Crowley, avec un mode hors ligne sans clé API. 173 tests pytest, CI GitHub Actions, rapport de 16 pages.\n\n**Technologies utilisées :** Python, Streamlit, Google Gemini, ChromaDB, NumPy, SciPy, pandas, Plotly, Pillow, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/crypto",
    // demoLink "https://crypto-master1.streamlit.app/" left out until the app
    // is checked by hand after waking up (task P1 of IA/crypto).
  },
  {
    id: "linkedin-chat",
    imgPath: linkedinImg,
    category: "agentic",
    title: {
      en: "LinkedIn AI Chatbot",
      fr: "Chatbot IA LinkedIn",
    },
    description: {
      en: "AI assistant for LinkedIn users to craft personalised connection requests, follow-ups, and engagement posts. LLM maintains professional tone with real-time streaming dialogue.\n\n**Tech stack:** Python, FastAPI, React, Vite, OpenAI API, LLM Prompt Engineering",
      fr: "Assistant IA pour LinkedIn : demandes de connexion, relances et publications personnalisées. LLM avec ton professionnel et dialogue en streaming temps réel.\n\n**Technologies utilisées :** Python, FastAPI, React, Vite, OpenAI API, Prompt Engineering",
    },
    privateRepo: true,
  },
  {
    id: "book-rec",
    imgPath: bookbotImg,
    category: "deployed",
    title: {
      en: "BookBot — Smart Book Recommendation",
      fr: "BookBot — Recommandation Intelligente de Livres",
    },
    description: {
      en: "Deployed literary recommendation app. Describe what you loved about a book — BookBot analyses your emotions and reader profile to suggest 3 personalised picks (Popular, Deep, Character-driven) via GPT.\n\n**Tech stack:** Python, FastAPI, React, OpenAI API, Open Library API, Vercel",
      fr: "Application de recommandation littéraire déployée. Décrivez ce que vous avez aimé dans un livre — BookBot analyse vos émotions et votre profil de lecteur pour proposer 3 suggestions personnalisées via GPT.\n\n**Technologies utilisées :** Python, FastAPI, React, OpenAI API, Open Library API, Vercel",
    },
    demoLink: "https://recommendation-livre.vercel.app/",
    privateRepo: true,
  },
  /* ── Graphs & explainability ───────────────────── */
  {
    id: "xai-graph",
    imgPath: xaiGraphImg,
    imgFit: "figure",
    category: "ml",
    featured: true,
    title: {
      en: "XAI on Graphs — Explaining Link Predictions with Neo4j",
      fr: "XAI sur graphe — expliquer une prédiction avec Neo4j",
    },
    description: {
      en: "Can a prediction be explained from the graph itself? Research project (Université Paris Dauphine – PSL) on a Neo4j Property Graph (MovieLens + TMDB): a transparent path-scoring model in Cypher and a FastRP black box, seven explanation strategies (paths, neighbours, meta-paths, occlusion, counterfactual…) scored on necessity, sufficiency, stability, size and cost. Main finding: explanation quality is driven by path redundancy; a hybrid rule (the graph picks the level of detail, the model verifies it in Neo4j) gives a necessary, sufficient and readable explanation for every MovieLens test prediction (decision criterion). Report, Colab notebook, CI.\n\n**Tech stack:** Neo4j 5.26, Graph Data Science, Cypher, Python, NumPy, pandas, scikit-learn, pytest, Docker Compose, Google Colab, GitHub Actions",
      fr: "Peut-on expliquer une prédiction à partir du graphe ? Projet de recherche (Université Paris Dauphine – PSL) sur un Property Graph Neo4j (MovieLens + TMDB) : un modèle transparent par score de chemins en Cypher et une boîte noire FastRP, sept stratégies d'explication (chemins, voisins, méta-chemins, occlusion, contrefactuel…) mesurées par nécessité, suffisance, stabilité, taille et coût. Résultat principal : la qualité d'une explication dépend d'abord de la redondance des chemins ; une règle hybride (la structure choisit le niveau de détail, le modèle vérifie dans Neo4j) donne une explication nécessaire, suffisante et lisible pour toutes les prédictions de test de MovieLens (critère décisionnel). Rapport, notebook Colab, CI.\n\n**Technologies utilisées :** Neo4j 5.26, Graph Data Science, Cypher, Python, NumPy, pandas, scikit-learn, pytest, Docker Compose, Google Colab, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/xai-graph-neo4j",
    collabLink: "https://github.com/yanimohellebi26/xai-graph-neo4j/issues/new",
    // demoLink "https://yanimohellebi26.github.io/xai-graph-neo4j/" once GitHub
    // Pages is enabled and the URL answers (task P1 of IA/xai-graph-neo4j).
  },
  /* ── 3D vision & computer vision ───────────────── */
  {
    id: "seg-urban",
    imgPath: segUrbanImg,
    category: "ml",
    featured: true,
    title: {
      en: "3D Semantic Segmentation — Urban Scenes",
      fr: "Segmentation Sémantique 3D — Scènes Urbaines",
    },
    description: {
      en: "Full pipeline for 3D semantic segmentation of urban scenes from .ply point clouds (Paris & Lille lidar scans). Block-based training with PointNet and PointNet++, followed by colour-coded reconstruction and visualisation.\n\n**Tech stack:** Python, PyTorch, PointNet, PointNet++, NumPy, .ply format",
      fr: "Pipeline complet de segmentation sémantique 3D de scènes urbaines à partir de nuages de points .ply (scans lidar de Paris et Lille). Entraînement par blocs avec PointNet et PointNet++, puis reconstruction et visualisation colorée.\n\n**Technologies utilisées :** Python, PyTorch, PointNet, PointNet++, NumPy, format .ply",
    },
    ghLink: "https://github.com/yanimohellebi26/segmentation-semantique",
  },
  {
    id: "reco-maison",
    imgPath: recoImg,
    imgFit: "figure",
    category: "ml",
    title: {
      en: "House Style Recognition from Point Clouds",
      fr: "Reconnaissance de Styles de Maisons en 3D",
    },
    description: {
      en: "Semantic segmentation of 3D house floor plans from point clouds, classifying architectural elements (walls, doors, windows) using PointNet/PointNet++. Dataset procedurally generated with Blender. Developed during an architecture shape-recognition internship.\n\n**Tech stack:** Python, PyTorch, PointNet, PointNet++, Blender (Python API), NumPy, Matplotlib",
      fr: "Segmentation sémantique de plans de maisons 3D depuis des nuages de points, classifiant les éléments architecturaux (murs, portes, fenêtres) avec PointNet/PointNet++. Jeu de données généré procéduralement avec Blender. Développé lors d'un stage en reconnaissance de formes architecturales.\n\n**Technologies utilisées :** Python, PyTorch, PointNet, PointNet++, Blender (API Python), NumPy, Matplotlib",
    },
    ghLink: "https://github.com/yanimohellebi26/reconnaissance_maison-nuage-de-points",
  },
  {
    id: "seg-cube",
    imgPath: cubeImg,
    imgFit: "figure",
    category: "ml",
    title: {
      en: "3D Cube Face Segmentation",
      fr: "Segmentation de Faces de Cube 3D",
    },
    description: {
      en: "Pipeline segmenting all 6 faces of synthetic 3D point-cloud cubes using PointNet (with T-Net spatial transformer) and KPConv. Dataset procedurally generated with Gaussian noise and random rotations for a known ground truth testbed.\n\n**Tech stack:** Python, PyTorch, PointNet (T-Net), KPConv, torch-points3d, NumPy",
      fr: "Pipeline segmentant les 6 faces de cubes synthétiques en nuages de points 3D via PointNet (avec transformateur spatial T-Net) et KPConv. Jeu de données généré procéduralement avec bruit gaussien et rotations aléatoires.\n\n**Technologies utilisées :** Python, PyTorch, PointNet (T-Net), KPConv, torch-points3d, NumPy",
    },
    ghLink: "https://github.com/yanimohellebi26/segmentation-face-cube",
  },
  {
    id: "cheat",
    imgPath: cheatImg,
    imgFit: "figure",
    category: "ml",
    title: {
      en: "Exam Proctoring Assistant (video analysis)",
      fr: "Aide à la surveillance d'examen (analyse vidéo)",
    },
    description: {
      en: "FastAPI + React app that analyses an exam video and lists timestamped passages a human proctor should review: candidate out of frame, several faces, face very close to the camera, head turned. Frames sampled at 5 fps go through OpenCV's YuNet face detector (ONNX, CPU); simple rules on faces and landmarks give per-frame signals merged into segments. It never concludes that someone cheated: the proctor jumps to each passage and decides. No face recognition, nothing kept. A synthetic exam video with known ground truth gives a reproducible end-to-end check (4/4 segments, no false alarm), a regression test rather than a real-world score. GDPR / AI Act limits documented; 19 pytest tests, CI.\n\n**Tech stack:** Python, FastAPI, OpenCV (YuNet, ONNX), NumPy, React, Vite, pytest, GitHub Actions",
      fr: "Application FastAPI + React qui analyse la vidéo d'un examen et liste les passages horodatés à faire vérifier par un surveillant : candidat hors champ, plusieurs visages, visage très proche, tête tournée. Les images, échantillonnées à 5 par seconde, passent par le détecteur de visages YuNet d'OpenCV (ONNX, sur CPU) ; des règles simples sur les visages et leurs repères donnent des signaux regroupés en segments. L'outil ne conclut jamais à une triche : le surveillant saute à chaque passage et décide. Pas de reconnaissance faciale, rien n'est conservé. Une vidéo synthétique à vérité terrain connue sert de contrôle reproductible (4 segments sur 4, aucune fausse alerte), un test de non-régression et non une mesure réelle. Limites RGPD / AI Act documentées ; 19 tests pytest, CI.\n\n**Technologies utilisées :** Python, FastAPI, OpenCV (YuNet, ONNX), NumPy, React, Vite, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/detection_triche",
    collabLink: "https://github.com/yanimohellebi26/detection_triche/issues/new?assignees=&labels=collaboration&template=collaboration_request.md",
  },
  /* ── ML & NLP ──────────────────────────────────── */
  {
    id: "spam",
    imgPath: spamEvalImg,
    imgFit: "figure",
    category: "ml",
    title: {
      en: "SMS Spam Detector + Telegram Bot",
      fr: "Détecteur de spam SMS + bot Telegram",
    },
    description: {
      en: "SMS spam classifier served through a Telegram bot. Text cleaning (NLTK stopwords, Snowball stemming), TF-IDF unigrams and bigrams, and a class-balanced logistic regression trained on the SMS Spam Collection (5,572 English SMS). On a stratified 20% hold-out set: spam F1 0.94, ROC AUC 0.985; the bot's 0.6 decision threshold trades a little recall for fewer false alarms (3 false positives out of 966 legitimate messages). Runnable Colab notebook, pytest tests and GitHub Actions CI.\n\n**Tech stack:** Python, scikit-learn, NLTK, pandas, Matplotlib, python-telegram-bot, pytest, GitHub Actions",
      fr: "Classifieur de spam SMS servi par un bot Telegram. Nettoyage du texte (mots vides NLTK, racinisation Snowball), TF-IDF sur unigrammes et bigrammes et régression logistique pondérée, entraînée sur la SMS Spam Collection (5 572 SMS en anglais). Sur 20 % des messages mis de côté : F1 spam 0,94, AUC ROC 0,985 ; le seuil de 0,6 du bot sacrifie un peu de rappel pour moins de fausses alertes (3 faux positifs sur 966 messages légitimes). Notebook Colab exécutable, tests pytest et CI GitHub Actions.\n\n**Technologies utilisées :** Python, scikit-learn, NLTK, pandas, Matplotlib, python-telegram-bot, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/detecteur-spam",
  },
  {
    id: "neutraview",
    imgPath: neutraviewImg,
    category: "ml",
    title: {
      en: "NeutraView — Neutral Film Review Analysis",
      fr: "NeutraView — Analyse neutre des avis de films",
    },
    description: {
      en: "For a film, NeutraView shows how reviews split (positive, neutral, negative, derived from ratings), extracts the points several reviewers share and the recurring keywords, presents the story without spoilers and suggests works from a one-line wish. The LLM (OpenAI) is optional: without a key, the app runs in demo mode on three films with clearly labelled fictional reviews, and also builds as a fully static demo that replays real backend responses. IMDb and SensCritique scrapers are tested on frozen HTML, but both sites currently block them. pytest and JS/Python parity tests, GitHub Actions CI with a Docker Compose smoke test.\n\n**Tech stack:** Python, FastAPI, Pydantic, OpenAI API, BeautifulSoup, React, Vite, MUI, Docker Compose, nginx, pytest, GitHub Actions",
      fr: "Pour un film, NeutraView montre la répartition des avis (positif, neutre, négatif, déduite des notes), extrait les points que plusieurs avis partagent et les mots-clés récurrents, présente l'histoire sans spoiler et propose des œuvres à partir d'une envie décrite en une phrase. Le LLM (OpenAI) est optionnel : sans clé, l'application tourne en mode démo sur trois films aux avis fictifs signalés comme tels, et se construit aussi en démo 100 % statique qui rejoue des réponses réelles du backend. Les scrapers IMDb et SensCritique sont testés sur du HTML figé, mais les deux sites les bloquent aujourd'hui. Tests pytest et de parité JS/Python, CI GitHub Actions avec test de fumée Docker Compose.\n\n**Technologies utilisées :** Python, FastAPI, Pydantic, OpenAI API, BeautifulSoup, React, Vite, MUI, Docker Compose, nginx, pytest, GitHub Actions",
    },
    privateRepo: true,
  },
  {
    id: "rawview",
    imgPath: rawviewImg,
    category: "ml",
    title: {
      en: "RAWVIEW — Disconnected Review Interface",
      fr: "RAWVIEW — Interface d'Avis Déconnectés",
    },
    description: {
      en: "Blind cultural review platform: discover a work (film, book, music) without knowing what it is, submit anonymous reviews, and let AI analyse sincerity, subjectivity, and social bias. Includes review matching and \"guess the work\" challenges.\n\n**Tech stack:** React, FastAPI, PostgreSQL, HuggingFace Transformers, spaCy, Sentence Transformers, Docker Compose",
      fr: "Plateforme de critique culturelle en aveugle : découvrez une œuvre sans savoir ce que c'est, soumettez un avis anonyme, et laissez l'IA analyser sincérité, subjectivité et biais social. Inclut le matching d'avis et des défis 'devine l'œuvre'.\n\n**Technologies utilisées :** React, FastAPI, PostgreSQL, HuggingFace Transformers, spaCy, Sentence Transformers, Docker Compose",
    },
    privateRepo: true,
  },
  {
    id: "subsense",
    imgPath: subsenseImg,
    category: "ml",
    title: {
      en: "SUBSENSE — Instagram Video Analysis",
      fr: "SUBSENSE — Analyse de Vidéos Instagram",
    },
    description: {
      en: "Full web app for deep analysis of Instagram videos. Extracts audio, generates multilingual transcripts with Whisper, then evaluates speaker personalities and content with NLP models.\n\n**Tech stack:** FastAPI, React, Whisper, FFmpeg, yt-dlp, GPT-4, PyTorch, SentenceTransformer",
      fr: "Application web pour l'analyse approfondie de vidéos Instagram. Extraction audio, transcription multilingue Whisper, puis évaluation des personnalités et du contenu par NLP.\n\n**Technologies utilisées :** FastAPI, React, Whisper, FFmpeg, yt-dlp, GPT-4, PyTorch, SentenceTransformer",
    },
    privateRepo: true,
  },
  {
    id: "question2",
    imgPath: question2Img,
    category: "ml",
    title: {
      en: "ML Package & API — Python Pipeline",
      fr: "Package ML & API — Pipeline Python",
    },
    description: {
      en: "Complete Python ML walkthrough: custom OLS regression as a pip-installable package, exposed via a Flask REST API, served with Gunicorn, and containerised with Docker for reproducible deployment.\n\n**Tech stack:** Python, Flask, Gunicorn, Docker, scikit-learn, NumPy, Matplotlib, pip Packaging",
      fr: "Parcours ML complet : régression OLS packagée pip, exposée via une API REST Flask, servie avec Gunicorn et conteneurisée Docker pour un déploiement reproductible.\n\n**Technologies utilisées :** Python, Flask, Gunicorn, Docker, scikit-learn, NumPy, Matplotlib, pip Packaging",
    },
    ghLink: "https://github.com/yanimohellebi26/question2_project",
  },
  {
    id: "nutrimind",
    imgPath: nutrimindImg,
    category: "ml",
    title: {
      en: "NUTRI-MIND — Nutrition AI for Student Lifters",
      fr: "NUTRI-MIND — IA Nutritionnelle Musculation Étudiante",
    },
    description: {
      en: "End-to-end app for budget-conscious strength athletes. Computes daily macros, generates a weekly meal plan, a budget-aware shopping list, and simple recipes.\n\n**Tech stack:** FastAPI, React, Python, Pydantic, MVC, PostgreSQL, Docker",
      fr: "Application complète pour pratiquants de musculation à petit budget. Calcul de macros, menu hebdomadaire, liste de courses budgétée et recettes simples.\n\n**Technologies utilisées :** FastAPI, React, Python, Pydantic, MVC, PostgreSQL, Docker",
    },
    privateRepo: true,
  },
  /* ── Data & full-stack ─────────────────────────── */
  {
    id: "serie",
    imgPath: serieImg,
    category: "deployed",
    title: {
      en: "SÉRIE. — Mobile Workout Log",
      fr: "SÉRIE. — Carnet de musculation mobile",
    },
    description: {
      en: "Phone-first workout log, as a PWA and an Android/iOS app (Capacitor): routines, set logging next to the previous session, rest timer, records and progress charts over 646 exercises. Each notebook is one Supabase JSONB row behind row-level security, written with a revision number so two devices never silently overwrite each other. A serverless function asks Gemini for schema-constrained JSON to identify a gym machine from a photo. Experimental on-device movement coach (MediaPipe Pose), unreliable on real clips, as the README says. 59 unit tests, 57 Playwright scenarios with axe-core audits, CI.\n\n**Tech stack:** JavaScript, esbuild, Supabase (Auth, PostgreSQL, RLS), Capacitor, MediaPipe, Gemini API, Vercel, Playwright, axe-core, GitHub Actions",
      fr: "Carnet de musculation pour téléphone, en PWA et en application Android/iOS (Capacitor) : routines, saisie des séries à côté de la séance précédente, minuteur de repos, records et courbes de progression sur 646 exercices. Chaque carnet est une ligne JSONB Supabase protégée par RLS, écrite avec un numéro de révision pour que deux appareils ne s'écrasent jamais en silence. Une fonction serverless demande à Gemini un JSON contraint par schéma pour reconnaître une machine sur photo. Coach mouvement expérimental (MediaPipe Pose, sur l'appareil), peu fiable sur de vraies vidéos, ce que le README indique. 59 tests unitaires, 57 parcours Playwright avec audits axe-core, CI.\n\n**Technologies utilisées :** JavaScript, esbuild, Supabase (Auth, PostgreSQL, RLS), Capacitor, MediaPipe, API Gemini, Vercel, Playwright, axe-core, GitHub Actions",
    },
    privateRepo: true,
    // demoLink "https://gym-static-kohl.vercel.app/" left out: its Supabase
    // project is paused, so visitors cannot log in (task P2 of gym-static).
  },
  {
    id: "ais",
    imgPath: aisImg,
    category: "academic",
    featured: true,
    title: {
      en: "Sea Sight — AIS Maritime Traffic Platform",
      fr: "Sea Sight — plateforme de trafic maritime AIS",
    },
    description: {
      en: "Team Master's project (9 contributors): a platform that ingests NOAA AIS ship data into PostgreSQL/PostGIS and serves a traffic map, analytics dashboards and an ETL control panel. Python ETL (FastAPI, Celery) driven by YAML, Spring Boot 3 API (JWT), React 19 + MapLibre front end, Docker Compose, CI. My part: front-end and Docker bootstrap, account and role pages, ship-ownership requests, and the AI work: an LSTM + Transformer that predicts the next 10 minutes of a ship's track (15.9M parameters, 22M positions); first run at 4.4 km test ADE, overfitting diagnosed, v2 planned.\n\n**Tech stack:** Java 17, Spring Boot 3, React 19, TypeScript, MapLibre, Python, FastAPI, Celery, PostgreSQL 16, PostGIS, PyTorch, Docker Compose, Prometheus, Grafana, GitHub Actions",
      fr: "Projet d'équipe de Master (neuf contributeurs) : une plateforme qui charge les données AIS de la NOAA dans PostgreSQL/PostGIS et les restitue en carte du trafic, tableaux de bord et console de pilotage de l'ETL. ETL Python (FastAPI, Celery) piloté par YAML, API Spring Boot 3 (JWT), frontend React 19 + MapLibre, Docker Compose, CI. Ma part : initialisation du frontend et de Docker, pages de compte et par rôle, demandes de propriété de navire, et le volet IA : un LSTM + Transformer qui prédit les 10 minutes suivantes de la route d'un navire (15,9 M de paramètres, 22 M de positions) ; premier entraînement à 4,4 km d'ADE sur le test, surapprentissage diagnostiqué, v2 prévue.\n\n**Technologies utilisées :** Java 17, Spring Boot 3, React 19, TypeScript, MapLibre, Python, FastAPI, Celery, PostgreSQL 16, PostGIS, PyTorch, Docker Compose, Prometheus, Grafana, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/ais",
  },
  {
    id: "movie-card",
    imgPath: moviecardImg,
    // "deployed" again once the demo works: its Supabase project is paused,
    // so the live site is empty (task P2 of Web/MovieCard).
    category: "else",
    title: {
      en: "MovieCard — The Cinephile Builder",
      fr: "MovieCard — Devenir cinéphile, carte après carte",
    },
    description: {
      en: "A gamified platform for learning world cinema: 341 curated films from 1920 to today, suggestions that steer you toward genres, countries and decades you have not explored, and a unique collectible card for every film watched, generated deterministically with a seeded PRNG (5 rarities, PNG export). Educational content (22 film movements, director profiles) generated once with Gemini 2.5 Flash; cinephile score, streaks and 50 badges. The CineBot assistant retrieves films from the catalogue and the user's history, then streams a reply from Claude Haiku 4.5. Vitest tests, CI.\n\n**Tech stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, Recharts, Supabase (Auth, RLS), TMDB API, Gemini, Claude, Vitest, Vercel",
      fr: "Plateforme ludique pour apprendre le cinéma mondial : 341 films de 1920 à aujourd'hui, des suggestions qui poussent vers les genres, pays et décennies encore inexplorés, et une carte à collectionner unique pour chaque film vu, générée de façon déterministe par un générateur à graine (5 raretés, export PNG). Contenu éducatif (22 mouvements, fiches réalisateurs) généré une fois avec Gemini 2.5 Flash ; score cinéphile, séries et 50 badges. Le chatbot CineBot retrouve des films dans le catalogue et l'historique de l'utilisateur, puis répond en streaming avec Claude Haiku 4.5. Tests Vitest, CI.\n\n**Technologies utilisées :** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, Recharts, Supabase (Auth, RLS), API TMDB, Gemini, Claude, Vitest, Vercel",
    },
    privateRepo: true,
    // demoLink "https://moviecard-seven.vercel.app/" left out until its
    // Supabase project is restored and the catalogue loads again.
  },
  {
    id: "portfolio",
    category: "deployed",
    title: {
      en: "Portfolio — This Website with an AI Assistant",
      fr: "Portfolio — Ce Site, avec Assistant IA",
    },
    description: {
      en: "The site you are browsing: bilingual FR/EN React app with code-split pages, a command palette (Ctrl+K), live GitHub activity and an in-browser résumé. Its chat assistant calls OpenAI through an Express server locally and a Vercel serverless function in production, with input validation and rate limiting.\n\n**Tech stack:** React, Tailwind CSS, Express, Vercel Functions, OpenAI API, react-pdf",
      fr: "Le site que vous parcourez : application React bilingue FR/EN avec pages chargées à la demande, palette de commandes (Ctrl+K), activité GitHub en direct et CV consultable dans le navigateur. Son assistant conversationnel appelle OpenAI via un serveur Express en local et une fonction serverless Vercel en production, avec validation des entrées et limitation de débit.\n\n**Technologies utilisées :** React, Tailwind CSS, Express, Vercel Functions, OpenAI API, react-pdf",
    },
    ghLink: "https://github.com/yanimohellebi26/portfolio",
    demoLink: "https://www.yanimohellebi.tech",
  },
  {
    id: "ecommerce",
    imgPath: ecommerceImg,
    category: "academic",
    title: {
      en: "Multi-Role E-Commerce Platform",
      fr: "Plateforme E-Commerce Multi-Rôles",
    },
    description: {
      en: "Group PHP MVC e-commerce platform with three user roles (customer, vendor, admin), each with dedicated dashboards. Custom MVC in vanilla PHP/MySQL with role-based access, shopping cart, and order tracking.\n\n**Tech stack:** PHP, MySQL, PDO, JavaScript, jQuery, CSS, MVC",
      fr: "Plateforme e-commerce PHP MVC réalisée en groupe, avec trois rôles (client, vendeur, admin) et tableaux de bord dédiés. Architecture MVC en PHP/MySQL avec contrôle d'accès, panier et suivi des commandes.\n\n**Technologies utilisées :** PHP, MySQL, PDO, JavaScript, jQuery, CSS, MVC",
    },
    privateRepo: true,
    demoLink: "https://youtu.be/t0eva3XYQFA",
  },
  /* ── Algorithms & systems ──────────────────────── */
  {
    id: "bucket-sort",
    imgPath: bucketImg,
    imgFit: "figure",
    category: "academic",
    title: {
      en: "Distributed Bucket Sort — MPI",
      fr: "Bucket Sort Distribué — MPI",
    },
    description: {
      en: "Distributed implementation of Bucket Sort using MPI for parallel processing. Includes benchmarked Top-K extraction and performance comparison across process counts.\n\n**Tech stack:** C, MPI, OpenMPI, Python, Matplotlib, Bash",
      fr: "Implémentation distribuée du Bucket Sort via MPI. Extraction Top-K benchmarkée et comparaison de performances selon le nombre de processus.\n\n**Technologies utilisées :** C, MPI, OpenMPI, Python, Matplotlib, Bash",
    },
    ghLink: "https://github.com/yanimohellebi26/Bucket_Sort",
  },
  {
    id: "graph-color",
    imgPath: graphImg,
    imgFit: "figure",
    category: "academic",
    title: {
      en: "Graph Colouring — Greedy vs DSatur",
      fr: "Coloration de Graphes — Greedy vs DSatur",
    },
    description: {
      en: "Comparative study of graph colouring algorithms: Greedy vs DSatur. Empirical benchmarks across different graph types with performance visualisations.\n\n**Tech stack:** Java, Graph Theory, DSatur, Greedy, CSV Benchmarking",
      fr: "Étude comparative d'algorithmes de coloration : Greedy vs DSatur. Benchmarks empiriques sur différents types de graphes avec visualisations.\n\n**Technologies utilisées :** Java, Théorie des Graphes, DSatur, Greedy, Benchmarks CSV",
    },
    privateRepo: true,
  },
  {
    id: "oracle-bd",
    category: "academic",
    title: {
      en: "Oracle Execution Plans — Query Optimisation",
      fr: "Plans d'Exécution Oracle — Optimisation de Requêtes",
    },
    description: {
      en: "In-depth study of the Oracle optimiser: index vs full table scan thresholds, B-Tree vs Bitmap, multi-criteria AND/OR predicates. 20+ SQL scripts with cold-read protocol.\n\n**Tech stack:** Oracle Database, PL/SQL, SQL*Plus, AUTOTRACE, DBMS_STATS, DBMS_XPLAN, Bash",
      fr: "Étude approfondie de l'optimiseur Oracle : seuils index vs full table scan, B-Tree vs Bitmap, prédicats AND/OR multi-critères. 20+ scripts SQL avec protocole cold-read.\n\n**Technologies utilisées :** Oracle Database, PL/SQL, SQL*Plus, AUTOTRACE, DBMS_STATS, DBMS_XPLAN, Bash",
    },
    privateRepo: true,
  },
  {
    id: "mind",
    imgPath: mindImg,
    category: "academic",
    title: {
      en: "The Mind — AI & Network Communication",
      fr: "The Mind — IA et Communication Réseau",
    },
    description: {
      en: "Dual implementation of The Mind cooperative card game (players silently play numbered cards 1–100 in order): a Java web application (WAR/servlet) and a C/C++ native version with a Python scripting layer.\n\n**Tech stack:** Java (Servlet/WAR), C/C++, Python, Makefile",
      fr: "Double implémentation du jeu coopératif The Mind (jouer en silence des cartes 1–100 dans l'ordre) : application web Java (WAR/servlet) et version native C/C++ avec couche scripting Python.\n\n**Technologies utilisées :** Java (Servlet/WAR), C/C++, Python, Makefile",
    },
    ghLink: "https://github.com/yanimohellebi26/the_mind",
  },
  {
    id: "drol",
    imgPath: drollImg,
    category: "academic",
    title: {
      en: "Modernising the DROL Game",
      fr: "Modernisation du Jeu DROL",
    },
    description: {
      en: "Pirate-themed remake of the 90s Droll arcade game with a 3-level solo campaign. Partial network multiplayer implementation. Developed in Java on GNU/Linux.\n\n**Tech stack:** Java, Swing, UDP, Linux",
      fr: "Refonte du jeu d'arcade DROL des années 90 sur le thème des pirates, avec une campagne solo de 3 niveaux. Multijoueur réseau partiellement implémenté. Java sous GNU/Linux.\n\n**Technologies utilisées :** Java, Swing, UDP, Linux",
    },
    ghLink: "https://github.com/yanimohellebi26/DROL-GAME",
  },
  {
    id: "boutique-fleurs",
    imgPath: flowersImg,
    category: "academic",
    title: {
      en: "Flower Shop — Desktop Java E-Commerce",
      fr: "Boutique de Fleurs — E-Commerce Desktop Java",
    },
    description: {
      en: "Desktop Java e-commerce application with MVC/DAO/Observer design patterns. 21 domain classes (flowers, bouquets), 9 Swing views, unit tests + UI tests. Collaborative project.\n\n**Tech stack:** Java 21, Swing, SQLite, Maven, JUnit 5, Mockito, AssertJ Swing",
      fr: "Application e-commerce desktop Java avec patterns MVC/DAO/Observer. 21 classes domaine (fleurs, bouquets), 9 vues Swing, tests unitaires + UI. Projet collaboratif.\n\n**Technologies utilisées :** Java 21, Swing, SQLite, Maven, JUnit 5, Mockito, AssertJ Swing",
    },
    ghLink: "https://github.com/yanimohellebi26/boutique-roses",
  },
  {
    id: "poisson-gl",
    imgPath: poissonImg,
    category: "academic",
    title: {
      en: "3D Fish — OpenGL Rendering",
      fr: "Poisson 3D — Rendu OpenGL",
    },
    description: {
      en: "3D fish model demonstrating OpenGL fundamentals: geometry, texturing, Phong shading, and real-time camera control with transformations.\n\n**Tech stack:** C++, OpenGL, GLUT (freeglut), Texture Mapping, Phong Shading",
      fr: "Modèle de poisson 3D illustrant les fondamentaux OpenGL : géométrie, textures, éclairage Phong et contrôle caméra temps réel.\n\n**Technologies utilisées :** C++, OpenGL, GLUT (freeglut), Texture Mapping, Phong Shading",
    },
    ghLink: "https://github.com/yanimohellebi26/poisson-OPENGL",
  },
  /* ── Games & creative ──────────────────────────── */
  {
    id: "shield",
    imgPath: shieldImg,
    category: "else",
    title: {
      en: "SHIELD — Online Card and Bluff Game",
      fr: "SHIELD — Jeu de cartes et de bluff en ligne",
    },
    description: {
      en: "Web adaptation of a house card game for 2 to 8 players, against the computer or online. A deterministic TypeScript rules engine runs in the browser and on an authoritative Colyseus server: each player only receives what they may see. Online tables with 5-letter codes, bots for empty seats and absent players, 3D table in React Three Fiber, phone layout, FR/EN. Every game with a human player is recorded and checked by replay, as a dataset for later reinforcement learning. Vitest and Playwright tests.\n\n**Tech stack:** TypeScript, React, Vite, React Three Fiber (Three.js), Zustand, GSAP, Colyseus, Node.js, Express, Vitest, fast-check, Playwright, Vercel, Render",
      fr: "Adaptation web d'un jeu de cartes maison, de 2 à 8 joueurs, contre l'ordinateur ou en ligne. Un moteur de règles déterministe en TypeScript tourne dans le navigateur et sur un serveur Colyseus qui fait autorité : chaque joueur ne reçoit que ce qu'il a le droit de voir. Tables en ligne avec code à 5 lettres, bots sur les places libres et à la place des absents, table 3D en React Three Fiber, version téléphone, FR/EN. Chaque partie avec un humain est enregistrée et vérifiée par rejeu, comme jeu de données pour de l'apprentissage par renforcement. Tests Vitest et Playwright.\n\n**Technologies utilisées :** TypeScript, React, Vite, React Three Fiber (Three.js), Zustand, GSAP, Colyseus, Node.js, Express, Vitest, fast-check, Playwright, Vercel, Render",
    },
    ghLink: "https://github.com/yanimohellebi26/shield",
    demoLink: "https://shield-game-five.vercel.app",
    collabLink: "https://github.com/yanimohellebi26/shield/issues/new",
  },
  {
    id: "legendes",
    imgPath: legendesImg,
    category: "else",
    title: {
      en: "Légendes Amazighes — AR/VR Experience",
      fr: "Légendes Amazighes — Expérience AR/VR",
    },
    description: {
      en: "Augmented and virtual reality interactive experience about Amazigh legends and mythology built in Unity. Spatial storytelling with immersive 3D environments.\n\n**Tech stack:** Unity, C#, AR/VR, Spatial Design",
      fr: "Expérience interactive en réalité augmentée et virtuelle sur les légendes et la mythologie amazighes. Narration spatiale dans des environnements 3D immersifs.\n\n**Technologies utilisées :** Unity, C#, AR/VR, Design Spatial",
    },
    ghLink: "https://github.com/yanimohellebi26/Legendes_Amazighes",
  },
  {
    id: "bowling",
    category: "else",
    title: {
      en: "Strike du Destin — Cinematic Interactive Experience",
      fr: "Strike du Destin — Expérience Interactive Cinématique",
    },
    description: {
      en: "Cinematic interactive web experience with AI voice narration (ElevenLabs), multi-act structure, confetti system, and PDF ticket generation via Canvas.\n\n**Tech stack:** HTML5, CSS3, JavaScript, Web Audio API, Canvas, html2canvas, jsPDF, ElevenLabs",
      fr: "Expérience web interactive cinématique avec narration vocale IA (ElevenLabs), structure multi-actes, système confetti et génération PDF tickets via Canvas.\n\n**Technologies utilisées :** HTML5, CSS3, JavaScript, Web Audio API, Canvas, html2canvas, jsPDF, ElevenLabs",
    },
    privateRepo: true,
  },
  /* ── Concepts: code not written yet (status: "concept") ── */
  {
    id: "angry-repro",
    imgPath: angryReproImg,
    category: "agentic",
    status: "concept",
    title: {
      en: "12 Angry Men — Computational Jury Reproduction",
      fr: "12 Angry Men — Reproduction Computationnelle du Jury",
    },
    description: {
      en: "Concept for a research project: reproduce the jury dynamics of the film '12 Angry Men' with LLM agents, compare models and configurations, and measure fidelity to the film (DTW, Spearman correlation) and the tipping points of persuasion. Implementation not started yet.\n\n**Planned stack:** Python, FastAPI, PostgreSQL, LangGraph, NumPy, NetworkX, SciPy",
      fr: "Concept de projet de recherche : reproduire la dynamique du jury du film « 12 Hommes en colère » avec des agents LLM, comparer modèles et configurations, et mesurer la fidélité au film (DTW, corrélation de Spearman) ainsi que les points de basculement de la persuasion. Implémentation pas encore commencée.\n\n**Technologies prévues :** Python, FastAPI, PostgreSQL, LangGraph, NumPy, NetworkX, SciPy",
    },
    privateRepo: true,
  },
  {
    id: "movie-quotes",
    imgPath: movieQuotesImg,
    category: "else",
    status: "concept",
    title: {
      en: "MovieQuotes — Quote Capture Extension",
      fr: "MovieQuotes — Extension Capture de Citations",
    },
    description: {
      en: "Concept for a Chrome extension and companion app that capture movie quotes from video players with Whisper speech-to-text, later extended to desktop (Rust) and mobile. Implementation not started yet.\n\n**Planned stack:** TypeScript, Next.js, Vercel Serverless, PostgreSQL (Neon), Whisper, Gemini",
      fr: "Concept d'extension Chrome et d'application compagnon pour capturer des citations de films depuis les lecteurs vidéo grâce à la transcription Whisper, puis l'étendre au desktop (Rust) et au mobile. Implémentation pas encore commencée.\n\n**Technologies prévues :** TypeScript, Next.js, Vercel Serverless, PostgreSQL (Neon), Whisper, Gemini",
    },
    privateRepo: true,
  },
  /* date-game removed: empty repository */
];
