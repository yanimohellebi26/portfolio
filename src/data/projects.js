/* Project data shared by the Projects page and the Home page. */
/*
 * Pictures:
 *   imgPath     a capture of the running project or a figure from its results (Assets/Projects/real).
 *               A project without one is listed without a picture: generated cover art says
 *               nothing a reader can check, so the old covers are no longer shown.
 *   imgSize     [width, height] of that file in pixels: the page keeps its place before it loads
 *               (a test compares these numbers with the file)
 *   imgFit      "figure" for a chart or diagram, shown whole on a white sheet of fixed proportions;
 *               a capture keeps its own proportions and is never cropped
 *   clip        { mp4, webm, size: [width, height], seconds, shows }: a silent recording of the
 *               live demo (demoLink), a few seconds long, of the same proportions as the picture
 *               and as the cover of the project's page. It plays over the picture when a mouse
 *               rests on it or from its button, and is fetched at that moment only; the larger
 *               view of the picture plays it in its own size, with controls. Filmed from
 *               the real demo, never staged; both files stay under 1 MB (tests check sizes and
 *               proportions). `local: true` when the project has no demo online and was filmed
 *               on a local run. `shows` says in one sentence what happens in it, in both languages,
 *               for a visitor who cannot see it.
 *               { live, seconds, shows } instead: a demo drawn in the page (`live` names it, see
 *               LIVE in components/ui.js), for a project whose work cannot run online. It plays
 *               over the picture the same way, in rounds of `seconds`, and `shows` says what it
 *               is, never more than it is.
 *
 * Links:
 *   ghLink      public repository (must not answer 404 to an anonymous visitor)
 *   privateRepo the repository exists but is private: the card shows a badge
 *               instead of a dead link. When the repo goes public, replace
 *               `privateRepo: true` with its `ghLink`.
 *   repos       instead of ghLink/privateRepo, for a card that groups several
 *               projects: [{ label, ghLink }] or [{ label, privateRepo: true }],
 *               label being a string or { en, fr }
 *   demoLink    live demo, video or notebook; checked by opening it, not by its HTTP status
 *               (a page can answer 200 while its database is paused)
 *   demoLabel   optional { en, fr } name for demoLink when it is not a live demo
 *   demoLang    "fr" when the demo speaks only French: the English link says "(in French)"
 *   demoNote    optional { en, fr } sentence saying how the demo differs from the project; the site
 *               assistant and llms.txt repeat it, the description and the project's page say it too
 *   moreLinks   optional [{ label: { en, fr }, href, hrefEn? }], e.g. a report; hrefEn is its English page
 *   collabLink  "open an issue" link, only for public repositories
 *
 * Texts:
 *   title       "Name — what it is": the list shows the name, then the rest as a subtitle
 *   description free text, then "**Tech stack:** a, b, c" ("**Technologies utilisées :**" in French).
 *   summary     { en, fr }, the line shown in lists: what the project is, then one result or checked
 *               fact, a failure included. Thirty words at most (a test counts them), and every figure
 *               is one the README of the project gives, as written there.
 *
 * A project with a longer write-up (data/studies.js) has its own page, /project/<id>; the others
 * are reached at /project#p-<id>. Use projectHref() rather than building either address by hand.
 */
import { studies } from "./studies";
import cypherImg from "../Assets/Projects/real/verified-cypher.webp";
import pulserouteImg from "../Assets/Projects/real/pulseroute.webp";
import welcomeLyonImg from "../Assets/Projects/real/welcome-to-lyon.webp";
import parisImg from "../Assets/Projects/real/paris.webp";
import mondeImg from "../Assets/Projects/real/monde-de-yani.webp";
import hemicycleImg from "../Assets/Projects/real/hemicycle-12.webp";
import xaiGraphImg from "../Assets/Projects/real/xai-graph-demo.webp";
import aisImg from "../Assets/Projects/real/ais-map.webp";
import pointCloudImg from "../Assets/Projects/real/point-cloud-3d.webp";
import subsenseImg from "../Assets/Projects/real/subsense.webp";
import subsenseClipMp4 from "../Assets/Projects/real/subsense-clip.mp4";
import subsenseClipWebm from "../Assets/Projects/real/subsense-clip.webm";
import pointCloudClipMp4 from "../Assets/Projects/real/point-cloud-3d-clip.mp4";
import pointCloudClipWebm from "../Assets/Projects/real/point-cloud-3d-clip.webm";
import graphImg from "../Assets/Projects/real/coloration-tons-graph.webp";
import portfolioImg from "../Assets/Projects/real/portfolio-home.webp";
import neutraviewImg from "../Assets/Projects/real/neutraview-demo.webp";
import ragImg from "../Assets/Projects/real/rag-master1-evaluation.webp";
import cineAgentImg from "../Assets/Projects/real/cine-agent-demo.webp";
import aiguilleurImg from "../Assets/Projects/real/aiguilleur-overview.webp";
import topkSmoothingImg from "../Assets/Projects/real/topk-smoothing.webp";
import topkSmoothingClipMp4 from "../Assets/Projects/real/topk-smoothing-clip.mp4";
import topkSmoothingClipWebm from "../Assets/Projects/real/topk-smoothing-clip.webm";
import angryReproImg from "../Assets/Projects/real/angry-repro-demo.webp";
import nutrimindImg from "../Assets/Projects/real/nutrimind-coach.webp";
import mindImg from "../Assets/Projects/real/the-mind.webp";
import mindClipMp4 from "../Assets/Projects/real/the-mind-clip.mp4";
import mindClipWebm from "../Assets/Projects/real/the-mind-clip.webm";
import linkedinImg from "../Assets/Projects/real/linkedin-chat-clip.webp";
import ecommerceImg from "../Assets/Projects/real/ecommerce-panier.webp";
import drolImg from "../Assets/Projects/real/drol.webp";
import drolClipMp4 from "../Assets/Projects/real/drol-clip.mp4";
import drolClipWebm from "../Assets/Projects/real/drol-clip.webm";
import poissonImg from "../Assets/Projects/real/poisson-web.webp";
import hemicycleClipMp4 from "../Assets/Projects/real/hemicycle-12-clip.mp4";
import hemicycleClipWebm from "../Assets/Projects/real/hemicycle-12-clip.webm";
import ragClipMp4 from "../Assets/Projects/real/rag-master1-clip.mp4";
import ragClipWebm from "../Assets/Projects/real/rag-master1-clip.webm";
import lyonClipMp4 from "../Assets/Projects/real/lyonbynight-clip.mp4";
import lyonClipWebm from "../Assets/Projects/real/lyonbynight-clip.webm";
import bookbotClipMp4 from "../Assets/Projects/real/bookbot-clip.mp4";
import bookbotClipWebm from "../Assets/Projects/real/bookbot-clip.webm";
import serieClipMp4 from "../Assets/Projects/real/serie-clip.mp4";
import serieClipWebm from "../Assets/Projects/real/serie-clip.webm";
import aisClipMp4 from "../Assets/Projects/real/ais-clip.mp4";
import aisClipWebm from "../Assets/Projects/real/ais-clip.webm";
import moviecardClipMp4 from "../Assets/Projects/real/moviecard-clip.mp4";
import moviecardClipWebm from "../Assets/Projects/real/moviecard-clip.webm";
import aiguilleurClipMp4 from "../Assets/Projects/real/aiguilleur-clip.mp4";
import aiguilleurClipWebm from "../Assets/Projects/real/aiguilleur-clip.webm";
import linkedinClipMp4 from "../Assets/Projects/real/linkedin-chat-clip.mp4";
import linkedinClipWebm from "../Assets/Projects/real/linkedin-chat-clip.webm";
import xaiGraphClipMp4 from "../Assets/Projects/real/xai-graph-clip.mp4";
import xaiGraphClipWebm from "../Assets/Projects/real/xai-graph-clip.webm";
import shieldClipMp4 from "../Assets/Projects/real/shield-clip.mp4";
import shieldClipWebm from "../Assets/Projects/real/shield-clip.webm";
import neutraviewClipMp4 from "../Assets/Projects/real/neutraview-clip.mp4";
import neutraviewClipWebm from "../Assets/Projects/real/neutraview-clip.webm";
import angryReproClipMp4 from "../Assets/Projects/real/angry-repro-clip.mp4";
import angryReproClipWebm from "../Assets/Projects/real/angry-repro-clip.webm";
import graphClipMp4 from "../Assets/Projects/real/coloration-tons-graph-clip.mp4";
import graphClipWebm from "../Assets/Projects/real/coloration-tons-graph-clip.webm";
import nutrimindClipMp4 from "../Assets/Projects/real/nutrimind-clip.mp4";
import nutrimindClipWebm from "../Assets/Projects/real/nutrimind-clip.webm";
import poissonClipMp4 from "../Assets/Projects/real/poisson-clip.mp4";
import poissonClipWebm from "../Assets/Projects/real/poisson-clip.webm";
import cineAgentClipMp4 from "../Assets/Projects/real/cine-agent-clip.mp4";
import cineAgentClipWebm from "../Assets/Projects/real/cine-agent-clip.webm";
import portfolioClipMp4 from "../Assets/Projects/real/portfolio-clip.mp4";
import portfolioClipWebm from "../Assets/Projects/real/portfolio-clip.webm";
import verifiedCypherClipMp4 from "../Assets/Projects/real/verified-cypher-clip.mp4";
import verifiedCypherClipWebm from "../Assets/Projects/real/verified-cypher-clip.webm";
import pulserouteClipMp4 from "../Assets/Projects/real/pulseroute-clip.mp4";
import pulserouteClipWebm from "../Assets/Projects/real/pulseroute-clip.webm";
import hackathonClipMp4 from "../Assets/Projects/real/hackathon-clip.mp4";
import hackathonClipWebm from "../Assets/Projects/real/hackathon-clip.webm";
import hackathonClipImg from "../Assets/Projects/real/hackathon-clip.webp";
import bookRecClipImg from "../Assets/Projects/real/book-rec-clip.webp";
import cheatClipMp4 from "../Assets/Projects/real/cheat-clip.mp4";
import cheatClipWebm from "../Assets/Projects/real/cheat-clip.webm";
import cheatClipImg from "../Assets/Projects/real/cheat-clip.webp";
import spamClipMp4 from "../Assets/Projects/real/spam-clip.mp4";
import spamClipWebm from "../Assets/Projects/real/spam-clip.webm";
import spamClipImg from "../Assets/Projects/real/spam-clip.webp";
import lyonClipImg from "../Assets/Projects/real/lyon-clip.webp";
import serieClipImg from "../Assets/Projects/real/serie-clip.webp";
import movieCardClipImg from "../Assets/Projects/real/movie-card-clip.webp";
import movieQuotesClipMp4 from "../Assets/Projects/real/movie-quotes-clip.mp4";
import movieQuotesClipWebm from "../Assets/Projects/real/movie-quotes-clip.webm";
import movieQuotesClipImg from "../Assets/Projects/real/movie-quotes-clip.webp";
import welcomeToLyonClipMp4 from "../Assets/Projects/real/welcome-to-lyon-clip.mp4";
import welcomeToLyonClipWebm from "../Assets/Projects/real/welcome-to-lyon-clip.webm";
import parisClipMp4 from "../Assets/Projects/real/paris-clip.mp4";
import parisClipWebm from "../Assets/Projects/real/paris-clip.webm";
import campusConnectClipMp4 from "../Assets/Projects/real/campus-connect-clip.mp4";
import campusConnectClipWebm from "../Assets/Projects/real/campus-connect-clip.webm";
import campusConnectClipImg from "../Assets/Projects/real/campus-connect-clip.webp";
import shieldClipImg from "../Assets/Projects/real/shield-clip.webp";
import pontifexClipMp4 from "../Assets/Projects/real/pontifex-clip.mp4";
import pontifexClipWebm from "../Assets/Projects/real/pontifex-clip.webm";
import pontifexClipImg from "../Assets/Projects/real/pontifex-clip.webp";
import mondeDeYaniClipMp4 from "../Assets/Projects/real/monde-de-yani-clip.mp4";
import mondeDeYaniClipWebm from "../Assets/Projects/real/monde-de-yani-clip.webm";
import question2ClipMp4 from "../Assets/Projects/real/question2-clip.mp4";
import question2ClipWebm from "../Assets/Projects/real/question2-clip.webm";
import question2ClipImg from "../Assets/Projects/real/question2-clip.webp";
import ecommerceClipMp4 from "../Assets/Projects/real/ecommerce-clip.mp4";
import ecommerceClipWebm from "../Assets/Projects/real/ecommerce-clip.webm";
import bucketSortClipMp4 from "../Assets/Projects/real/bucket-sort-clip.mp4";
import bucketSortClipWebm from "../Assets/Projects/real/bucket-sort-clip.webm";
import bucketSortClipImg from "../Assets/Projects/real/bucket-sort-clip.webp";
import oracleBdClipMp4 from "../Assets/Projects/real/oracle-bd-clip.mp4";
import oracleBdClipWebm from "../Assets/Projects/real/oracle-bd-clip.webm";
import oracleBdClipImg from "../Assets/Projects/real/oracle-bd-clip.webp";
import boutiqueFleursClipMp4 from "../Assets/Projects/real/boutique-fleurs-clip.mp4";
import boutiqueFleursClipWebm from "../Assets/Projects/real/boutique-fleurs-clip.webm";
import boutiqueFleursClipImg from "../Assets/Projects/real/boutique-fleurs-clip.webp";

export const CATEGORIES = [
  { id: "all",      en: "All",                fr: "Tous" },
  { id: "agentic",  en: "Agents and LLM",     fr: "Agents et LLM" },
  { id: "ml",       en: "ML and data",        fr: "ML et données" },
  { id: "web",      en: "Web and apps",       fr: "Web et applications" },
  { id: "academic", en: "University work",    fr: "Travaux universitaires" },
  { id: "else",     en: "Games and creative", fr: "Jeux et créatif" },
];

/*
 * Featured selection ("à la une"), in display order on the home page.
 * Each of these cards also carries `featured: true` and has a detailed write-up in studies.js.
 * WhyPath joins once its supervisor agrees, SHIELD once its RL and LLM part is done,
 * Amazigh Odyssey once it has a demo video.
 */
export const FEATURED_IDS = ["course-assistant-m1", "aiguilleur", "verified-cypher", "point-cloud-3d", "hemicycle-12"];

/** Address of a project's own page, for the projects that have a write-up (undefined for the others). */
export const pageOf = (project) => (studies[project.id] ? `/project/${project.id}` : undefined);

/** Where a project is read on the site: its own page when it has one, else its entry in the list. */
export const projectHref = (project) => pageOf(project) || `/project#p-${project.id}`;

/** The projects that have a page, in reading order: the featured ones first. */
export const studied = () => {
  const ids = [...FEATURED_IDS, ...Object.keys(studies)].filter((id, index, all) => studies[id] && all.indexOf(id) === index);
  return ids.map((id) => projects.find((project) => project.id === id)).filter(Boolean);
};

/** Public repository URLs of a card, whether it has one repository or several. */
export const publicRepoLinks = (project) =>
  [project.ghLink, ...(project.repos || []).map((repo) => repo.ghLink)].filter(Boolean);

export const projects = [
  /* Reading order: what an AI engineering recruiter should see first comes first (decision of 2026-12-24). */
  /* ── Agents, LLM and RAG, with measured results ────── */
  {
    // One card for two repositories: 12 Angry Agents is the first version (decision of 2026-12-11).
    id: "hemicycle-12",
    imgPath: hemicycleImg,
    imgSize: [1440, 900],
    clip: {
      mp4: hemicycleClipMp4,
      webm: hemicycleClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Replayed at speed, twelve AI agents debate retirement at 60 and vote. Then the graph of who answers whom, the gap between the models and French polls, and 100 simulated citizens over three rounds.",
        fr: "Rejouée en accéléré, une séance où douze agents IA débattent de la retraite à 60 ans et votent. Puis qui répond à qui, l'écart avec les sondages, et 100 citoyens simulés sur trois tours.",
      },
    },
    category: "agentic",
    featured: true,
    title: {
      en: "Hémicycle 12 — Multi-agent simulation of French political deliberation",
      fr: "Hémicycle 12 — Simulation multi-agents de délibération politique française",
    },
    summary: {
      en: "Twelve AI commissioners debate and vote on bills. Pilot result: the model does not guess a citizen's vote from the profile alone, it infers it from a neighbouring opinion.",
      fr: "Douze commissaires IA débattent et votent des projets de loi. Résultat pilote : le modèle ne devine pas le vote d'après le profil seul, il le déduit d'une opinion voisine.",
    },
    description: {
      en: "12 AI commissioners (parties, unions, employers, Constitutional Council, Court of Audit), served by 7 LLM providers and grounded by RAG in institutional reports, debate and vote on the flagship bills of the French presidential race. Live D3 dashboard: convergence, entropy, polarisation, influence (PageRank, Louvain). Master's research thesis in progress: what LLMs really simulate of the electorate (citizens drawn from the INSEE census). The online demo replays two recorded sessions: one with twelve models and documents, one with a single model (Qwen3-235B, hosted by DeepInfra) and no documents. Visitors can also start a live session on one of five bills, played by Gemini 3.5 Flash, without documents and within quotas.\n**First version, 12 Angry Agents:** twelve geopolitical personas on 9 model families, optional RAG with Qdrant over a small corpus of synthetic notes. With a single model, 2 of the 5 recorded debates converged (two different models): too few to conclude on the effect of mixing models or of RAG.\n\n**Tech stack:** Python, FastAPI, WebSocket, LiteLLM, Pydantic, Qdrant, PostgreSQL, NetworkX, D3.js, Docker, pytest, GitHub Actions",
      fr: "12 commissaires IA (partis, syndicats, patronat, Conseil constitutionnel, Cour des comptes), servis par 7 fournisseurs de LLM et ancrés par RAG dans des rapports institutionnels, débattent et votent sur les projets de loi phares de la présidentielle. Tableau de bord D3 en direct : convergence, entropie, polarisation, influence (PageRank, Louvain). Mémoire de master recherche en cours : ce que les LLM simulent vraiment de l'électorat (citoyens tirés du recensement INSEE). La démo en ligne rejoue deux séances enregistrées : l'une avec douze modèles et des documents, l'autre avec un seul modèle (Qwen3-235B, hébergé par DeepInfra), sans document. On peut aussi y lancer une séance en direct sur l'un de cinq projets de loi, jouée par Gemini 3.5 Flash, sans document et dans la limite de quotas.\n**Première version, 12 Angry Agents :** douze personas géopolitiques sur 9 familles de modèles, RAG Qdrant facultatif sur un petit corpus de notes synthétiques. Avec un seul modèle, 2 des 5 débats enregistrés ont convergé (deux modèles différents) : trop peu pour conclure sur l'effet du mélange de modèles ou du RAG.\n\n**Technologies utilisées :** Python, FastAPI, WebSocket, LiteLLM, Pydantic, Qdrant, PostgreSQL, NetworkX, D3.js, Docker, pytest, GitHub Actions",
    },
    repos: [
      { label: "Hémicycle 12", ghLink: "https://github.com/yanimohellebi26/hemicycle-12" },
      { label: "12 Angry Agents (v1)", ghLink: "https://github.com/yanimohellebi26/12_angry_man_geopol" },
    ],
    // Two recorded sessions replayed, and a live one by Gemini in a Vercel function, within quotas.
    demoLink: "https://hemicycle-12.vercel.app",
    // The pages are translated, the debates stay in the language they were held in.
    demoLinkEn: "https://hemicycle-12.vercel.app/en.html",
    demoLabel: { en: "Watch a debate (in French)", fr: "Suivre un débat" },
    demoNote: {
      en: "The online demo replays two recorded sessions: one with twelve models and documents, one with a single model (Qwen3-235B, hosted by DeepInfra) and no documents. Visitors can also start a live session on one of five bills, played by Gemini 3.5 Flash, without documents and within quotas.",
      fr: "La démo en ligne rejoue deux séances enregistrées : l'une avec douze modèles et des documents, l'autre avec un seul modèle (Qwen3-235B, hébergé par DeepInfra), sans document. On peut aussi y lancer une séance en direct sur l'un de cinq projets de loi, jouée par Gemini 3.5 Flash, sans document et dans la limite de quotas.",
    },
    moreLinks: [
      // Static replay of three recorded 12-agent geopolitical debates: no key, no backend.
      { label: { en: "Demo: 12 Angry Agents (v1)", fr: "Démo : 12 Angry Agents (v1)" }, href: "https://12-angry-agents.vercel.app", hrefEn: "https://12-angry-agents.vercel.app/en.html" },
    ],
  },
  {
    // One card for two repositories: RAG-Master1 (version 1), RAG-M1 (version 2), decision of 2026-12-11.
    id: "course-assistant-m1",
    imgPath: ragImg,
    imgSize: [1440, 900],
    clip: {
      mp4: ragClipMp4,
      webm: ragClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A question gets a cited answer, with its source passage highlighted. Search by words misses that passage, a second question is reported as absent from the course, then the scores appear. Waits are cut.",
        fr: "Une question reçoit une réponse citée, passage source surligné. La recherche par mots rate ce passage, une autre question est signalée absente du cours, puis viennent les scores. Attentes coupées.",
      },
    },
    category: "agentic",
    featured: true,
    title: {
      en: "M1 Course Assistant — From evaluated RAG to multi-agent",
      fr: "Assistant de cours M1 — Du RAG évalué au multi-agents",
    },
    summary: {
      en: "RAG over Master 1 courses, with cited answers. On 80 public questions, retrieval raises completeness from 88.7% to 100%, but hybrid search does not beat semantic search alone.",
      fr: "RAG sur les cours du master 1, réponses sourcées. Sur 80 questions publiques, la recherche porte la complétude de 88,7 % à 100 %, mais l'hybride ne bat pas la sémantique seule.",
    },
    description: {
      en: "A study assistant for the Master 1 Computer Science courses (Université de Bourgogne), in two versions.\n**v1, evaluated RAG (RAG-Master1):** hybrid BM25 + semantic search over ChromaDB, streamed answers with cited sources, a public benchmark of 80 questions comparing four retrieval set-ups, and an MCP server that exposes the course search.\n**v2, multi-agent (RAG-M1):** an LLM orchestrator hands each question to six specialised agents (course, notes, exercises, quizzes, Angular, research); bge-m3 in Qdrant, cross-encoder re-ranking. On 72 requests judged blind, it does no better than a single prompt (29 wins against 31, 12 ties) and makes 3.7 times as many model calls.\nThe online demo searches 82 Wikipedia articles by meaning, not the course files, and Gemini 3.5 Flash-Lite writes an answer in which each sentence points to its passage.\n\n**Tech stack:** Python, Flask, FastAPI, LangChain, ChromaDB, Qdrant, Gemini (Vertex AI), BGE-M3, GitHub Copilot SDK, MCP, React, Docker, pytest, GitHub Actions",
      fr: "Assistant de révision pour les cours du Master 1 Informatique (Université de Bourgogne), en deux versions.\n**v1, RAG évalué (RAG-Master1) :** recherche hybride BM25 + sémantique sur ChromaDB, réponses en streaming avec sources citées, banc d'essai public de 80 questions comparant quatre variantes, et serveur MCP qui expose la recherche dans les cours.\n**v2, multi-agents (RAG-M1) :** un orchestrateur LLM confie chaque question à six agents spécialisés (cours, fiches, exercices, quiz, Angular, recherche) ; bge-m3 dans Qdrant, re-ranking par cross-encoder. Sur 72 demandes jugées à l'aveugle, il ne fait pas mieux qu'un seul prompt (29 préférences contre 31, 12 égalités), avec 3,7 fois plus d'appels au modèle.\nLa démo en ligne cherche par le sens dans 82 articles de Wikipédia, pas dans les cours, et Gemini 3.5 Flash-Lite rédige une réponse dont chaque phrase renvoie à son passage.\n\n**Technologies utilisées :** Python, Flask, FastAPI, LangChain, ChromaDB, Qdrant, Gemini (Vertex AI), BGE-M3, SDK GitHub Copilot, MCP, React, Docker, pytest, GitHub Actions",
    },
    repos: [
      { label: "RAG-Master1 (v1)", ghLink: "https://github.com/yanimohellebi26/RAG-Master1" },
      { label: "RAG-M1 (v2)", ghLink: "https://github.com/yanimohellebi26/RAG-M1" },
    ],
    // Semantic search over the 339 passages of the public benchmark, answer written by Gemini 3.5 Flash-Lite.
    demoLink: "https://rag-master1.vercel.app",
    demoLinkEn: "https://rag-master1.vercel.app/?lang=en",
    demoNote: {
      en: "The online demo searches 82 Wikipedia articles by meaning, not the course files, and Gemini 3.5 Flash-Lite writes an answer in which each sentence points to its passage.",
      fr: "La démo en ligne cherche par le sens dans 82 articles de Wikipédia, pas dans les cours, et Gemini 3.5 Flash-Lite rédige une réponse dont chaque phrase renvoie à son passage.",
    },
  },
  {
    id: "aiguilleur",
    imgPath: aiguilleurImg,
    imgSize: [1440, 900],
    clip: {
      mp4: aiguilleurClipMp4,
      webm: aiguilleurClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A replayed call falls back from Anthropic to OpenAI, another is served from the cache at no cost, a provider is cut off in the middle of the traffic, then an agent run shows its steps.",
        fr: "Un appel rejoué passe d'Anthropic à OpenAI, un autre est servi par le cache sans coût, un fournisseur est coupé en plein trafic, puis l'exécution d'un agent montre ses étapes.",
      },
    },
    category: "agentic",
    featured: true,
    title: {
      en: "Aiguilleur — Multi-provider LLM gateway on Cassandra and Redis",
      fr: "Aiguilleur — Passerelle LLM multi-fournisseurs sur Cassandra et Redis",
    },
    summary: {
      en: "OpenAI-compatible gateway on Redis and Cassandra: quotas, budgets, cache, failover, agent traces. It adds 6.9 ms per call (median, one client, simulated providers).",
      fr: "Passerelle compatible OpenAI sur Redis et Cassandra : quotas, budgets, cache, repli, traces d'agents. Elle ajoute 6,9 ms par appel (médiane, un client, fournisseurs simulés).",
    },
    description: {
      en: "Multi-provider LLM gateway built for the Master 2 IASD NoSQL course (Université Paris Dauphine-PSL) and extended with an OpenAI-compatible HTTP API (`/v1/chat/completions`, `/v1/models`, sessions, traces). Redis handles every per-call lookup (key profiles, quotas, running team budgets, model catalogue indexes, response cache, sessions, leaderboards, open agent spans), while Cassandra stores the reference tables and append-only call and trace logs. Includes connectors for OpenAI-compatible and Anthropic Messages APIs (simulated providers by default), a Streamlit interface, 11 integration scenarios, 6 experiments, 5 distributed architecture studies, load benchmarks (193,762 requests, 0 errors, up to 2,037 req/s cached), 117 pytest tests, an 11-page report and a static replay site. The data set also holds 91,028 real calls imported from Hémicycle 12 (7 providers, €83.26): they were not routed by this gateway.\n\n**Tech stack:** Python, FastAPI, Uvicorn, Apache Cassandra, Redis, Docker, Streamlit, OpenAI API, Anthropic API, pytest",
      fr: "Passerelle LLM multi-fournisseurs réalisée pour le cours de bases de données NoSQL du Master 2 IASD (Université Paris Dauphine-PSL), étendue par une API HTTP compatible OpenAI (`/v1/chat/completions`, `/v1/models`, sessions, traces). Redis porte tout ce qui est consulté à chaque appel (profils de clés, quotas, budgets en cours, index du catalogue, cache de réponses, sessions, classements, spans d'agents ouverts), tandis que Cassandra conserve la référence et les journaux d'appels et de traces. Comprend des connecteurs OpenAI et Anthropic Messages (fournisseurs simulés par défaut), une interface Streamlit, 11 scénarios d'intégration, 6 expériences, 5 études distribuées, des essais de charge (193 762 requêtes, 0 erreur, jusqu'à 2 037 appels/s en cache), 117 tests pytest, un rapport de 11 pages et un site de relecture statique. Le jeu de données contient aussi 91 028 appels réels importés d'Hémicycle 12 (7 fournisseurs, 83,26 €) : ils ne sont pas passés par cette passerelle.\n\n**Technologies utilisées :** Python, FastAPI, Uvicorn, Apache Cassandra, Redis, Docker, Streamlit, API OpenAI, API Anthropic, pytest",
    },
    ghLink: "https://github.com/yanimohellebi26/aiguilleur",
    // Static replay of a recorded local run: no server, no database, no API key.
    demoLink: "https://aiguilleur-indol.vercel.app",
    demoLinkEn: "https://aiguilleur-indol.vercel.app/?lang=en",
    moreLinks: [
      {
        label: { en: "Report (PDF, 11 pages, in French)", fr: "Rapport (PDF, 11 pages)" },
        href: "https://github.com/yanimohellebi26/aiguilleur/raw/main/rapport/rapport.pdf",
      },
    ],
  },
  {
    id: "verified-cypher",
    imgPath: cypherImg,
    imgSize: [1440, 900],
    clip: {
      mp4: verifiedCypherClipMp4,
      webm: verifiedCypherClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A rewritten query that drops DISTINCT returns 2 instead of 1 on a graph of 5 nodes, two of the four checks miss it, then a second faulty pair and a correct rewrite are judged.",
        fr: "Une requête réécrite sans DISTINCT renvoie 2 au lieu de 1 sur un graphe de 5 nœuds, deux des quatre contrôles la manquent, puis une autre paire fautive et une réécriture correcte sont jugées.",
      },
    },
    category: "agentic",
    featured: true,
    title: {
      en: "CypherTune — Verified LLM rewriting of Neo4j queries",
      fr: "CypherTune — Réécriture vérifiée de requêtes Neo4j par LLM",
    },
    summary: {
      en: "A language model rewrites slow Cypher queries; a checker looks for a small graph that proves the rewrite wrong. It caught all 18 wrong rewrites set aside for the test.",
      fr: "Un modèle de langage réécrit des requêtes Cypher lentes ; un vérificateur cherche un petit graphe qui prouve l'erreur. Il a repéré les 18 réécritures fausses réservées au test.",
    },
    description: {
      en: "CypherTune asks a language model for faster versions of a read-only Cypher query and keeps one only if it returns the same rows on the target database, resists a search for counterexamples on small graphs, and is measurably faster. Comparing results on the target database alone let through 44 to 55% of the wrong rewrites in two pilots on LDBC SNB BI. Graphs proposed by a language model, counted only when Neo4j itself returns different rows, caught all 18 wrong rewrites held out for the test, with no false alarm on the 6 correct ones. The online demo shows the 24 pairs of queries: you decide whether they are equivalent, then see the graph that separates them. Passing the checks is not a proof of equivalence. Available as a command line and an MCP server.\n\n**Tech stack:** Python, Neo4j 5, Cypher, Gemini, gpt-oss-120b, Vertex AI, MCP, LDBC SNB, pytest, GitHub Actions",
      fr: "CypherTune demande à un modèle de langage des versions plus rapides d'une requête Cypher en lecture seule et n'en garde une que si elle rend les mêmes lignes sur la base cible, résiste à une recherche de contre-exemples sur de petits graphes et se mesure plus rapide. Comparer les résultats sur la seule base cible laissait passer 44 à 55 % des réécritures fausses dans deux pilotes sur LDBC SNB BI. Des graphes proposés par un modèle de langage, comptés seulement quand Neo4j rend lui-même des lignes différentes, ont repéré les 18 réécritures fausses réservées au test, sans fausse alerte sur les 6 correctes. La démo en ligne montre les 24 paires de requêtes : vous dites si elles sont équivalentes, puis vous voyez le graphe qui les sépare. Passer les contrôles n'est pas une preuve d'équivalence. S'utilise en ligne de commande ou comme serveur MCP.\n\n**Technologies utilisées :** Python, Neo4j 5, Cypher, Gemini, gpt-oss-120b, Vertex AI, MCP, LDBC SNB, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/verified-cypher-rewriting",
    demoLink: "https://verified-cypher-rewriting.vercel.app",
  },
  {
    id: "pulseroute",
    imgPath: pulserouteImg,
    imgSize: [1440, 900],
    clip: {
      mp4: pulserouteClipMp4,
      webm: pulserouteClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Two recorded situations: the first route stops until a person approves it, the second is clear with 6 of 8 votes. The table of eight votes follows, then the rule and the JSON sent to the software.",
        fr: "Deux situations enregistrées : la première voie s'arrête jusqu'à l'accord d'une personne, la seconde est libre avec 6 votes sur 8. Viennent le tableau des huit votes, puis la règle et le JSON envoyé au logiciel.",
      },
    },
    category: "agentic",
    title: {
      en: "PulseRoute — When should an agent wait for a person?",
      fr: "PulseRoute — Quand un agent doit-il attendre un humain ?",
    },
    summary: {
      en: "A model proposes three actions, eight separate calls vote, and a fixed rule decides whether a person must approve. 11 of 15 test situations took the expected route.",
      fr: "Un modèle propose trois actions, huit appels séparés votent, et une règle fixe décide si un humain doit valider. 11 situations de test sur 15 ont suivi la voie attendue.",
    },
    description: {
      en: "PulseRoute reads a situation written in plain words and decides whether the next action can start or must wait for a person. Gemini writes three actions, each quoting the words it relies on; the server drops any quotation that is not in the text. Eight separate calls then vote, with the actions in another order each time, and a rule written in the code turns the count into a route. On 15 situations labelled before the first run, 11 routes match the label; the 4 misses are risky situations that were cleared, and the README explains them. Two earlier runs gave 10 and 12. The median answer took 2.3 s.\n\n**Tech stack:** Node.js, JavaScript, Gemini (Vertex AI), Vercel, GitHub Actions",
      fr: "PulseRoute lit une situation écrite en langage courant et décide si l'action suivante peut partir ou doit attendre un humain. Gemini écrit trois actions, chacune citant les mots sur lesquels elle s'appuie ; le serveur écarte toute citation absente du texte. Huit appels séparés votent ensuite, avec les actions dans un autre ordre à chaque fois, et une règle écrite dans le code transforme le compte en voie. Sur 15 situations étiquetées avant le premier essai, 11 voies correspondent à l'étiquette ; les 4 erreurs sont des situations à risque laissées passer, et le README les explique. Deux essais précédents avaient donné 10 et 12. La réponse médiane a pris 2,3 s.\n\n**Technologies utilisées :** Node.js, JavaScript, Gemini (Vertex AI), Vercel, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/pulseroute",
    demoLink: "https://pulseroute-tawny.vercel.app",
  },
  /* ── Machine learning and research ─────────────────── */
  {
    // One card for three repositories (decision of 2026-12-11).
    id: "point-cloud-3d",
    imgPath: pointCloudImg,
    imgSize: [1440, 900],
    clip: {
      mp4: pointCloudClipMp4,
      webm: pointCloudClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "On a LiDAR street in Lille, a line slides between human labels and prediction, then errors show in red. In Paris, Point Transformer V3 averages 89.1% mIoU against 58.4% for PointNet++.",
        fr: "Sur une rue de Lille au LiDAR, une ligne glisse entre annotation humaine et prédiction, puis les erreurs passent en rouge. À Paris, Point Transformer V3 atteint 89,1 % de mIoU en moyenne contre 58,4 % pour PointNet++.",
      },
    },
    category: "ml",
    featured: true,
    title: {
      en: "3D Vision on Point Clouds — Urban scenes, houses, cubes",
      fr: "Vision 3D sur nuages de points — Scènes urbaines, maisons, cubes",
    },
    summary: {
      en: "Gives each point of a lidar survey its class. On Paris, after training on Lille only: 89.1% mIoU for Point Transformer V3, against 58.4% for PointNet++ (three runs each).",
      fr: "Donne sa classe à chaque point d'un relevé lidar. Sur Paris, après entraînement à Lille seulement : 89,1 % de mIoU pour Point Transformer V3, contre 58,4 % pour PointNet++ (trois entraînements chacun).",
    },
    description: {
      en: "Three per-point semantic segmentation projects, started during a research internship (LE2I, Université de Bourgogne).\n**City:** lidar scans of streets in Paris and Lille (Paris-Lille-3D benchmark), each point labelled into one of 9 classes, ground included. Point Transformer V3, initialised with the pretrained Utonia weights, is fine-tuned on three streets and scored on the fourth, whole street: 89.1 ± 1.9% mIoU on Paris over three trainings on Lille only, against 58.4 ± 0.3% for the 2025 PointNet++ retrained on the same streets. Without the pretrained weights, the same network gets 78.9% (one training). The online demo spins zones of both test streets: ground truth, both models' predictions and errors.\n**Houses:** PointNet and PointNet++ label every point of 3D houses generated with Blender's Python API as wall, door, window or roof (100 houses with rectangular, L and U plans, and 185 Italian-style houses); PointNet++ is rewritten in pure PyTorch. On the 29 Italian-style test houses it labels 88.3% of points correctly, against 68.2% for PointNet (mean of three trainings). The online demo pulls eight of these houses apart by predicted part; a Colab notebook trains the model with nothing to install.\n**Cubes:** a synthetic testbed (noise, random rotations) for PointNet with a T-Net and a hand-written KPConv. The first version stayed close to chance, because the faces were labelled before rotation and a cube has 24 symmetries. Labelled after rotation, PointNet reaches 83.1 ± 9.6% over three seeds (93.9% for the best one, used in the demo) and KPConv 91.6 ± 0.7%; a plain geometric fit does 97.7%. The online demo runs in the browser with ONNX Runtime Web.\n\n**Tech stack:** Python, PyTorch, Point Transformer V3, PointNet, PointNet++, KPConv, ONNX Runtime Web, Blender (Python API), NumPy, Matplotlib, pytest, GitHub Actions",
      fr: "Trois projets de segmentation sémantique point par point, commencés pendant un stage de recherche (LE2I, Université de Bourgogne).\n**Ville :** relevés lidar de rues de Paris et de Lille (Paris-Lille-3D, version du benchmark), chaque point rangé dans l'une de 9 classes, sol compris. Point Transformer V3, initialisé avec les poids pré-entraînés Utonia, est affiné sur trois rues et noté sur la quatrième, entière : 89,1 ± 1,9 % de mIoU sur Paris, sur trois entraînements à Lille seulement, contre 58,4 ± 0,3 % pour le PointNet++ de 2025 réentraîné sur les mêmes rues. Sans les poids pré-entraînés, le même réseau obtient 78,9 % (un entraînement). La démo en ligne fait tourner des zones des deux rues de test : vérité terrain, prédictions des deux modèles et erreurs.\n**Maisons :** PointNet et PointNet++ étiquettent chaque point de maisons 3D générées avec l'API Python de Blender en mur, porte, fenêtre ou toit (100 maisons à plan rectangulaire, en L ou en U, et 185 maisons « italiennes ») ; PointNet++ est réécrit en PyTorch pur. Sur les 29 maisons « italiennes » de test, il classe bien 88,3 % des points, contre 68,2 % pour PointNet (moyenne de trois entraînements). La démo en ligne démonte huit de ces maisons selon la pièce prédite ; un notebook Colab entraîne le modèle sans rien installer.\n**Cubes :** banc d'essai synthétique (bruit, rotations aléatoires) pour PointNet avec T-Net et un KPConv écrit à la main. La première version restait proche du hasard : les faces étaient étiquetées avant la rotation, et un cube a 24 symétries. Étiqueté après la rotation, PointNet atteint 83,1 ± 9,6 % sur trois graines (93,9 % pour la meilleure, celle de la démo) et KPConv 91,6 ± 0,7 % ; un simple ajustement géométrique fait 97,7 %. La démo en ligne tourne dans le navigateur avec ONNX Runtime Web.\n\n**Technologies utilisées :** Python, PyTorch, Point Transformer V3, PointNet, PointNet++, KPConv, ONNX Runtime Web, Blender (API Python), NumPy, Matplotlib, pytest, GitHub Actions",
    },
    demoLink: "https://segmentation-semantique.vercel.app",
    demoLinkEn: "https://segmentation-semantique.vercel.app/en/",
    moreLinks: [
      { label: { en: "Demo: cubes", fr: "Démo : cubes" }, href: "https://segmentation-face-cube.vercel.app", hrefEn: "https://segmentation-face-cube.vercel.app/en.html" },
      { label: { en: "Demo: houses", fr: "Démo : maisons" }, href: "https://maisons-3d.vercel.app", hrefEn: "https://maisons-3d.vercel.app/en/" },
      {
        label: { en: "Houses: Colab notebook", fr: "Maisons : notebook Colab" },
        href: "https://colab.research.google.com/github/yanimohellebi26/reconnaissance_maison-nuage-de-points/blob/main/notebooks/demo_colab.ipynb",
      },
    ],
    repos: [
      { label: { en: "City", fr: "Ville" }, ghLink: "https://github.com/yanimohellebi26/segmentation-semantique" },
      { label: { en: "Houses", fr: "Maisons" }, ghLink: "https://github.com/yanimohellebi26/reconnaissance_maison-nuage-de-points" },
      { label: "Cubes", ghLink: "https://github.com/yanimohellebi26/segmentation-face-cube" },
    ],
  },
  {
    id: "xai-graph",
    imgPath: xaiGraphImg,
    imgSize: [1440, 900],
    clip: {
      mp4: xaiGraphClipMp4,
      webm: xaiGraphClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Without its 3 best paths, a film stays 5th; without its 3 best bundles it falls to 244th. Other predictions follow, down to 2 paths, then the hybrid rule: 364 and 240 edges, 100% success.",
        fr: "Sans ses 3 meilleurs chemins, un film reste 5e ; sans ses 3 meilleurs faisceaux, il tombe 244e. D'autres prédictions suivent, jusqu'à 2 chemins, puis la règle hybride : 364 et 240 arêtes, 100 % de réussite.",
      },
    },
    category: "ml",
    title: {
      en: "XAI on Graphs — Explaining link predictions with Neo4j",
      fr: "XAI sur graphe — Expliquer une prédiction avec Neo4j",
    },
    summary: {
      en: "Seven ways of explaining a link prediction on a Neo4j graph of films, against two models. Explanation quality depends first on how many paths link the user to the film.",
      fr: "Sept façons d'expliquer une prédiction de lien sur un graphe Neo4j de films, face à deux modèles. La qualité d'une explication dépend d'abord du nombre de chemins vers le film.",
    },
    description: {
      en: "Can a prediction be explained from the graph itself? Research project (Université Paris Dauphine-PSL) on a Neo4j Property Graph (MovieLens + TMDB): a transparent path-scoring model in Cypher and a FastRP black box, seven explanation strategies (paths, neighbours, meta-paths, occlusion, counterfactual…) scored on necessity, sufficiency, stability, size and cost. Main finding: explanation quality is driven by path redundancy; a hybrid rule (the graph picks the level of detail, the model checks it) gives explanations about four times smaller than a fixed meta-path (364 and 240 edges against 1,613 and 1,014) for 5 to 6 model calls. The 399 test predictions per model are evaluated in memory on the graph export; the rule was replayed in Neo4j on 20 predictions of the transparent model, with 20 identical choices. Report, Colab notebook, CI.\n\n**Tech stack:** Neo4j 5.26, Graph Data Science, Cypher, Python, NumPy, pandas, scikit-learn, pytest, Docker Compose, Google Colab, GitHub Actions",
      fr: "Peut-on expliquer une prédiction à partir du graphe ? Projet de recherche (Université Paris Dauphine-PSL) sur un Property Graph Neo4j (MovieLens + TMDB) : un modèle transparent par score de chemins en Cypher et une boîte noire FastRP, sept stratégies d'explication (chemins, voisins, méta-chemins, occlusion, contrefactuel…) mesurées par nécessité, suffisance, stabilité, taille et coût. Résultat principal : la qualité d'une explication dépend d'abord de la redondance des chemins ; une règle hybride (la structure choisit le niveau de détail, le modèle vérifie) donne des explications environ quatre fois plus petites qu'un méta-chemin fixe (364 et 240 arêtes contre 1 613 et 1 014), pour 5 à 6 appels au modèle. Les 399 prédictions de test de chaque modèle sont évaluées en mémoire sur l'export du graphe ; la règle a été rejouée dans Neo4j sur 20 prédictions du modèle transparent, avec 20 choix identiques. Rapport, notebook Colab, CI.\n\n**Technologies utilisées :** Neo4j 5.26, Graph Data Science, Cypher, Python, NumPy, pandas, scikit-learn, pytest, Docker Compose, Google Colab, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/xai-graph-neo4j",
    collabLink: "https://github.com/yanimohellebi26/xai-graph-neo4j/issues/new",
    moreLinks: [
      {
        // The raw address opens the PDF itself; GitHub's page viewer is cramped on a phone.
        label: { en: "Report (PDF, 52 pages, in French)", fr: "Rapport (PDF, 52 pages)" },
        href: "https://github.com/yanimohellebi26/xai-graph-neo4j/raw/main/rapport/rapport.pdf",
      },
    ],
    // On Vercel: GitHub Pages under yanimohellebi26.github.io redirects to this site's domain.
    demoLink: "https://xai-graph-neo4j.vercel.app",
    demoLinkEn: "https://xai-graph-neo4j.vercel.app/en/",
  },
  {
    id: "ais",
    imgPath: aisImg,
    imgSize: [1200, 750],
    clip: {
      mp4: aisClipMp4,
      webm: aisClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Ships replayed at speed on January 4, 2023, then traffic density down to New Orleans. For the KEY WEST, the trained model is 2,596 m off after an hour, against 3,382 m at constant speed.",
        fr: "Les navires du 4 janvier 2023 en accéléré, puis la densité du trafic jusqu'à La Nouvelle-Orléans. Pour le KEY WEST, le modèle se trompe de 2 596 m à une heure, contre 3 382 m à vitesse constante.",
      },
    },
    category: "academic",
    title: {
      en: "Sea Sight — AIS maritime traffic platform",
      fr: "Sea Sight — Plateforme de trafic maritime AIS",
    },
    summary: {
      en: "Ship traffic platform, team of nine. My part: front-end setup, accounts and a route prediction model, 4.2 km off after an hour against 5.3 at constant speed and course.",
      fr: "Plateforme de trafic maritime, réalisée à neuf. Ma part : frontend, comptes et prédiction de route, 4,2 km d'erreur après une heure contre 5,3 à vitesse constante.",
    },
    description: {
      en: "Team Master's project (9 contributors): a platform that ingests NOAA AIS ship data into PostgreSQL/PostGIS and serves a traffic map, analytics dashboards and an ETL control panel. Python ETL (FastAPI, Celery) driven by YAML, Spring Boot 3 API (JWT), React 19 + MapLibre front end, Docker Compose, CI. My part: front-end and Docker bootstrap, account and role pages, ship-ownership requests, and the AI work: a model that predicts a ship's route. The first version, an LSTM + Transformer, did worse than assuming the ship does not move (4.4 km mean error against 1.2 km). The second, a smaller Transformer (3.3M parameters), tested on 626 ships it had never seen, ends 1,734 m off after 30 minutes and 4,245 m after an hour, against 2,042 and 5,258 m when the last speed and course are kept. The public demo replays one real day of 1,998 ships in the browser and compares a constant-speed estimate with the route actually sailed (median error 238 m after 10 minutes, 1,478 m after 30). For 50 ships absent from training, it adds the route predicted by the model, computed in advance.\n\n**Tech stack:** Java 17, Spring Boot 3, React 19, TypeScript, MapLibre, Python, FastAPI, Celery, PostgreSQL 16, PostGIS, PyTorch, Docker Compose, Prometheus, Grafana, GitHub Actions",
      fr: "Projet d'équipe de Master (neuf contributeurs) : une plateforme qui charge les données AIS de la NOAA dans PostgreSQL/PostGIS et les restitue en carte du trafic, tableaux de bord et console de pilotage de l'ETL. ETL Python (FastAPI, Celery) piloté par YAML, API Spring Boot 3 (JWT), frontend React 19 + MapLibre, Docker Compose, CI. Ma part : initialisation du frontend et de Docker, pages de compte et par rôle, demandes de propriété de navire, et le volet IA : un modèle qui prédit la route d'un navire. La première version, LSTM + Transformer, faisait moins bien qu'un navire supposé immobile (4,4 km d'erreur moyenne contre 1,2 km). La seconde, un Transformer plus petit (3,3 M de paramètres), testé sur 626 navires jamais vus, finit à 1 734 m après 30 minutes et 4 245 m après une heure, contre 2 042 et 5 258 m en gardant la dernière vitesse et le dernier cap. La démo publique rejoue dans le navigateur une journée réelle de 1 998 navires et compare une estimation à vitesse constante à la route suivie (erreur médiane de 238 m à 10 minutes, 1 478 m à 30). Pour 50 navires absents de l'entraînement, elle y ajoute la route prédite par le modèle, calculée d'avance.\n\n**Technologies utilisées :** Java 17, Spring Boot 3, React 19, TypeScript, MapLibre, Python, FastAPI, Celery, PostgreSQL 16, PostGIS, PyTorch, Docker Compose, Prometheus, Grafana, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/ais",
    // Visitor mode: the dashboard on a real NOAA sample, read-only, no account.
    demoLink: "https://sea-sight-delta.vercel.app",
  },
  {
    id: "topk-smoothing",
    imgPath: topkSmoothingImg,
    imgSize: [960, 600],
    clip: {
      mp4: topkSmoothingClipMp4,
      webm: topkSmoothingClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The noise slider spreads the gradient over more classes, and measured top-5 accuracy goes from 6.9% to 87.0%. On imbalanced classes, the smoothed loss stays behind: 65.7 against 66.7 for cross-entropy.",
        fr: "Le curseur de bruit étale le gradient sur plus de classes, et la précision top-5 mesurée passe de 6,9 % à 87,0 %. Sur classes déséquilibrées, la perte lissée reste derrière : 65,7 contre 66,7 pour l'entropie croisée.",
      },
    },
    category: "ml",
    title: {
      en: "Top-K Calibrated Hinge Loss — Reproduction and ablations (ICML 2022)",
      fr: "Perte hinge top-K lissée — Reproduction et ablations (ICML 2022)",
    },
    summary: {
      en: "PyTorch reproduction of an ICML 2022 paper. The loss does not beat cross-entropy: 65.7% against 66.7% on unbalanced classes.",
      fr: "Reproduction PyTorch d'un article d'ICML 2022. La perte ne bat pas l'entropie croisée : 65,7 % contre 66,7 % sur classes déséquilibrées.",
    },
    description: {
      en: "Master 2 reproduction and ablation study of Garcin, Servajean, Joly and Salmon, \"Stochastic smoothing of the top-K calibrated hinge loss for deep imbalanced classification\" (ICML 2022), in PyTorch CUDA (bf16). Every accuracy here is a test score of a ResNet-32, with one to three seeds, so gaps of a few tenths mean nothing; DenseNet-BC 40-40 is only used to measure gradient sparsity and compute time.\n**Smoothing (CIFAR-100, B = 10, 40 epochs, 1 seed):** top-5 is 6.5% without noise, 82.7% at ε = 0.1 and 87.0% at ε = 1, the best value. On DenseNet with B = 3, at most 3.8 gradient coordinates out of 100 are active, against nearly all of them for cross-entropy.\n**Cost (DenseNet):** about 28.4 s per epoch for every K, while Berrada's loss goes from 34.0 s at K = 5 to 49.5 s at K = 50.\n**Label noise (45 epochs, ε = 1, 3 seeds):** top-5 is 1.6 points behind cross-entropy on clean labels (87.8% against 89.4%) and level with it when 40% of labels are wrong (82.4% against 82.2%). Cross-entropy stays 6 to 11 points ahead in top-1 at every noise level.\n**Long tail (CIFAR-100-LT, imbalance factor 100, 200 epochs, 2 seeds):** 65.7% macro top-5 for the smoothed loss, ahead of LDAM (63.2%) but behind cross-entropy (66.7%) and two baselines absent from the paper, LDAM-DRW (68.2%) and Logit Adjustment (71.0%).\nThe online page recomputes the loss and its gradient as you move the noise slider. A 56-page study guide explains the paper and its proofs.\n\n**Tech stack:** Python, PyTorch, CUDA, NumPy, Matplotlib, LaTeX, Jupyter Notebook",
      fr: "Reproduction et ablations de Master 2 de l'article de Garcin, Servajean, Joly et Salmon, « Stochastic smoothing of the top-K calibrated hinge loss for deep imbalanced classification » (ICML 2022), en PyTorch CUDA (bf16). Chaque précision citée ici est un score de test d'un ResNet-32, avec une à trois graines : un écart de quelques dixièmes ne veut rien dire. DenseNet-BC 40-40 ne sert qu'à mesurer la parcimonie du gradient et le temps de calcul.\n**Lissage (CIFAR-100, B = 10, 40 époques, 1 graine) :** la précision top-5 est de 6,5 % sans bruit, 82,7 % à ε = 0,1 et 87,0 % à ε = 1, la meilleure valeur. Sur DenseNet avec B = 3, au plus 3,8 coordonnées du gradient sur 100 sont actives, contre presque toutes pour l'entropie croisée.\n**Coût (DenseNet) :** environ 28,4 s par époque quel que soit K, alors que la perte de Berrada passe de 34,0 s à K = 5 à 49,5 s à K = 50.\n**Bruit d'étiquettes (45 époques, ε = 1, 3 graines) :** en top-5, 1,6 point derrière l'entropie croisée sur des étiquettes justes (87,8 % contre 89,4 %), à égalité quand 40 % des étiquettes sont fausses (82,4 % contre 82,2 %). L'entropie croisée garde 6 à 11 points d'avance en top-1 à chaque niveau de bruit.\n**Classes déséquilibrées (CIFAR-100-LT, facteur 100, 200 époques, 2 graines) :** 65,7 % de top-5 macro pour la perte lissée, devant LDAM (63,2 %) mais derrière l'entropie croisée (66,7 %) et deux références absentes de l'article, LDAM-DRW (68,2 %) et Logit Adjustment (71,0 %).\nLa page en ligne recalcule la perte et son gradient quand on déplace le curseur de bruit. Un guide de 56 pages explique l'article et ses preuves.\n\n**Technologies utilisées :** Python, PyTorch, CUDA, NumPy, Matplotlib, LaTeX, Jupyter Notebook",
    },
    demoLink: "https://topk-smoothing.vercel.app",
    demoLinkEn: "https://topk-smoothing.vercel.app/en/",
    ghLink: "https://github.com/yanimohellebi26/topk-smoothing",
    moreLinks: [
      {
        label: { en: "Study guide (PDF, 56 pages, in French)", fr: "Guide complet (PDF, 56 pages)" },
        href: "https://github.com/yanimohellebi26/topk-smoothing/raw/main/Guide%20complet%20-%20Stochastic%20smoothing%20top-K%20hinge%20loss.pdf",
      },
    ],
  },
  /* ── Other AI projects ─────────────────────────────── */
  {
    id: "angry-repro",
    imgPath: angryReproImg,
    imgSize: [1440, 900],
    clip: {
      mp4: angryReproClipMp4,
      webm: angryReproClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A recorded jury of 12 AI jurors moves from 2 to 10 not guilty votes, without unanimity. Jurors 3 and 4 give their reasons, then the vote curve is drawn against the film's.",
        fr: "Un jury enregistré de 12 jurés IA passe de 2 à 10 votes non coupable, sans unanimité. Les jurés 3 et 4 donnent leurs raisons, puis la courbe des votes se trace face à celle du film.",
      },
    },
    category: "agentic",
    title: {
      en: "12 Angry Men — Computational jury reproduction",
      fr: "12 Angry Men — Reproduction computationnelle du jury",
    },
    summary: {
      en: "Twelve LLM jurors replay the trial of the 1957 film. Over 10 juries, 10.4 not-guilty votes on average, never unanimity.",
      fr: "Douze jurés LLM rejouent le procès du film de 1957. Sur 10 jurys, 10,4 votes non coupable en moyenne, jamais l'unanimité.",
    },
    description: {
      en: "Twelve jurors, each played by an LLM with a temperament from the 1957 film (without naming the film or scripting when anyone switches), deliberate a murder trial under a strict Pydantic JSON contract. Vote trajectories are measured against the film's seven formal votes by DTW distance, Spearman correlation of switching order, dissident holdout and pivotal arguments found. Across 10 recorded `gemini-3.5-flash` juries over 12 rounds (1,560 calls, 0% failed turns), the jury climbs to 10.4 not-guilty votes on average (DTW 7.6 ± 1.6, Spearman 0.88), against 5.03 votes for 200 offline heuristic baseline runs (DTW 20.5 ± 6.3, Spearman 0.75); none of the 10 juries reaches unanimity. The experiment does not separate the effect of the deliberation from what the model already knows about the film. The other spec variants (permuted model mappings, ablation, secret vote) remain to be run. Every run is committed with its raw outputs for deterministic replay; 53 pytest tests, GitHub Actions CI. A static page replays the ten recorded juries vote by vote against the film's curve.\n\n**Tech stack:** Python, LiteLLM, Vertex AI (Gemini), Pydantic, NumPy, SciPy, NetworkX, Matplotlib, pytest, GitHub Actions",
      fr: "Douze jurés, chacun joué par un LLM doté d'un tempérament inspiré du film de 1957 (sans nommer le film ni dicter quand basculer), délibèrent sur un procès pour meurtre sous un contrat JSON Pydantic strict. Les trajectoires de vote sont mesurées face aux sept scrutins du film par distance DTW, corrélation de Spearman sur l'ordre de bascule, résistance du dissident et arguments décisifs retrouvés. Sur 10 jurys enregistrés avec `gemini-3.5-flash` sur 12 tours (1 560 appels, 0 % d'échec), le jury monte à 10,4 votes non coupable en moyenne (DTW 7,6 ± 1,6, Spearman 0,88), contre 5,03 votes pour 200 exécutions de la référence heuristique hors ligne (DTW 20,5 ± 6,3, Spearman 0,75) ; aucun des 10 jurys n'atteint l'unanimité. L'expérience ne sépare pas l'effet de la délibération de ce que le modèle sait déjà du film. Les autres variantes du protocole (permutations de modèles, ablation, vote secret) restent à lancer. Chaque exécution est versionnée avec ses sorties brutes pour un rejeu déterministe ; 53 tests pytest, CI GitHub Actions. Une page statique rejoue les dix jurys enregistrés, vote par vote, face à la courbe du film.\n\n**Technologies utilisées :** Python, LiteLLM, Vertex AI (Gemini), Pydantic, NumPy, SciPy, NetworkX, Matplotlib, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/12_angry_man_reproduction",
    demoLink: "https://twelve-ai-jurors.vercel.app",
  },
  {
    id: "cine-agent",
    imgPath: cineAgentImg,
    imgSize: [1440, 900],
    clip: {
      mp4: cineAgentClipMp4,
      webm: cineAgentClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Recorded endings: a Casablanca draft marked 8.2 is rewritten and marked 8.6, and the call sheet lists the five agents. The form is filled in, then the recorded David Lynch ending of Spirited Away opens.",
        fr: "Fins enregistrées : un jet de Casablanca noté 8,2 est réécrit et noté 8,6, et la feuille liste les cinq agents. Le formulaire est rempli, puis s'ouvre la fin enregistrée de Spirited Away façon David Lynch.",
      },
    },
    category: "agentic",
    title: {
      en: "CineAgent — Alternate film endings written by agents",
      fr: "CineAgent — Fins alternatives de films écrites par des agents",
    },
    summary: {
      en: "Five LangGraph agents write another ending for a film, live. In a blind test on 30 requests, they do no better than a single call.",
      fr: "Cinq agents LangGraph écrivent une autre fin à un film, en direct. À l'aveugle, sur 30 demandes, ils ne font pas mieux qu'un appel unique.",
    },
    description: {
      en: "Enter a film, pick a twist (change one moment, swap the genre, or hand the ending to a famous director) and watch five LangGraph agents work live: one looks the film up on Wikipedia, one plans the new ending, one writes it token by token, one scores it on four axes and can send it back once for a rewrite (below 6/10, twist not respected, or a major inconsistency), one assembles the result. FastAPI streams each step as Server-Sent Events; any OpenAI-compatible LLM works, with the key kept server-side behind per-IP quotas. The online demo runs on Gemini (Vertex AI) within those quotas, and five endings recorded earlier are one click away. A blind evaluation on 30 requests, graded by a Gemini model and published in the README, shows that a forced rewrite improves the draft (25 times out of 30), but that the pipeline does no better than a single call to the same model. Offline tests (scripted fake LLM, mocked HTTP), CI, Docker images.\n\n**Tech stack:** Python, LangGraph, LangChain, FastAPI, SSE, SQLAlchemy, Wikipedia API, Gemini (Vertex AI), Next.js 16, React 19, Tailwind CSS, pytest, GitHub Actions, Docker, Vercel",
      fr: "On saisit un film, on choisit un twist (changer un moment, changer de genre, ou confier la fin à un grand réalisateur) et on regarde cinq agents LangGraph travailler en direct : l'un cherche le film sur Wikipédia, un autre planifie la nouvelle fin, un troisième l'écrit mot à mot, un critique la note sur quatre axes et peut la renvoyer une fois en réécriture (sous 6/10, twist trahi ou incohérence majeure), le dernier met en forme le résultat. FastAPI diffuse chaque étape en Server-Sent Events ; tout LLM compatible OpenAI convient, la clé restant côté serveur derrière des quotas par IP. La démo en ligne tourne sur Gemini (Vertex AI) dans ces quotas, et cinq fins enregistrées plus tôt sont à un clic. Une évaluation à l'aveugle sur 30 demandes, notée par un modèle Gemini et publiée dans le README, montre qu'une réécriture forcée améliore le brouillon (25 fois sur 30), mais que le pipeline ne fait pas mieux qu'un appel unique au même modèle. Tests hors ligne (faux LLM scripté, HTTP simulé), CI, images Docker.\n\n**Technologies utilisées :** Python, LangGraph, LangChain, FastAPI, SSE, SQLAlchemy, API Wikipédia, Gemini (Vertex AI), Next.js 16, React 19, Tailwind CSS, pytest, GitHub Actions, Docker, Vercel",
    },
    ghLink: "https://github.com/yanimohellebi26/cineAgent",
    // Live run: Wikipedia lookup, LangGraph agents and Gemini, a few generations per hour and per IP.
    demoLink: "https://cineagent-sigma.vercel.app",
  },
  {
    id: "hackathon",
    imgPath: hackathonClipImg,
    imgSize: [1280, 800],
    clip: {
      mp4: hackathonClipMp4,
      webm: hackathonClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "In watch mode, Tilelli writes the word for embers in Tifinagh and sets Teryel on fire. Then the chapter map, and a poem with a missing word to choose. The fight and the poem are sped up.",
        fr: "En mode spectateur, Tilelli écrit le mot braises en tifinagh et Teryel prend feu. Puis la carte des chapitres et un poème dont il manque un mot. Le combat et le poème sont accélérés.",
      },
    },
    category: "agentic",
    // Not featured: a gameplay video exists since 2026-12-22, the choice is Yani's (task V11).
    title: {
      en: "Amazigh Odyssey — From a Mistral hackathon to a story game",
      fr: "Amazigh Odyssey — D'un hackathon Mistral à un jeu narratif",
    },
    summary: {
      en: "3D story game set in Kabylia in April 1980, playable online: Tilelli looks for her missing brother. History by day, folk tale by night. Seven chapters so far.",
      fr: "Jeu narratif 3D dans la Kabylie d'avril 1980, jouable en ligne : Tilelli cherche son frère disparu. L'histoire le jour, le conte la nuit. Sept chapitres pour l'instant.",
    },
    description: {
      en: "The game online is a story in seven chapters around the Berber Spring of 1980, and calls no model: turn-based fights where you strike in time, parry and dodge. A visitor in a hurry can let each chapter play itself. The ending is written but not built yet.\n**The hackathon prototype:** a 3D role-playing game in a mythologised ancient North Africa, built at the Mistral Hackathon 2026. A Godot 4 client sends player actions over WebSocket to a FastAPI backend, where an orchestrator routes them to four Mistral agents (game master, narrator, combat, dialogue) that draw on a 219-entry Kabyle cultural corpus. Combat is resolved in code, then narrated by the AI; spells are cast by combining Tifinagh letters. This backend is not online: it starts and its rules are tested without a key, but the agents' answers have not been checked again since the hackathon. The video shows this earlier version. Also a 286-example fine-tuning dataset with LoRA scripts (TRL, PEFT), W&B Weave evaluation scripts, pytest tests and headless Godot tests in GitHub Actions.\n\n**Tech stack:** Python, FastAPI, WebSocket, Mistral Agents API, Godot 4 (GDScript), Hugging Face TRL/PEFT, W&B Weave, ElevenLabs, pytest, GitHub Actions",
      fr: "Le jeu en ligne est une histoire en sept chapitres autour du Printemps berbère de 1980, sans appel à un modèle : des combats au tour par tour où l'on frappe en rythme, pare et esquive. Un visiteur pressé peut laisser chaque chapitre se jouer seul. La fin est écrite, pas encore construite.\n**Le prototype du hackathon :** un jeu de rôle 3D dans une Afrique du Nord antique mythifiée, réalisé au Mistral Hackathon 2026. Un client Godot 4 envoie les actions du joueur par WebSocket à un backend FastAPI, où un orchestrateur les confie à quatre agents Mistral (maître du jeu, narrateur, combat, dialogue) qui puisent dans un corpus culturel kabyle de 219 entrées. Le combat est résolu par le code, puis raconté par l'IA ; les sorts se lancent en combinant des lettres tifinagh. Ce backend n'est pas en ligne : il démarre et ses règles sont testées sans clé, mais les réponses des agents n'ont pas été revérifiées depuis le hackathon. La vidéo montre cette version précédente. S'y ajoutent un jeu de données de fine-tuning de 286 exemples avec des scripts LoRA (TRL, PEFT), des scripts d'évaluation W&B Weave, des tests pytest et des tests Godot sans écran dans GitHub Actions.\n\n**Technologies utilisées :** Python, FastAPI, WebSocket, Mistral Agents API, Godot 4 (GDScript), Hugging Face TRL/PEFT, W&B Weave, ElevenLabs, pytest, GitHub Actions",
    },
    privateRepo: true,
    // Web export of Face B: no model call.
    demoLink: "https://amazigh-odyssey.vercel.app",
    demoLang: "fr",
    moreLinks: [
      // Eleven sequences edited together, silent; no AI answer in them.
      { label: { en: "Earlier version, video (88 s)", fr: "Version précédente, vidéo (88 s)" }, href: "https://www.yanimohellebi.tech/videos/amazigh-odyssey-gameplay.mp4" },
    ],
  },
  {
    // One card for two repositories: NeutraView and RAWVIEW (decision of 2026-12-11).
    id: "unbiased-reviews",
    imgPath: neutraviewImg,
    imgSize: [1280, 800],
    clip: {
      mp4: neutraviewClipMp4,
      webm: neutraviewClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "On Inception, critics are sorted for and against, and each name opens the quote. The page then switches to Parasite, opens another review and shows the story without spoilers.",
        fr: "Sur Inception, les critiques sont rangés pour et contre, et chaque nom ouvre son extrait. La page passe ensuite à Parasite, ouvre un autre avis et montre l'histoire sans spoiler.",
      },
    },
    category: "ml",
    title: {
      en: "Unbiased Film Reviews — NeutraView and RAWVIEW",
      fr: "Avis de films sans biais — NeutraView et RAWVIEW",
    },
    summary: {
      en: "Two apps for reading or rating a film away from other people's opinion. The tone model is 92.0% accurate on 20,000 reviews.",
      fr: "Deux applications pour lire ou noter un film à l'abri de l'opinion des autres. Le modèle de ton est exact à 92,0 % sur 20 000 avis.",
    },
    description: {
      en: "Reading or writing reviews without the pull of other people's opinion.\n**NeutraView:** type a film title and see what named critics said about it, aspect by aspect, for or against. Gemini extracts the judgements from the film's Wikipedia article; the server rejects any quote that is not in the source word for word, and a point counts as shared only when two different critics make it. On ten films, 1 quote out of 162 was rejected, and 4 judgements out of 158 were wrong when reread by the AI assistant that wrote the method.\n**RAWVIEW:** rate a work without knowing what it is, then see it revealed with the others' average; the API enforces \"rate first\" and an explainable plain-Python engine reads the tone and social-influence cues. The tone model reaches 92.0% accuracy on 20,000 public film reviews in French (Allociné, positive or negative only). The online demo runs the same code with no key, on a demo catalogue of 13 works with clearly labelled example reviews.\npytest tests, GitHub Actions CI, Docker Compose.\n\n**Tech stack:** Python, FastAPI, Pydantic, Gemini (Vertex AI), SQLAlchemy, PostgreSQL, React, Vite, SvelteKit, TypeScript, Docker Compose, pytest, GitHub Actions, Vercel",
      fr: "Lire ou écrire des avis sans subir l'opinion des autres.\n**NeutraView :** on tape un titre de film et on voit ce que des critiques nommés en ont dit, aspect par aspect, pour ou contre. Gemini extrait les jugements de l'article de Wikipédia ; le serveur rejette toute citation absente mot pour mot de la source, et un point n'est partagé que si deux critiques différents le font. Sur dix films, 1 citation sur 162 a été rejetée, et 4 jugements sur 158 étaient faux à la relecture, faite par l'assistant IA qui a écrit la méthode.\n**RAWVIEW :** on note une œuvre sans savoir laquelle, puis elle est révélée avec la moyenne des autres ; l'API impose de noter d'abord et un moteur Python explicable lit le ton et les signaux d'influence sociale. Le modèle de ton atteint 92,0 % d'exactitude sur 20 000 avis de films publics (Allociné, positifs ou négatifs seulement). La démo en ligne fait tourner le même code sans clé, sur un catalogue de 13 œuvres aux avis d'exemple signalés comme tels.\nTests pytest, CI GitHub Actions, Docker Compose.\n\n**Technologies utilisées :** Python, FastAPI, Pydantic, Gemini (Vertex AI), SQLAlchemy, PostgreSQL, React, Vite, SvelteKit, TypeScript, Docker Compose, pytest, GitHub Actions, Vercel",
    },
    repos: [
      { label: "NeutraView", ghLink: "https://github.com/yanimohellebi26/NeutraView" },
      { label: "RAWVIEW", ghLink: "https://github.com/yanimohellebi26/review" },
    ],
    // Same origin: React page + FastAPI in a Vercel function, Gemini key server-side, per-IP and daily limits.
    demoLink: "https://neutraview.vercel.app",
    demoLinkEn: "https://neutraview.vercel.app/en/",
    moreLinks: [
      // Same code as docker compose: static SvelteKit + FastAPI in a Vercel function, ephemeral SQLite, no key.
      { label: { en: "RAWVIEW demo", fr: "Démo RAWVIEW" }, href: "https://rawview-kappa.vercel.app", hrefEn: "https://rawview-kappa.vercel.app/en/" },
    ],
  },
  {
    id: "subsense",
    imgPath: subsenseImg,
    imgSize: [960, 600],
    clip: {
      mp4: subsenseClipMp4,
      webm: subsenseClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The transcript scrolls under the waveform as a recorded clip plays, and clicking a sentence jumps to it. On music without speech, a detector stops the request before any model call.",
        fr: "La transcription défile sous l'onde pendant la lecture d'un extrait enregistré, et un clic sur une phrase y mène. Sur une musique sans parole, un détecteur arrête la demande avant tout appel au modèle.",
      },
    },
    category: "ml",
    title: {
      en: "SubSense — Speech analysis of short videos",
      fr: "SubSense — Analyse du discours de courtes vidéos",
    },
    summary: {
      en: "Transcribes a short video, places its words on the waveform like a dubbing studio's rythmo band, and notes themes and tone.",
      fr: "Transcrit une courte vidéo, cale ses mots sur la forme d'onde comme une bande rythmo de doublage, et note thèmes et ton.",
    },
    description: {
      en: "One React interface, two versions. The web version extracts the audio in the browser, so the video never leaves the device, and a Vercel function has Gemini transcribe it, then analyse it. The Silero speech detector runs first: on a music clip without speech, Gemini alone had returned a whole sentence. Gemini's timestamps can be off by about a second, so a dynamic-programming alignment places the sentences on the pauses in the sound; word positions inside a sentence are estimated. The function limits requests per IP address and per day. The installed version uses a FastAPI backend with FFmpeg, transcribes with faster-whisper on CPU or OpenAI's API, analyses with OpenAI or Gemini, and also accepts Instagram links. On 682 sentences read calmly (FLEURS), the online version gets 3.9% of words wrong in French and 3.8% in English; a noisy video is harder. 86 backend tests, 62 interface and function tests, CI. The public demo analyses a file or a microphone recording of up to 2 minutes.\n\n**Tech stack:** React, Vite, Vercel Functions, Gemini (Vertex AI), Silero VAD, ONNX Runtime Web, Python, FastAPI, faster-whisper, FFmpeg, yt-dlp, OpenAI API, pytest, Vitest, GitHub Actions",
      fr: "Une interface React, deux versions. La version web extrait le son dans le navigateur, donc la vidéo ne quitte pas l'appareil, et une fonction Vercel le fait transcrire puis analyser par Gemini. Le détecteur de parole Silero passe d'abord : sur un extrait musical sans parole, Gemini seul avait rendu une phrase entière. Les horodatages de Gemini s'écartent parfois d'une seconde environ ; un alignement par programmation dynamique cale donc les phrases sur les pauses du son, et la place des mots dans une phrase est estimée. La fonction limite les demandes par adresse IP et par jour. La version à installer s'appuie sur un backend FastAPI avec FFmpeg, transcrit avec faster-whisper sur processeur ou l'API d'OpenAI, analyse avec OpenAI ou Gemini, et accepte aussi les liens Instagram. Sur 682 phrases lues au calme (FLEURS), la version en ligne se trompe sur 3,9 % des mots en français et 3,8 % en anglais ; une vidéo bruyante est plus difficile. 86 tests du backend, 62 de l'interface et de la fonction, CI. La démo publique analyse un fichier ou un enregistrement au micro de 2 minutes au plus.\n\n**Technologies utilisées :** React, Vite, Vercel Functions, Gemini (Vertex AI), Silero VAD, ONNX Runtime Web, Python, FastAPI, faster-whisper, FFmpeg, yt-dlp, API OpenAI, pytest, Vitest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/instagram-video",
    demoLink: "https://subsense-six.vercel.app",
    demoLang: "fr",
  },
  {
    id: "linkedin-chat",
    imgPath: linkedinImg,
    imgSize: [1440, 900],
    clip: {
      mp4: linkedinClipMp4,
      webm: linkedinClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A recorded follow-up message and its shorter version, changes highlighted. A click asks for a warmer one, live, with the wait cut. Then the results of the prompt, counted and judged by two models.",
        fr: "Une relance enregistrée et sa version plus courte, changements surlignés. Un clic en demande une plus chaleureuse, en direct, attente coupée. Puis les résultats de la consigne, comptés et jugés par deux modèles.",
      },
    },
    category: "agentic",
    title: {
      en: "LinkedIn Chatbot — Drafting messages with an LLM",
      fr: "Chatbot LinkedIn — Rédaction de messages avec un LLM",
    },
    summary: {
      en: "Drafts LinkedIn messages and highlights each revision. On 64 cases, an LLM judge finds invented facts in 12, against 20 with a simple prompt.",
      fr: "Rédige des messages LinkedIn et surligne chaque reprise. Sur 64 cas, un juge LLM trouve des faits inventés dans 12, contre 20 avec un prompt simple.",
    },
    description: {
      en: "Four types of text (connection request, follow-up, reply, post), each with a target length checked by a character counter. The system prompt asks the model not to invent facts and to leave [placeholders] for missing details; it can be read before any call to the model. The FastAPI backend calls the OpenAI API, or another OpenAI-compatible service set by its base URL. Nothing is automated on LinkedIn: you paste the context and copy the result. On 64 fictional cases (Gemini 3.5 Flash), the app's prompt always returns text that is ready to copy and within the length limit; with a one-line instruction, 0 of 64 answers are ready to copy. It does not stop every invented fact: an LLM judge finds some in 12 of 64 texts against 20, a gap that is not statistically established. On 20 other requests, two models graded the texts without knowing which prompt wrote them: Gemini sees no clear gap, while Claude finds the app's texts more faithful, yet only 9 of 20 fully faithful. No person has graded them. The online demo calls Gemini from the server, with hourly and daily limits, and keeps eight recorded examples for when the model is unavailable. 69 pytest tests with a fake LLM, GitHub Actions CI.\n\n**Tech stack:** Python, FastAPI, Pydantic, OpenAI SDK, React 19, Vite, Vitest, pytest, ruff, ESLint, GitHub Actions",
      fr: "Quatre types de texte (demande de connexion, relance, réponse, publication), chacun avec une longueur cible vérifiée par un compteur de caractères. Le prompt système demande de ne rien inventer et de laisser des [espaces réservés] quand une information manque ; on peut le lire avant tout appel au modèle. Le backend FastAPI appelle l'API OpenAI, ou un autre service compatible indiqué par son adresse. Rien n'est automatisé sur LinkedIn : on colle le contexte et on copie le résultat. Sur 64 cas fictifs (Gemini 3.5 Flash), le prompt de l'application rend toujours un texte prêt à copier et dans la longueur demandée ; avec une consigne d'une ligne, 0 réponse sur 64 est prête à copier. Il n'empêche pas toutes les inventions : un juge LLM en relève dans 12 textes sur 64, contre 20, un écart non établi statistiquement. Sur 20 autres demandes, deux modèles ont noté les textes sans savoir quelle consigne les avait écrits : Gemini ne voit pas d'écart net, Claude juge ceux de l'application plus fidèles, mais n'en trouve que 9 sur 20 entièrement fidèles. Aucune personne ne les a notés. La démo en ligne appelle Gemini depuis le serveur, avec des limites par heure et par jour, et garde huit exemples enregistrés quand le modèle ne répond pas. 69 tests pytest avec un faux LLM, CI GitHub Actions.\n\n**Technologies utilisées :** Python, FastAPI, Pydantic, SDK OpenAI, React 19, Vite, Vitest, pytest, ruff, ESLint, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/linkedin-ai-chatbot",
    // Live answers from Gemini, key on the server; recorded examples as a fallback.
    demoLink: "https://linkedin-ai-chatbot-zeta.vercel.app",
    demoLang: "fr",
  },
  {
    id: "book-rec",
    imgPath: bookRecClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: bookbotClipMp4,
      webm: bookbotClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A sentence about The Night Circus brings three books onto the shelf, two of them are taken out to read more, then Never Let Me Go brings three others. The answers were saved on 23 December.",
        fr: "Une phrase sur The Night Circus amène trois livres dans le rayon, deux en sont sortis pour en lire plus, puis Never Let Me Go en amène trois autres. Les réponses ont été enregistrées le 23 décembre.",
      },
    },
    category: "agentic",
    title: {
      en: "BookBot — Book recommendations",
      fr: "BookBot — Recommandation de livres",
    },
    summary: {
      en: "Three books suggested from one you loved. Change the feeling and almost the whole list changes: 7% of titles in common, against 56% for two identical requests.",
      fr: "Trois livres proposés à partir d'un livre aimé. Changer le ressenti change presque toute la liste : 7 % de titres communs, contre 56 % pour deux demandes identiques.",
    },
    description: {
      en: "Book recommendations, online. Name a book that stayed with you and say what moved you: BookBot answers with three books from three angles (a popular pick, a deeper literary one, a character match) and why each one matches. Every pick is looked up on Open Library, and flagged when it is not found. The FastAPI backend asks Gemini 3.5 Flash for structured JSON, removes the source book and duplicates in code, and asks once more when a slot is empty. Measured on 50 books: opposite feelings about the same book share 7% of the recommendations, against 56% for two identical requests. That shows the feeling changes the list; no reader has judged whether the books suit better. Rate-limited public demo, pytest suite and CI.\n\n**Tech stack:** Python, FastAPI, Gemini (Vertex AI), Open Library API, React, Vite, pytest, GitHub Actions, Vercel",
      fr: "Recommandation de livres, en ligne. On cite un livre qui nous a marqué et ce qu'on en a retenu : BookBot répond par trois livres sous trois angles (un choix populaire, un plus littéraire, un proche des personnages), avec ce qui rapproche chacun du premier. Chaque livre est recherché sur Open Library, et signalé s'il y est introuvable. Le backend FastAPI demande à Gemini 3.5 Flash un JSON structuré, retire dans le code le livre de départ et les doublons, et redemande une fois si une case est vide. Mesuré sur 50 livres : deux ressentis opposés sur un même livre ont 7 % de recommandations en commun, contre 56 % pour deux demandes identiques. Le ressenti change donc la liste ; aucun lecteur n'a jugé si les livres conviennent mieux. Démo publique limitée en débit, tests pytest et CI.\n\n**Technologies utilisées :** Python, FastAPI, Gemini (Vertex AI), API Open Library, React, Vite, pytest, GitHub Actions, Vercel",
    },
    demoLink: "https://recommendation-livre.vercel.app/",
    ghLink: "https://github.com/yanimohellebi26/recommendation-livre",
  },
  {
    id: "cheat",
    imgPath: cheatClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: cheatClipMp4,
      webm: cheatClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The sample exam video, made with AI, has three flagged passages. The browser runs the analysis again, then the invigilator decides on each passage and adds a note.",
        fr: "La vidéo d'examen, générée par IA, contient trois passages relevés. Le navigateur refait l'analyse, puis le surveillant décide pour chacun et ajoute une note.",
      },
    },
    category: "ml",
    title: {
      en: "Exam Proctoring Assistant — Video analysis",
      fr: "Aide à la surveillance d'examen — Analyse vidéo",
    },
    summary: {
      en: "Lists the passages of an exam video to check, without ever concluding. Head turned: recall of 0.96, on laboratory photos.",
      fr: "Liste les passages d'une vidéo d'examen à vérifier, sans jamais conclure. Tête tournée : rappel de 0,96, sur des photos de laboratoire.",
    },
    description: {
      en: "FastAPI + React app that analyses an exam video and lists timestamped passages a human proctor should review: candidate out of frame, several faces, face very close to the camera, head turned. Frames sampled at 5 fps go through OpenCV's YuNet face detector (ONNX, CPU); simple rules on faces and landmarks give per-frame signals merged into segments. It never concludes that someone cheated: the proctor jumps to each passage and decides. No face recognition, nothing kept. A synthetic exam video with known ground truth gives a reproducible end-to-end check (4/4 segments, no false alarm), a regression test rather than a real-world score. The head-turned threshold is calibrated on 8 people from the Pointing'04 head pose photos and tested on 7 others (precision 0.96, recall 0.96 from 45°): laboratory photos, not exam footage. The online demo runs the same detector in the browser, on a video or the webcam, and sends no image anywhere; it opens on an AI-generated example. GDPR / AI Act limits documented; 39 pytest + 30 Vitest tests, CI.\n\n**Tech stack:** Python, FastAPI, OpenCV (YuNet, ONNX), NumPy, React, Vite, pytest, Vitest, GitHub Actions, Vercel",
      fr: "Application FastAPI + React qui analyse la vidéo d'un examen et liste les passages horodatés à faire vérifier par un surveillant : candidat hors champ, plusieurs visages, visage très proche, tête tournée. Les images, échantillonnées à 5 par seconde, passent par le détecteur de visages YuNet d'OpenCV (ONNX, sur CPU) ; des règles simples sur les visages et leurs repères donnent des signaux regroupés en segments. L'outil ne conclut jamais à une triche : le surveillant saute à chaque passage et décide. Pas de reconnaissance faciale, rien n'est conservé. Une vidéo synthétique à vérité terrain connue sert de contrôle reproductible (4 segments sur 4, aucune fausse alerte), un test de non-régression et non une mesure réelle. Le seuil « tête tournée » est calibré sur 8 personnes de la base de photos Pointing'04 et mesuré sur 7 autres (précision 0,96, rappel 0,96 à partir de 45°) : des photos de laboratoire, pas des images d'examen. La démo en ligne exécute le même détecteur dans le navigateur, sur une vidéo ou la webcam, et n'envoie aucune image ; elle s'ouvre sur un exemple généré par IA. Limites RGPD / AI Act documentées ; 39 tests pytest et 30 tests Vitest, CI.\n\n**Technologies utilisées :** Python, FastAPI, OpenCV (YuNet, ONNX), NumPy, React, Vite, pytest, Vitest, GitHub Actions, Vercel",
    },
    ghLink: "https://github.com/yanimohellebi26/detection_triche",
    demoLink: "https://detection-triche.vercel.app",
    demoLinkEn: "https://detection-triche.vercel.app/en/",
    collabLink: "https://github.com/yanimohellebi26/detection_triche/issues/new?assignees=&labels=collaboration&template=collaboration_request.md",
  },
  {
    id: "spam",
    imgPath: spamClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: spamClipMp4,
      webm: spamClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Two models judge the same texts and disagree, a scam typed word by word turns to likely spam, then the table shows 74% of recent English scams caught against 8% for the 2011 model.",
        fr: "Deux modèles jugent les mêmes SMS et se contredisent, une arnaque tapée mot à mot devient spam probable, puis le tableau montre 74 % d'arnaques anglaises récentes repérées contre 8 % pour le modèle de 2011.",
      },
    },
    category: "ml",
    title: {
      en: "SMS Spam Detector — With a Telegram bot",
      fr: "Détecteur de spam SMS — Avec un bot Telegram",
    },
    summary: {
      en: "Two SMS spam models. The 2011 one catches only 8% of English scams from 2022-2024; the second, trained on more recent scams, catches 74%.",
      fr: "Deux modèles de spam SMS. Celui de 2011 ne repère que 8 % des arnaques anglaises de 2022-2024 ; le second, entraîné sur des arnaques plus récentes, 74 %.",
    },
    description: {
      en: "SMS spam classifier served through a Telegram bot. Text cleaning (NLTK stopwords, Snowball stemming), TF-IDF unigrams and bigrams, and a class-balanced logistic regression trained on the SMS Spam Collection (5,056 English SMS once duplicates are removed). On a stratified 20% hold-out set: spam F1 0.86, ROC AUC 0.984; the bot's 0.7 decision threshold, chosen by cross-validation on the training set, trades recall for fewer false alarms (4 false positives out of 896 legitimate messages). It answers \"undetermined\" when it knows too few of the words. Outside its 2011 corpus, it catches only 10% of 13,679 English scam messages. A second model, trained on scams reported from 2017 to 2021, was measured on another set, dated 2022 to 2024: a recall of 0.743 in English (95% interval 0.708 to 0.775) and 0.735 in French (0.597 to 0.838, on 49 scams), against 0.082 and 0.041 for the 2011 model. It still flags many genuine service messages: 50% of 137 real bank alerts, down from 77% before it also learned from 296 template messages, and 80% of 143 messages from phone operators, all Nigerian and in English. The online demo runs both models in the browser, no account needed; the Telegram bot keeps the 2011 one. pytest tests and GitHub Actions CI.\n\n**Tech stack:** Python, scikit-learn, NLTK, pandas, Matplotlib, python-telegram-bot, JavaScript, pytest, GitHub Actions, Vercel",
      fr: "Classifieur de spam SMS servi par un bot Telegram. Nettoyage du texte (mots vides NLTK, racinisation Snowball), TF-IDF sur unigrammes et bigrammes et régression logistique pondérée, entraînée sur la SMS Spam Collection (5 056 SMS en anglais une fois les doublons retirés). Sur 20 % des messages mis de côté : F1 spam 0,86, AUC ROC 0,984 ; le seuil de 0,7 du bot, choisi par validation croisée sur l'entraînement, sacrifie du rappel pour moins de fausses alertes (4 faux positifs sur 896 messages légitimes). Il répond « indéterminé » quand il connaît trop peu de mots du message. Hors de son corpus de 2011, il ne repère que 10 % de 13 679 messages d'arnaque en anglais. Un second modèle, entraîné sur des arnaques signalées de 2017 à 2021, a été mesuré sur un autre jeu, daté de 2022 à 2024 : un rappel de 0,743 en anglais (intervalle à 95 % de 0,708 à 0,775) et de 0,735 en français (0,597 à 0,838, sur 49 arnaques), contre 0,082 et 0,041 pour le modèle de 2011. Il signale encore beaucoup de vrais messages de service : 50 % de 137 alertes bancaires, contre 77 % avant d'apprendre aussi sur 296 SMS types, et 80 % de 143 messages d'opérateurs, tous nigérians et en anglais. La démo en ligne, sans compte, fait tourner les deux modèles dans le navigateur ; le bot Telegram garde celui de 2011. Tests pytest et CI GitHub Actions.\n\n**Technologies utilisées :** Python, scikit-learn, NLTK, pandas, Matplotlib, python-telegram-bot, JavaScript, pytest, GitHub Actions, Vercel",
    },
    ghLink: "https://github.com/yanimohellebi26/detecteur-spam",
    // The model runs in the browser: nothing is sent to a server.
    demoLink: "https://detecteur-spam.vercel.app",
    demoLinkEn: "https://detecteur-spam.vercel.app/en/",
  },
  /* ── Products and web ──────────────────────────────── */
  {
    id: "lyon",
    imgPath: lyonClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: lyonClipMp4,
      webm: lyonClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Keeping only the places open after midnight, a weekend planned stop by stop, the assistant naming real bars (its thinking time is cut), then the map.",
        fr: "Ne garder que les adresses ouvertes après minuit, un week-end planifié étape par étape, l’assistant qui cite de vrais bars (son temps de réflexion est coupé), puis la carte.",
      },
    },
    category: "web",
    title: {
      en: "Lyon Night Guide — City guide with an LLM assistant",
      fr: "Lyon Night Guide — Guide de Lyon avec assistant LLM",
    },
    summary: {
      en: "About 3,200 places in Lyon, a map, an events calendar and an assistant: on 31 held-out questions, 92% of the places returned meet every criterion.",
      fr: "Environ 3 200 lieux à Lyon, une carte, un agenda et un assistant : sur 31 questions mises de côté, 92 % des lieux renvoyés respectent tous les critères.",
    },
    description: {
      en: "A guide to Lyon by day and by night: about 3,200 bars, restaurants, museums, parks, sports venues and places to study, built from OpenStreetMap, the tourist office's open data and the SIRENE register, each record keeping its sources and their date. Street map without an API key, filters, up to four places compared side by side, an events calendar collected twice a week, day plans and evening plans. Friends can plan an outing from a single link, without an account: dates to vote on, who comes, who brings what, a discussion, and a receipt photo turned into a shared bill. The assistant reads the criteria in the conversation, searches the whole guide and streams an answer limited to the places found (Gemini 3.5 Flash, GPT-4o-mini fallback). Its search is measured on 65 annotated questions, 31 of them kept for a single final run: 92% of the places returned meet every criterion, against 17% for the site's search field. The questions were written by the author of the search, not by real users. An audit of 150 places drawn at random found a serious error in about 11% of them; those errors were then corrected. Bilingual, light and dark themes, 1,024 Vitest tests and Playwright end-to-end tests.\n\n**Tech stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, MapLibre GL, Vercel AI SDK, Gemini, OpenAI, Supabase, next-intl, Vitest, Playwright, GitHub Actions",
      fr: "Un guide de Lyon, de jour et de nuit : environ 3 200 bars, restaurants, musées, parcs, lieux de sport et lieux pour étudier, réunis à partir d'OpenStreetMap, des données ouvertes de l'office de tourisme et de la base SIRENE ; chaque fiche garde ses sources et leur date. Plan des rues sans clé d'API, filtres, comparaison de quatre lieux au plus, agenda collecté deux fois par semaine, parcours de visite et plans de soirée. Des amis organisent une sortie depuis un simple lien, sans compte : dates à voter, qui vient, qui apporte quoi, une discussion, et la photo d'un ticket transformée en addition partagée. L'assistant lit les critères dans la conversation, cherche dans tout le guide et diffuse une réponse limitée aux lieux trouvés (Gemini 3.5 Flash, repli GPT-4o-mini). Sa recherche est mesurée sur 65 questions annotées, dont 31 gardées pour un passage final unique : 92 % des lieux renvoyés respectent tous les critères, contre 17 % pour le champ de recherche du site. Les questions ont été écrites par l'auteur de la recherche, pas par de vrais utilisateurs. Un contrôle de 150 lieux tirés au sort a trouvé une erreur grave dans environ 11 % d'entre eux ; ces erreurs ont ensuite été corrigées. Bilingue, thèmes clair et sombre, 1 024 tests Vitest et tests Playwright de bout en bout.\n\n**Technologies utilisées :** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, MapLibre GL, Vercel AI SDK, Gemini, OpenAI, Supabase, next-intl, Vitest, Playwright, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/LyonByNight",
    // The site picks the visitor's language from this address.
    demoLink: "https://lyon-inky.vercel.app",
    demoLinkEn: "https://lyon-inky.vercel.app/en",
  },
  {
    id: "nutrimind",
    imgPath: nutrimindImg,
    imgSize: [1440, 900],
    clip: {
      mp4: nutrimindClipMp4,
      webm: nutrimindClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The request to avoid lentils changes the meals of the week, three items are ticked off the shopping list, then exercises are filtered by muscle. The Gemini answer is a replayed recording.",
        fr: "La demande d'éviter les lentilles change les repas de la semaine, trois articles sont cochés dans les courses, puis les exercices sont filtrés par muscle. La réponse de Gemini est un enregistrement rejoué.",
      },
    },
    category: "web",
    title: {
      en: "NUTRI-MIND — Meal and workout planner on a student budget",
      fr: "NUTRI-MIND — Repas et séances avec un budget étudiant",
    },
    summary: {
      en: "Meals, shopping and workouts within a budget. In free-text requests, 1 exclusion out of 27 is missed, against 5 for Gemini alone.",
      fr: "Repas, courses et séances selon un budget. Dans les demandes libres, 1 exclusion sur 27 est manquée, contre 5 pour Gemini seul.",
    },
    description: {
      en: "The calorie and macro targets follow the Mifflin-St Jeor formula, with every step shown. The meal planner is a deterministic heuristic over 30 recipes, on a base of 55 foods from the Anses Ciqual table. The budget applies to the cost of the quantities eaten, with indicative prices; the checkout total in whole packs, often higher, is shown next to it. When the planner finds no week that meets every constraint, it shows the best one it found and says which constraint fails. Free-text requests (\"no fish this week\") go through a serverless function that keeps the LLM in check: it may only cite ids from the database and supplies no calories, macros or costs. Gemini alone still forgets some exclusions, so local rules always add the ones they find: on 50 test requests I wrote myself, 1 exclusion out of 27 is missed, against 5 for Gemini alone and 4 for the rules alone, at the cost of a few foods removed needlessly. Jest tests, Playwright journeys, CI.\n\n**Tech stack:** React 19, React Router 7, SVG charts, Vercel Functions, Gemini (Vertex AI), Jest, Playwright, GitHub Actions",
      fr: "Les cibles de calories et de macros suivent la formule de Mifflin-St Jeor, chaque étape affichée. Le planificateur de repas est une heuristique déterministe sur 30 recettes, avec une base de 55 aliments de la table Ciqual de l'Anses. Le budget porte sur le coût des quantités mangées, avec des prix indicatifs ; le ticket en paquets entiers, souvent plus élevé, est affiché à côté. Quand le planificateur ne trouve aucune semaine qui respecte toutes les contraintes, il affiche la meilleure trouvée et dit laquelle n'est pas tenue. Les demandes libres (« pas de poisson cette semaine ») passent par une fonction serveur qui encadre le LLM : il ne peut citer que des identifiants de la base et ne fournit ni calories, ni macros, ni coûts. Gemini seul oublie encore des exclusions ; des règles locales ajoutent donc toujours celles qu'elles trouvent : sur 50 demandes de test que j'ai écrites, 1 exclusion sur 27 est manquée, contre 5 pour Gemini seul et 4 pour les règles seules, au prix de quelques aliments retirés à tort. Tests Jest, parcours Playwright, CI.\n\n**Technologies utilisées :** React 19, React Router 7, graphiques SVG, fonctions Vercel, Gemini (Vertex AI), Jest, Playwright, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/muscule_ia",
    // Opens filled with a fictional profile from "Voir un exemple"; /api/coach runs on Gemini 3.5 Flash-Lite.
    demoLink: "https://muscule-ia.vercel.app",
  },
  {
    id: "serie",
    imgPath: serieClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: serieClipMp4,
      webm: serieClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A bench press set goes up to 67.5 kg and starts the rest timer, a photo of a leg press gets a saved Gemini analysis, a search finds the squats, then the progress curve appears.",
        fr: "Une série de développé couché passe à 67,5 kg et lance le repos, la photo d'une presse reçoit une analyse Gemini enregistrée, une recherche trouve les squats, puis la courbe de progression s'affiche.",
      },
    },
    category: "web",
    title: {
      en: "SÉRIE. — Workout log",
      fr: "SÉRIE. — Carnet de musculation",
    },
    summary: {
      en: "646 exercises, routines and records, on phone and desktop. Recognises a gym machine from a photo: 91% right on 106 photos, mostly labelled by an AI.",
      fr: "646 exercices, routines et records, sur téléphone et ordinateur. Reconnaît une machine en photo : 91 % de réussite sur 106 photos, étiquetées surtout par une IA.",
    },
    description: {
      en: "Workout log for phone and desktop, as a PWA and an Android/iOS app (Capacitor): routines, set logging next to the previous session, rest timer, records and progress charts over 646 exercises. Each notebook is one Supabase JSONB row behind row-level security, written with a revision number so two devices never silently overwrite each other. A serverless function asks Gemini for schema-constrained JSON to identify a gym machine from a photo. On 106 public photos, Gemini 3.5 Flash names the machine correctly 91% of the time (95% CI 83 to 95) and refuses all 20 unrelated photos; most labels were set by an AI without human review. The site works without an account: the notebook stays on the device. The link opens a sample notebook, and sign-up is closed for now. Experimental on-device rep counter (MediaPipe Pose): within one rep on 92% of 25 unseen squat videos, against 32% for the first version. It is off for the bench press, where it missed most reps. Unit tests, Playwright scenarios with axe-core audits, CI.\n\n**Tech stack:** JavaScript, esbuild, Supabase (Auth, PostgreSQL, RLS), Capacitor, MediaPipe, Gemini API, Vercel, Playwright, axe-core, GitHub Actions",
      fr: "Carnet de musculation pour téléphone et ordinateur, en PWA et en application Android/iOS (Capacitor) : routines, saisie des séries à côté de la séance précédente, minuteur de repos, records et courbes de progression sur 646 exercices. Chaque carnet est une ligne JSONB Supabase protégée par RLS, écrite avec un numéro de révision pour que deux appareils ne s'écrasent jamais en silence. Une fonction serverless demande à Gemini un JSON contraint par schéma pour reconnaître une machine sur photo. Sur 106 photos publiques, Gemini 3.5 Flash nomme bien la machine dans 91 % des cas (IC à 95 % : 83 à 95) et refuse les 20 photos hors sujet ; la plupart des étiquettes ont été posées par une IA sans relecture humaine. Le site marche sans compte : le carnet reste sur l'appareil. Le lien ouvre un carnet d'exemple, et les inscriptions sont fermées pour l'instant. Compteur de répétitions expérimental sur l'appareil (MediaPipe Pose) : juste à une répétition près sur 92 % de 25 vidéos de squat jamais vues, contre 32 % pour la première version. Il est coupé au développé couché, où il ratait la plupart des répétitions. Tests unitaires, parcours Playwright avec audits axe-core, CI.\n\n**Technologies utilisées :** JavaScript, esbuild, Supabase (Auth, PostgreSQL, RLS), Capacitor, MediaPipe, API Gemini, Vercel, Playwright, axe-core, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/gym-static",
    // Opens a sample notebook (nothing saved), in the browser's language. The note goes once
    // sign-up is open again.
    demoLink: "https://gym-static-kohl.vercel.app/?visiteur",
    demoLinkEn: "https://gym-static-kohl.vercel.app/?visiteur&lang=en",
    demoNote: {
      en: "The site works without an account: the notebook stays on the device. The link opens a sample notebook, and sign-up is closed for now.",
      fr: "Le site marche sans compte : le carnet reste sur l'appareil. Le lien ouvre un carnet d'exemple, et les inscriptions sont fermées pour l'instant.",
    },
  },
  {
    id: "movie-card",
    imgPath: movieCardClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: moviecardClipMp4,
      webm: moviecardClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Two random draws change the film on the marquee, marking a film as seen prints its card, CinéBot suggests a Korean thriller, then a card opens from the collection. The wait for the answer is cut.",
        fr: "Deux tirages changent le film au fronton, un film marqué comme vu donne sa carte, CinéBot propose un thriller coréen, puis une carte s'ouvre dans la collection. L'attente de la réponse est coupée.",
      },
    },
    category: "web",
    title: {
      en: "MovieCard — Learning world cinema, one card at a time",
      fr: "MovieCard — Devenir cinéphile, carte après carte",
    },
    summary: {
      en: "341 films, and a collectible card for each one watched. On 50 questions, the assistant's search puts 98% of the expected films in its top 5.",
      fr: "341 films, et une carte à collectionner par film vu. Sur 50 questions, la recherche de l'assistant place 98 % des films attendus dans ses 5 premiers résultats.",
    },
    description: {
      en: "A gamified platform for learning world cinema: 341 curated films from 1920 to 2023, suggestions that steer you toward genres, countries and decades you have not explored, and a unique collectible card for every film watched, generated deterministically with a seeded PRNG (5 rarities, PNG export). Educational content (22 film movements, director profiles) generated once with Gemini 2.5 Flash; cinephile score, streaks and 50 badges. The CineBot assistant finds films with a hybrid search (keywords, filters and embeddings; recall@5 of 0.98 on 50 test questions, up from 0.19), adds the user's history, then streams a reply from Gemini 3.5 Flash-Lite on Vertex AI. AI-written texts are labelled and were checked against Wikipedia on 39 random films: 2.6% of the 196 verifiable claims were wrong, according to Gemini verdicts reviewed by an AI agent, not by a person. A read-only visitor account (restrictive RLS policies, 403 on the routes that write user data) lets anyone try it without signing up, and the chat is limited per IP address. Vitest tests, GitHub Actions CI.\n\n**Tech stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, Recharts, Supabase (Auth, RLS), TMDB API, Gemini (Vertex AI), Vitest, GitHub Actions, Vercel",
      fr: "Plateforme ludique pour apprendre le cinéma mondial : 341 films de 1920 à 2023, des suggestions qui poussent vers les genres, pays et décennies encore inexplorés, et une carte à collectionner unique pour chaque film vu, générée de façon déterministe par un générateur à graine (5 raretés, export PNG). Contenu éducatif (22 mouvements, fiches réalisateurs) généré une fois avec Gemini 2.5 Flash ; score cinéphile, séries et 50 badges. Le chatbot CineBot retrouve les films par une recherche hybride (mots-clés, filtres et embeddings ; rappel@5 de 0,98 sur 50 questions de test, contre 0,19 avant), y ajoute l'historique de l'utilisateur, puis répond en streaming avec Gemini 3.5 Flash-Lite sur Vertex AI. Les textes écrits par IA sont signalés et ont été confrontés à Wikipédia sur 39 films tirés au hasard : 2,6 % des 196 affirmations vérifiables étaient fausses, d'après des verdicts de Gemini relus par un agent IA, pas par une personne. Un compte visiteur en lecture seule (politiques RLS restrictives, 403 sur les routes qui écrivent des données utilisateur) permet de l'essayer sans s'inscrire, et le chat est limité par adresse IP. Tests Vitest, CI GitHub Actions.\n\n**Technologies utilisées :** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, Recharts, Supabase (Auth, RLS), API TMDB, Gemini (Vertex AI), Vitest, GitHub Actions, Vercel",
    },
    ghLink: "https://github.com/yanimohellebi26/MovieCard",
    // Signs in as the read-only demo account (visitor mode) and opens its collection.
    demoLink: "https://moviecard-seven.vercel.app/visiteur",
  },
  {
    id: "movie-quotes",
    imgPath: movieQuotesClipImg,
    imgSize: [1280, 800],
    clip: {
      mp4: movieQuotesClipMp4,
      webm: movieQuotesClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "From sound alone, the page names two film excerpts, the line and the character. The wait, 7.4 s then 6.5 s, is cut. A sped-up recording then shows the browser extension.",
        fr: "À partir du son seul, la page retrouve le film, la réplique et le personnage de deux extraits. L'attente, 7,4 s puis 6,5 s, est coupée. L'extension est montrée par un enregistrement accéléré.",
      },
    },
    category: "ml",
    title: {
      en: "Movie Quote Catcher — Chrome extension and quote-capture API",
      fr: "Movie Quote Catcher — Extension Chrome et API de capture de répliques",
    },
    summary: {
      en: "A shortcut captures the last 30 seconds of a film in Chrome, and Gemini names it. On 50 excerpts of old films: 9 right titles, 17 wrong, 24 unanswered.",
      fr: "Un raccourci capture les 30 dernières secondes d'un film dans Chrome, et Gemini le nomme. Sur 50 extraits de vieux films : 9 bons titres, 17 mauvais, 24 sans réponse.",
    },
    description: {
      en: "Phase 1 prototype for saving a film line without leaving the screen (non-DRM content such as YouTube, Vimeo or local files). The Manifest V3 extension keeps a 60 s 16 kHz audio ring buffer (tabCapture, offscreen document, AudioWorklet) and sends the last 30 s as WAV to a Hono/Node API, which transcribes them (Gemini in the online demo; Whisper is an option, not tried for real yet), asks Gemini for the line, film, year and character under a JSON schema, and halves confidence if the quote does not appear in the transcript. With Vertex AI, a film needs two matching answers out of three, then the model must be able to continue the dialogue; otherwise it is shown as not confirmed. On 50 excerpts of 30 s from 25 public-domain films, it named the right film 9 times, a wrong one 17 times and none 24 times; it also named a film for 8 of 20 invented dialogues. Quotes are saved in an extension notebook with Markdown export. Upload byte checks, per-client quotas, offline mode, Vitest tests (fake providers, synthetic audio fixtures), CI. The online demo gives real answers, within quotas. An end-to-end run in a real Chromium on 3 public-domain excerpts found 3 films, then 2 on a second run; YouTube has not been tested.\n\n**Tech stack:** TypeScript, Chrome Extension (Manifest V3, AudioWorklet), Node.js, Hono, OpenAI Whisper, Google Gemini, esbuild, Vitest, GitHub Actions, Vercel",
      fr: "Prototype de phase 1 pour capturer une réplique de film sans quitter l'écran (contenus sans DRM comme YouTube, Vimeo ou fichiers locaux). L'extension Manifest V3 garde un tampon audio circulaire de 60 s à 16 kHz (tabCapture, document offscreen, AudioWorklet) et envoie les 30 dernières secondes en WAV à une API Hono/Node, qui les transcrit (Gemini dans la démo en ligne ; Whisper au choix, pas encore essayé en réel), demande à Gemini la réplique, le film, l'année et le personnage selon un schéma JSON, puis divise la confiance par deux si la réplique ne figure pas dans la transcription. Avec Vertex AI, un film demande deux réponses concordantes sur trois, puis le modèle doit savoir continuer le dialogue ; sinon il est affiché comme non confirmé. Sur 50 extraits de 30 s tirés de 25 films du domaine public, il a donné le bon film 9 fois, un mauvais 17 fois et aucun 24 fois ; il a aussi nommé un film pour 8 dialogues inventés sur 20. Les répliques rejoignent un carnet avec export Markdown. Contrôle des octets envoyés, quotas par client, mode hors ligne, tests Vitest (faux fournisseurs, audio synthétique), CI. La démo en ligne donne de vraies réponses, dans la limite de quotas. Un essai de bout en bout dans un vrai Chromium, sur 3 extraits du domaine public, a retrouvé 3 films, puis 2 au second passage ; YouTube n'a pas été testé.\n\n**Technologies utilisées :** TypeScript, extension Chrome (Manifest V3, AudioWorklet), Node.js, Hono, OpenAI Whisper, Google Gemini, esbuild, Vitest, GitHub Actions, Vercel",
    },
    privateRepo: true,
    // Hosted page and API with real answers, within quotas.
    demoLink: "https://movie-quote-catcher.vercel.app",
  },
  {
    id: "welcome-to-lyon",
    imgPath: welcomeLyonImg,
    imgSize: [1280, 800],
    clip: {
      mp4: welcomeToLyonClipMp4,
      webm: welcomeToLyonClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Another country and an arrival on 18 January give 19 steps and a visa deadline. One step opens with its cost and papers, then come the week's meet-ups and the weekend's music events.",
        fr: "Un autre pays et une arrivée le 18 janvier donnent 19 démarches et une date limite de visa. Une démarche s'ouvre avec son coût et ses papiers, puis viennent les rendez-vous de la semaine et la musique du week-end.",
      },
    },
    category: "web",
    title: {
      en: "Welcome to Lyon — Arrival guide for international students",
      fr: "Welcome to Lyon — Guide d'arrivée des étudiants internationaux",
    },
    summary: {
      en: "For international students arriving in Lyon: 21 steps from the visa to housing aid, weekly meet-ups, 107 associations and a bilingual events calendar.",
      fr: "Pour les étudiants internationaux qui arrivent à Lyon : 21 démarches, du visa à l'aide au logement, des rendez-vous chaque semaine, 107 associations et un agenda bilingue.",
    },
    description: {
      en: "A bilingual guide for international students arriving in Lyon. It lists 21 steps, from the visa to health insurance, housing aid and transport, each with its cost, its papers and the official page; nationality and arrival date select the steps and compute the visa deadline, and the answers stay on the device. Weekly meet-ups are sorted by day and 107 associations by theme. The calendar has a page for each event, with its source, its collection date and a link to the organiser; unknown prices and times stay marked as unknown. The public site is a read-only copy, imported twice a week from the open data of Lyon Night Guide. Behind it, a collector reads ten sources and an editorial desk corrects events, compares them with their source and merges duplicates, with an undo and an audit log.\n\n**Tech stack:** React 19, TypeScript, vinext, Tailwind CSS, Drizzle ORM, Cloudflare D1, Playwright, GitHub Actions",
      fr: "Un guide bilingue pour les étudiants internationaux qui arrivent à Lyon. Il réunit 21 démarches, du visa à l'assurance maladie, à l'aide au logement et aux transports, chacune avec son coût, ses papiers et la page officielle ; la nationalité et la date d'arrivée choisissent les démarches et calculent l'échéance du visa, et les réponses restent sur l'appareil. Les rendez-vous de la semaine sont rangés par jour et 107 associations par thème. L'agenda donne une page à chaque événement, avec sa source, sa date de collecte et un lien vers l'organisateur ; un prix ou un horaire inconnu reste signalé comme tel. Le site public est une copie en lecture seule, importée deux fois par semaine depuis les données ouvertes de Lyon Night Guide. Derrière, un collecteur lit dix sources et un espace éditorial corrige les événements, les compare à leur source et fusionne les doublons, avec retour en arrière et journal.\n\n**Technologies utilisées :** React 19, TypeScript, vinext, Tailwind CSS, Drizzle ORM, Cloudflare D1, Playwright, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/welcome-to-lyon",
    demoLink: "https://welcome-to-lyon.vercel.app",
    demoLinkEn: "https://welcome-to-lyon.vercel.app/en",
  },
  {
    id: "paris",
    imgPath: parisImg,
    imgSize: [1280, 800],
    clip: {
      mp4: parisClipMp4,
      webm: parisClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "On a Saturday evening set for the recording: the hour slides from 9 pm to 2 am and the count of open places follows, then the map, a night planned in two stops and the Pigalle page.",
        fr: "Un samedi soir choisi pour l'enregistrement : l'heure glisse de 21 h à 2 h et le nombre de lieux ouverts suit, puis la carte, une soirée composée en deux étapes et la page de Pigalle.",
      },
    },
    category: "web",
    title: {
      en: "Paris by Night — Which bars are open now",
      fr: "Paris by Night — Les bars ouverts, heure par heure",
    },
    summary: {
      en: "2,129 bars, clubs and music venues in Paris on a street map, hour by hour. A place only shows as open if its hours were checked within a year.",
      fr: "2 129 bars, clubs et salles de concert de Paris sur une carte des rues, heure par heure. « Ouvert » suppose des horaires de moins d'un an.",
    },
    description: {
      en: "Guide to Paris at night, in French and English: 2,129 bars, pubs, clubs and music venues from OpenStreetMap, on a street map. Move the hour along the evening to see what stays open, plan a night in two stops with the last metros, and send friends an invitation that fits in a link. I compared the data with the venues' own websites before correcting it: 16 of the 27 opening hours I could compare were wrong on at least one day. So the site only says \"open\" for the 298 places whose hours were checked within a year, and shows the others as to be confirmed. That does not remove every error: 7 of 20 checked places still differed on at least one evening. It is a static site, with no account and no server.\n\n**Tech stack:** React 18, TypeScript, Vite, MapLibre GL, OpenStreetMap, GitHub Actions",
      fr: "Guide de Paris la nuit, en français et en anglais : 2 129 bars, pubs, clubs et salles de concert tirés d'OpenStreetMap, sur une carte des rues. On fait glisser l'heure pour voir ce qui reste ouvert, on compose une soirée en deux étapes avec les derniers métros, et on envoie à ses amis une invitation qui tient dans un lien. J'ai comparé les données aux sites des lieux avant de les corriger : 16 des 27 horaires comparables étaient faux au moins un jour. Le site ne dit donc « ouvert » que pour les 298 lieux dont les horaires ont été contrôlés depuis moins d'un an, et affiche les autres « à confirmer ». Il reste des erreurs : 7 lieux contrôlés sur 20 s'écartaient encore un soir au moins. C'est un site statique, sans compte ni serveur.\n\n**Technologies utilisées :** React 18, TypeScript, Vite, MapLibre GL, OpenStreetMap, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/paris",
    demoLink: "https://paris-by-night-umber.vercel.app",
    demoLinkEn: "https://paris-by-night-umber.vercel.app/en",
  },
  {
    id: "portfolio",
    imgPath: portfolioImg,
    imgSize: [1280, 800],
    clip: {
      mp4: portfolioClipMp4,
      webm: portfolioClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The home page moves down to the selected projects. In the list, the recording of the Lyon guide plays in its card, a filter keeps the 10 agent projects, then CypherTune's page opens.",
        fr: "L'accueil descend jusqu'aux projets choisis. Dans la liste, la démo du guide de Lyon se lit dans sa fiche, un filtre garde les 10 projets d'agents, puis la page de CypherTune s'ouvre.",
      },
    },
    category: "web",
    title: {
      en: "Portfolio — This website and its assistant",
      fr: "Portfolio — Ce site et son assistant",
    },
    summary: {
      en: "This site. Its pages and its assistant draw on the same data, and a test fails as soon as the assistant falls behind.",
      fr: "Ce site. Pages et assistant partent des mêmes données, et un test échoue dès que l'assistant prend du retard.",
    },
    description: {
      en: "The site you are browsing: a bilingual FR/EN React app with light and dark themes, a command palette (Ctrl+K) and a filterable project list. Pages, `llms.txt` and the site assistant share one data layer: the assistant's system prompt is generated from it, and a test fails when it is out of date. The assistant calls Gemini 3.5 Flash on Vertex AI (OpenAI as a fallback) through a Vercel serverless function, with input validation and rate limiting.\n\n**Tech stack:** React, Tailwind CSS, Express, Vercel Functions, Vertex AI (Gemini), OpenAI API, Jest",
      fr: "Le site que vous parcourez : application React bilingue FR/EN, thèmes clair et sombre, palette de commandes (Ctrl+K) et liste de projets filtrable. Les pages, `llms.txt` et l'assistant du site partagent une même source de données : le prompt de l'assistant en est généré, et un test échoue s'il n'est plus à jour. L'assistant appelle Gemini 3.5 Flash sur Vertex AI (OpenAI en repli) par une fonction serverless Vercel, avec validation des entrées et limitation de débit.\n\n**Technologies utilisées :** React, Tailwind CSS, Express, Vercel Functions, Vertex AI (Gemini), API OpenAI, Jest",
    },
    ghLink: "https://github.com/yanimohellebi26/portfolio",
    demoLink: "https://www.yanimohellebi.tech",
  },
  {
    id: "campus-connect",
    imgPath: campusConnectClipImg,
    imgSize: [1280, 800],
    clip: {
      mp4: campusConnectClipMp4,
      webm: campusConnectClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A fictional student filters projects, applies to one, accepts Nora into their own team, signs up for a Git workshop and tries several portfolio themes.",
        fr: "Un profil étudiant fictif filtre les projets, postule, accepte Nora dans son équipe, s'inscrit à un atelier Git et essaie plusieurs thèmes de portfolio.",
      },
    },
    category: "web",
    title: {
      en: "Campus Connect — Projects, events and internships on campus",
      fr: "Campus Connect — Projets, événements et stages sur le campus",
    },
    summary: {
      en: "Students find a project team, an event or an internship. The search only shows items that exist; 28 end-to-end tests cover the API.",
      fr: "On y trouve une équipe de projet, un événement ou un stage. La recherche ne montre que des fiches existantes ; 28 tests de bout en bout couvrent l'API.",
    },
    description: {
      en: "A site for the students of a campus: find a team for a project, see what is on this week, look for an internship, reread course notes. Visitors can try everything without an account (apply, accept an application, register, create an event, write in a room) and their changes stay in the browser; people, companies and projects are invented. Accounts go through a NestJS API on PostgreSQL, behind the same interface as the visitor mode. Its 28 end-to-end tests run on a real PostgreSQL and check, among other things, that the last place is never given twice; 46 more cover the interface. For the search, Gemini picks among the site's own items and the server drops anything its searches did not return; without the model, a keyword search takes over and the page says so. On 15 held-out requests, the first result was right 10 and 12 times out of 12 in two runs, against 10 for keyword search; the demo's texts have been rewritten since. No e-mail verification and no real-time messages.\n\n**Tech stack:** TypeScript, React 18, Vite, TanStack Query, NestJS 11, Prisma 6, PostgreSQL 16, Gemini, Supertest, Vitest, GitHub Actions, Vercel",
      fr: "Un site pour les étudiants d'un campus : trouver une équipe pour un projet, voir ce qui se passe cette semaine, chercher un stage, relire une fiche de cours. Un visiteur essaie tout sans compte (postuler, accepter une candidature, s'inscrire, créer un événement, écrire dans un salon) et ses changements restent dans son navigateur ; personnes, entreprises et projets sont inventés. Les comptes passent par une API NestJS sur PostgreSQL, derrière la même interface que le mode visiteur. Ses 28 tests de bout en bout tournent sur un vrai PostgreSQL et vérifient entre autres que la dernière place n'est jamais donnée deux fois ; 46 autres couvrent l'interface. Pour la recherche, Gemini choisit parmi les fiches du site et le serveur écarte tout ce que ses recherches n'ont pas renvoyé ; sans le modèle, une recherche par mots prend le relais et la page le dit. Sur 15 demandes gardées de côté, le premier résultat était juste 10 et 12 fois sur 12 en deux passages, contre 10 pour la recherche par mots ; les textes de la démo ont été réécrits depuis. Pas de vérification d'adresse e-mail ni de messagerie en temps réel.\n\n**Technologies utilisées :** TypeScript, React 18, Vite, TanStack Query, NestJS 11, Prisma 6, PostgreSQL 16, Gemini, Supertest, Vitest, GitHub Actions, Vercel",
    },
    ghLink: "https://github.com/yanimohellebi26/CampusConnect",
    // Visitor mode on invented data; accounts are open too.
    demoLink: "https://campusconnect-tawny-six.vercel.app",
    demoLang: "fr",
  },
  /* ── Games and algorithms ──────────────────────────── */
  {
    id: "shield",
    imgPath: shieldClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: shieldClipMp4,
      webm: shieldClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A charged attack breaks a shield for 17 damage at a table of 4, a hidden card is saved at a table of 6, then an attack in a duel.",
        fr: "Une attaque chargée perce un bouclier et inflige 17 dégâts à une table de 4, une carte cachée est mise en réserve à une table de 6, puis une attaque en duel.",
      },
    },
    category: "else",
    title: {
      en: "SHIELD — Online card and bluff game",
      fr: "SHIELD — Jeu de cartes et de bluff en ligne",
    },
    summary: {
      en: "2 to 8 players, online or against the computer. The server decides: each player receives only what they may see.",
      fr: "De 2 à 8 joueurs, en ligne ou contre l'ordinateur. Le serveur arbitre : chacun ne reçoit que ce qu'il a le droit de voir.",
    },
    description: {
      en: "Web adaptation of a house card game for 2 to 8 players, against the computer or online. A deterministic TypeScript rules engine runs in the browser and on an authoritative Colyseus server: each player only receives what they may see. Online tables with 5-letter codes, bots for empty seats and absent players, 3D table in React Three Fiber, phone layout, FR/EN. A game is recorded only if every player ticks the box, without their names; it is then checked by replay and kept for later reinforcement learning. Vitest and Playwright tests.\n\n**Tech stack:** TypeScript, React, Vite, React Three Fiber (Three.js), Zustand, GSAP, Colyseus, Node.js, Express, Vitest, fast-check, Playwright, Vercel, Render",
      fr: "Adaptation web d'un jeu de cartes maison, de 2 à 8 joueurs, contre l'ordinateur ou en ligne. Un moteur de règles déterministe en TypeScript tourne dans le navigateur et sur un serveur Colyseus qui fait autorité : chaque joueur ne reçoit que ce qu'il a le droit de voir. Tables en ligne avec code à 5 lettres, bots sur les places libres et à la place des absents, table 3D en React Three Fiber, version téléphone, FR/EN. Une partie n'est enregistrée que si tous les joueurs cochent la case, sans leur nom ; elle est alors vérifiée par rejeu et gardée pour de l'apprentissage par renforcement. Tests Vitest et Playwright.\n\n**Technologies utilisées :** TypeScript, React, Vite, React Three Fiber (Three.js), Zustand, GSAP, Colyseus, Node.js, Express, Vitest, fast-check, Playwright, Vercel, Render",
    },
    ghLink: "https://github.com/yanimohellebi26/shield",
    demoLink: "https://shield-game-five.vercel.app",
    collabLink: "https://github.com/yanimohellebi26/shield/issues/new",
  },
  {
    id: "pontifex",
    imgPath: pontifexClipImg,
    imgSize: [1280, 800],
    clip: {
      mp4: pontifexClipMp4,
      webm: pontifexClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The deck runs through the cipher's five steps, encrypts a message and decrypts it back. The page then counts 9,024 repeats in 200,000 values, or 1 in 22.2.",
        fr: "Le paquet déroule les cinq opérations du chiffre, chiffre un message puis le déchiffre. La page compte ensuite 9 024 répétitions sur 200 000 valeurs, soit 1 sur 22,2.",
      },
    },
    category: "academic",
    title: {
      en: "Pontifex — Solitaire cipher and RAG assistant",
      fr: "Pontifex — Chiffre de Solitaire et assistant RAG",
    },
    summary: {
      en: "Bruce Schneier's playing-card cipher, animated step by step, and an assistant that answers from the original paper.",
      fr: "Le chiffre à jeu de cartes de Bruce Schneier, animé pas à pas, et un assistant qui répond d'après l'article d'origine.",
    },
    description: {
      en: "Bruce Schneier's Solitaire stream cipher (the “Pontifex” of Cryptonomicon) in a Streamlit app: encryption and decryption, a step-by-step demo animating the five deck operations, and keystream analysis (Schneier's test vectors, χ², entropy, index of coincidence, NIST runs test, avalanche effect, Crowley's bias, key-reuse attack). A RAG assistant (ChromaDB + Gemini) answers from Schneier's paper and Crowley's analysis, with an offline mode when no API key is set. The web demo shows the cipher. The assistant and the full keystream analysis are in the Streamlit app, which takes about a minute to wake up. pytest tests, GitHub Actions CI, 16-page report.\n\n**Tech stack:** Python, Streamlit, Google Gemini, ChromaDB, NumPy, SciPy, pandas, Plotly, Pillow, pytest, GitHub Actions",
      fr: "Le chiffrement par flux Solitaire de Bruce Schneier (le « Pontifex » de Cryptonomicon) dans une application Streamlit : chiffrement et déchiffrement, démonstration pas à pas qui anime les cinq opérations sur le paquet, et analyse du flux de clés (vecteurs de test de Schneier, χ², entropie, indice de coïncidence, test des runs NIST, effet avalanche, biais de Crowley, attaque par réutilisation de clé). Un assistant RAG (ChromaDB + Gemini) répond à partir de l'article de Schneier et de l'analyse de Crowley, avec un mode hors ligne sans clé API. La démo web montre le chiffre. L'assistant et l'analyse complète du flux sont dans l'application Streamlit, qui met environ une minute à se réveiller. Tests pytest, CI GitHub Actions, rapport de 16 pages.\n\n**Technologies utilisées :** Python, Streamlit, Google Gemini, ChromaDB, NumPy, SciPy, pandas, Plotly, Pillow, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/crypto",
    demoLink: "https://solitaire-pontifex.vercel.app",
    demoLinkEn: "https://solitaire-pontifex.vercel.app/?lang=en",
    demoNote: {
      en: "The web demo shows the cipher. The assistant and the full keystream analysis are in the Streamlit app, which takes about a minute to wake up.",
      fr: "La démo web montre le chiffre. L'assistant et l'analyse complète du flux sont dans l'application Streamlit, qui met environ une minute à se réveiller.",
    },
    moreLinks: [
      { label: { en: "Full app (Streamlit, in French)", fr: "Application complète (Streamlit)" }, href: "https://crypto-master1.streamlit.app/" },
    ],
  },
  {
    id: "mind",
    imgPath: mindImg,
    imgSize: [1280, 800],
    clip: {
      mp4: mindClipMp4,
      webm: mindClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "In the last round a star discards one card from each hand, the player and the robot lay their cards in rising order without speaking, then the sun comes up. The deal was chosen and the end of the round is cut.",
        fr: "À la dernière manche, une étoile défausse une carte de chaque main, le joueur et le robot posent leurs cartes dans l'ordre sans se parler, puis le jour se lève. La donne est choisie et la fin de manche coupée.",
      },
    },
    category: "academic",
    title: {
      en: "The Mind — Card game with a robot that learns your pace",
      fr: "The Mind — Jeu de cartes avec un robot qui apprend votre rythme",
    },
    summary: {
      en: "The robot wins 38.0% of simulated games, against 11.6% with a fixed rule. A plain average of your pace does as well.",
      fr: "Le robot gagne 38,0 % des parties simulées, contre 11,6 % avec une règle fixe. Une simple moyenne de votre rythme fait aussi bien.",
    },
    description: {
      en: "The Mind asks players to lay their cards in ascending order without talking: the only signal is how long each one waits. The original version is in C, with a multithreaded TCP server (pthreads, mutexes, condition variables), a console client and an SDL2 robot player that calls its model through the Python C API. The browser version, in TypeScript and three.js, seats you at a table across from the same robot, with eight rounds, lives and stars; the room, the robot and the cards are built in code. An XGBoost model estimates the partner's pace from the waits it has seen, then waits in proportion to the gap between cards. With the C rules and simulated partners of unknown pace (20,000 games), the robot wins 38.0% of games, versus 11.6% for a fixed rule of one second per point and 0.02% for the first model. A plain running average of the observed pace does as well (38.3%), so the gain comes from observing the partner, not from XGBoost. An automated test checks that neither the page nor the sounds give away the robot's delay.\n\n**Tech stack:** C, TCP sockets, pthreads, SDL2, Python C API, XGBoost, TypeScript, three.js, Vite, Web Audio, pytest, Vitest, GitHub Actions",
      fr: "Dans The Mind, on pose ses cartes dans l'ordre croissant sans se parler : le seul signal est le temps que chacun laisse passer. La version d'origine est en C, avec un serveur TCP multithread (pthreads, mutex, variables de condition), un client console et un joueur robot SDL2 qui appelle son modèle par l'API C de Python. La version du navigateur, en TypeScript et three.js, vous installe à une table face au même robot, avec huit manches, des vies et des étoiles ; la pièce, le robot et les cartes sont construits par le code. Un modèle XGBoost estime le rythme du partenaire d'après ses attentes observées, puis attend en proportion de l'écart entre les cartes. Avec les règles de la version C et des partenaires simulés au rythme inconnu (20 000 parties), le robot gagne 38,0 % des parties, contre 11,6 % pour une règle fixe d'une seconde par point et 0,02 % pour le premier modèle. Une simple moyenne du rythme observé fait aussi bien (38,3 %) : le gain vient de l'observation du partenaire, pas de XGBoost. Un test automatique vérifie que ni la page ni les sons ne trahissent le délai du robot.\n\n**Technologies utilisées :** C, sockets TCP, pthreads, SDL2, API C de Python, XGBoost, TypeScript, three.js, Vite, Web Audio, pytest, Vitest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/the_mind",
    demoLink: "https://the-mind-maree.vercel.app",
  },
  {
    id: "monde-de-yani",
    imgPath: mondeImg,
    imgSize: [1440, 900],
    clip: {
      mp4: mondeDeYaniClipMp4,
      webm: mondeDeYaniClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The 4x4 drives up to the cinema, the character walks in, a race starts on the circuit, then a click on the map leads to the AI lab. The trips between places are cut.",
        fr: "Le 4x4 roule jusqu'au cinéma, le personnage y entre, une course démarre sur le circuit, puis un clic sur la carte mène au labo IA. Les trajets entre les lieux sont coupés.",
      },
    },
    category: "else",
    title: {
      en: "Monde de Yani — A 3D island to explore by car",
      fr: "Monde de Yani — Une île en 3D à visiter en voiture",
    },
    summary: {
      en: "A small 3D island to visit by car, on foot or on skates, where each building holds something I like. Built on Bruno Simon's open-source engine.",
      fr: "Une petite île en 3D à visiter en voiture, à pied ou en patins, où chaque bâtiment abrite une chose que j'aime. Construite sur le moteur libre de Bruno Simon.",
    },
    description: {
      en: "A small 3D island to visit by car, on foot or on skates: a library, a cinema, a record shop, a museum, a gym, an arcade, a running track and a racing circuit with lap times. The engine (WebGPU rendering, Rapier physics, weather, the day and night cycle) and some of the objects (trees, benches, lampposts, lanterns, crates) come from Bruno Simon's folio-2025, published under the MIT licence. The island, the nine buildings and their interiors, the character and the car (modelled by Blender scripts), walking, swimming, skating, the timed circuit and the bowling were made for this project.\n\n**Tech stack:** Three.js, WebGPU (TSL), Rapier, Blender (Python API), Vite",
      fr: "Une petite île en 3D à visiter en voiture, à pied ou en patins : une bibliothèque, un cinéma, un disquaire, un musée, une salle de sport, une arcade, une piste d'athlétisme et un circuit chronométré. Le moteur (rendu WebGPU, physique Rapier, météo, cycle du jour et de la nuit) et une partie des objets (arbres, bancs, lampadaires, lanternes, caisses) viennent de folio-2025 de Bruno Simon, publié sous licence MIT. L'île, les neuf bâtiments et leur intérieur, le personnage et la voiture (modélisés par des scripts Blender), la marche, la nage, les patins, le circuit chronométré et le bowling ont été faits pour ce projet.\n\n**Technologies utilisées :** Three.js, WebGPU (TSL), Rapier, Blender (API Python), Vite",
    },
    ghLink: "https://github.com/yanimohellebi26/monde-de-yani",
    demoLink: "https://monde-de-yani.vercel.app",
    demoLinkEn: "https://monde-de-yani.vercel.app/?lang=en",
  },
  {
    id: "question2",
    imgPath: question2ClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: question2ClipMp4,
      webm: question2ClipWebm,
      size: [1280, 800],
      seconds: 15,
      local: true,
      shows: {
        en: "Live calls to the Flask API: scikit-learn's regression, a request for 20,000 samples refused, then the NumPy least squares landing on the same 10 predictions. Last, the recorded output of the 27 tests.",
        fr: "Appels en direct à l'API Flask : régression scikit-learn, demande de 20 000 échantillons refusée, puis moindres carrés NumPy, qui donnent les 10 mêmes prédictions. Enfin, la sortie enregistrée des 27 tests.",
      },
    },
    category: "ml",
    title: {
      en: "ML Package and API — Python packaging, Flask, Docker",
      fr: "Package ML et API — Packaging Python, Flask, Docker",
    },
    summary: {
      en: "A small scikit-learn pipeline turned into a service: pip package, Flask API, Docker image. 27 tests, and the image checked in CI.",
      fr: "Un petit pipeline scikit-learn devenu un service : paquet pip, API Flask, image Docker. 27 tests, et l'image vérifiée en CI.",
    },
    description: {
      en: "A pip-installable package generates synthetic data, computes statistics, trains a linear model (LDA, scikit-learn linear regression, or ordinary least squares written with NumPy) and predicts on new data. A Flask REST API exposes it with bounded, validated query parameters and an optional seed for reproducible answers; a Docker image serves it with Gunicorn as a non-root user. 27 pytest tests, one of which checks that the NumPy regression finds the same coefficients as scikit-learn. GitHub Actions tests Python 3.10 to 3.13, builds the image and calls the API inside the container.\n\n**Tech stack:** Python, Flask, Gunicorn, Docker, scikit-learn, NumPy, setuptools, pytest, GitHub Actions",
      fr: "Un paquet installable avec pip génère des données synthétiques, calcule des statistiques, entraîne un modèle linéaire (LDA, régression linéaire scikit-learn, ou moindres carrés écrits en NumPy) et prédit sur de nouvelles données. Une API REST Flask l'expose avec des paramètres bornés et validés et une graine optionnelle pour des réponses reproductibles ; une image Docker la sert avec Gunicorn sous un utilisateur non root. 27 tests pytest, dont un vérifie que la régression NumPy retrouve les coefficients de scikit-learn. GitHub Actions teste Python 3.10 à 3.13, construit l'image et appelle l'API dans le conteneur.\n\n**Technologies utilisées :** Python, Flask, Gunicorn, Docker, scikit-learn, NumPy, setuptools, pytest, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/question2_project",
  },
  {
    id: "graph-color",
    imgPath: graphImg,
    imgSize: [960, 600],
    clip: {
      mp4: graphClipMp4,
      webm: graphClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "Sped up, two algorithms color the same graph: greedy uses 9 colors, DSATUR 7. A vertex is drawn and linked, the coloring updates. On the last graph, greedy wins with 8 against 9.",
        fr: "En accéléré, deux algorithmes colorent le même graphe : 9 couleurs pour le glouton, 7 pour DSATUR. Un sommet est dessiné puis relié, tout se recolore. Sur le dernier graphe, le glouton gagne, 8 contre 9.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "Graph Tone Colouring — Greedy against DSATUR",
      fr: "Coloration par tons de graphes — Glouton contre DSATUR",
    },
    summary: {
      en: "Two algorithms adapted to colouring by tones, where each vertex gets several colours. On 20 random graphs, DSATUR uses 38.50 colours on average, against 42.35 for greedy.",
      fr: "Deux algorithmes adaptés à la coloration par tons, où chaque sommet reçoit plusieurs couleurs. Sur 20 graphes aléatoires, DSATUR en utilise 38,50 en moyenne, contre 42,35 pour le glouton.",
    },
    description: {
      en: "Two-person university project adapting greedy and DSATUR to tone colouring: each vertex gets b colours, and two vertices at distance d share fewer than d of them. An independent checker validates every colouring, and a seeded benchmark runs all algorithms on the same graphs. On 20 random graphs of 100 vertices (50% density, b = 2), DSATUR uses 38.5 colours on average against 42.35 for greedy. JUnit tests, CI.\n\n**Tech stack:** Java, Maven, JUnit 5, GitHub Actions",
      fr: "Projet universitaire à deux qui adapte le glouton et DSATUR à la coloration par tons : chaque sommet reçoit b couleurs, et deux sommets à distance d en partagent moins de d. Un contrôleur indépendant valide chaque coloration, et un benchmark à graines fixes lance tous les algorithmes sur les mêmes graphes. Sur 20 graphes aléatoires de 100 sommets (densité 50 %, b = 2), DSATUR utilise en moyenne 38,5 couleurs contre 42,35 pour le glouton. Tests JUnit, CI.\n\n**Technologies utilisées :** Java, Maven, JUnit 5, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/coloration-tons-graph",
    demoLink: "https://coloration-tons.vercel.app",
    demoLinkEn: "https://coloration-tons.vercel.app/en",
  },
  {
    id: "drol",
    imgPath: drolImg,
    imgSize: [1280, 800],
    clip: {
      mp4: drolClipMp4,
      webm: drolClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "The pirate blows up a crab with a powder barrel, fights across the decks, crosses a ship in a storm, then faces the boss. Each shot starts close to the action.",
        fr: "Le pirate fait sauter un crabe avec un baril de poudre, se bat de pont en pont, traverse un navire dans l'orage, puis affronte le chef. Chaque plan démarre près de l'action.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "DROL — Remake of a 1983 arcade game",
      fr: "DROL — Refonte d'un jeu d'arcade de 1983",
    },
    summary: {
      en: "Team project: a pirate platform game in Java, after an arcade game from 1983. The web version has six galleons, and a script finishes all six with real key presses.",
      fr: "Projet d'équipe : un jeu de plateforme pirate en Java, d'après un jeu d'arcade de 1983. La version web compte six galions, qu'un script finit tous au clavier.",
    },
    description: {
      en: "Team project: a pirate platform game in plain Java, inspired by Drol (Brøderbund, 1983): work your way down a galleon shown in cross-section, fight the crabs and bring the crew back to the rowboat. The web version takes up the solo mode and its two levels, then adds four galleons, six other opponents and a final duel. In CI, a script finishes all six galleons in a real browser, with the keyboard. UDP network co-op is unfinished. Art by Pixel Frog, sound effects from Kaarin Gaming's tutorial.\n\n**Tech stack:** Java, Swing, UDP, JUnit, TypeScript, Canvas, Vite, Playwright, GitHub Actions",
      fr: "Projet d'équipe : un jeu de plateforme en Java pur sur le thème des pirates, inspiré de Drol (Brøderbund, 1983) : il faut descendre les ponts d'un galion vu en coupe, combattre les crabes et ramener l'équipage au canot. La version web reprend le mode solo et ses deux niveaux, puis ajoute quatre galions, six autres adversaires et un duel final. En CI, un script finit les six galions au clavier dans un vrai navigateur. Le coopératif en réseau (UDP) est inachevé. Dessins de Pixel Frog, effets sonores du tutoriel de Kaarin Gaming.\n\n**Technologies utilisées :** Java, Swing, UDP, JUnit, TypeScript, Canvas, Vite, Playwright, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/DROL-GAME",
    demoLink: "https://drol-game.vercel.app/",
  },
  /* ── Earlier work ──────────────────────────────────── */
  {
    id: "ecommerce",
    imgPath: ecommerceImg,
    imgSize: [1280, 800],
    clip: {
      mp4: ecommerceClipMp4,
      webm: ecommerceClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A visitor adds 2 coffee pots, a hammer from the tools section and a leather item found by search, then changes two quantities and the order total updates.",
        fr: "Un visiteur note 2 cafetières, un marteau du rayon outillage et un article en cuir trouvé par la recherche, puis change deux quantités : le total est recalculé.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "MaxyPlace — PHP marketplace with three roles",
      fr: "MaxyPlace — Marketplace PHP à trois rôles",
    },
    summary: {
      en: "Marketplace in plain PHP, built by three: customers, vendors and administrators. One Docker command starts it, and regression tests run on three PHP versions.",
      fr: "Marketplace en PHP natif, réalisée à trois : clients, vendeurs, administrateurs. Une commande Docker la lance, et des tests de non-régression tournent sous trois versions de PHP.",
    },
    description: {
      en: "Marketplace built by a team of three at university, in plain PHP with a hand-written MVC structure. Customers browse the catalogue, fill a cart and place orders (simulated payment); vendors manage their products and approve or cancel each order line that concerns them; administrators manage users, products and orders. One Docker Compose command starts the site with demo data. A read-only visitor mode opens the catalogue and the cart without an account. Regression tests run on PHP 8.1, 8.3 and 8.4 in GitHub Actions, which then plays a customer journey and a visitor journey in Chrome.\n\n**Tech stack:** PHP, MySQL, PDO, JavaScript, HTML/CSS, Docker Compose, GitHub Actions",
      fr: "Marketplace réalisée à trois à l'université, en PHP natif avec une structure MVC écrite à la main. Les clients parcourent le catalogue, remplissent un panier et commandent (paiement simulé) ; les vendeurs gèrent leurs produits et valident ou annulent chaque ligne de commande qui les concerne ; les administrateurs gèrent utilisateurs, produits et commandes. Une commande Docker Compose lance le site avec des données de démonstration. Un mode visiteur en lecture seule ouvre le catalogue et le panier sans compte. Des tests de non-régression tournent sous PHP 8.1, 8.3 et 8.4 dans GitHub Actions, qui joue ensuite un parcours client et un parcours visiteur dans Chrome.\n\n**Technologies utilisées :** PHP, MySQL, PDO, JavaScript, HTML/CSS, Docker Compose, GitHub Actions",
    },
    privateRepo: true,
    demoLink: "https://maxyplace.vercel.app",
    demoLang: "fr",
    moreLinks: [{ label: { en: "Video", fr: "Vidéo" }, href: "https://youtu.be/t0eva3XYQFA" }],
  },
  {
    id: "bucket-sort",
    imgPath: bucketSortClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: bucketSortClipMp4,
      webm: bucketSortClipWebm,
      size: [1280, 800],
      seconds: 15,
      local: true,
      shows: {
        en: "In slow motion, 10 million integers are split between 4 processes, exchanged by value and sorted. The program checks its result, then recorded times: 1.17 s with 1 process, 0.24 s with 8.",
        fr: "Au ralenti, 10 millions d'entiers sont répartis entre 4 processus, échangés selon leur valeur et triés. Le programme vérifie son résultat, puis les temps relevés : 1,17 s avec 1 processus, 0,24 s avec 8.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "Distributed Bucket Sort — With MPI",
      fr: "Bucket sort distribué — Avec MPI",
    },
    summary: {
      en: "Distributed sort in C with MPI. On one machine, 10 million integers are sorted 7.73 times faster with 16 processes than with one.",
      fr: "Tri distribué en C avec MPI. Sur une seule machine, 10 millions d'entiers sont triés 7,73 fois plus vite avec 16 processus qu'avec un seul.",
    },
    description: {
      en: "Distributed Bucket Sort and Top-K extraction in C with MPI, plus a hybrid MPI + OpenMP variant. On a single machine, the MPI version sorts 10 million integers 7.7 times faster with 16 processes than with one, and extracts the Top-K (K = 1000) 9.8 times faster. Every program checks its output against a sequential sort, and regression tests run in GitHub Actions.\n\n**Tech stack:** C, MPI (OpenMPI), OpenMP, Python, Matplotlib, Bash, GitHub Actions",
      fr: "Bucket Sort distribué et extraction Top-K en C avec MPI, plus une variante hybride MPI + OpenMP. Sur une seule machine, la version MPI trie 10 millions d'entiers 7,7 fois plus vite avec 16 processus qu'avec un seul, et extrait le Top-K (K = 1000) 9,8 fois plus vite. Chaque programme compare son résultat à un tri séquentiel, et des tests de non-régression tournent dans GitHub Actions.\n\n**Technologies utilisées :** C, MPI (OpenMPI), OpenMP, Python, Matplotlib, Bash, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/Bucket_Sort",
  },
  {
    id: "oracle-bd",
    imgPath: oracleBdClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: oracleBdClipMp4,
      webm: oracleBdClipWebm,
      size: [1280, 800],
      seconds: 15,
      local: true,
      shows: {
        en: "Replayed measurements: Oracle drops the index once a query reads 0.66% of a table with 100-byte rows, 9.18% with 2,000-byte rows. Then the size of B-tree and bitmap indexes on six columns.",
        fr: "Mesures rejouées : Oracle abandonne l'index dès 0,66 % de la table lue avec des lignes de 100 octets, 9,18 % avec 2 000 octets. Puis la taille des index B-tree et bitmap sur six colonnes.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "Oracle Execution Plans — When is an index worth it?",
      fr: "Plans d'exécution Oracle — Quand un index sert-il ?",
    },
    summary: {
      en: "Measures when Oracle drops an index and reads the whole table. With scattered values, the switch comes at 0.66% of short rows and 9.18% of long ones.",
      fr: "Mesure quand Oracle abandonne un index pour lire toute la table. Valeurs dispersées : la bascule vient à 0,66 % des lignes courtes et à 9,18 % des longues.",
    },
    description: {
      en: "Measures when Oracle's cost-based optimiser drops an index for a full table scan. On 10,000 rows with scattered values, the switch comes at 0.66% of the rows when they are short (100-byte comment) and at 9.18% when they are long (2,000 bytes); with values stored in key order it moves to 27–37%. These thresholds come from the optimiser's estimated cost, not from run times. Also compares B-Tree and bitmap index sizes on six columns, and how AND/OR predicates combine indexes. One command recreates the database in Docker and replays every script; GitHub Actions checks the plans and the measurements.\n\n**Tech stack:** Oracle Database, PL/SQL, SQL*Plus, DBMS_XPLAN, AUTOTRACE, Docker, Bash, Python, GitHub Actions",
      fr: "Mesure le moment où l'optimiseur d'Oracle abandonne un index pour lire toute la table. Sur 10 000 lignes aux valeurs dispersées, la bascule se fait à 0,66 % des lignes si elles sont courtes (commentaire de 100 octets) et à 9,18 % si elles sont longues (2 000 octets) ; avec des valeurs rangées dans l'ordre de la clé, elle recule à 27–37 %. Ces seuils viennent du coût estimé par l'optimiseur, pas d'un temps d'exécution. Compare aussi la taille des index B-Tree et bitmap sur six colonnes, et la combinaison des index par les prédicats AND/OR. Une commande recrée la base dans Docker et rejoue tous les scripts ; GitHub Actions vérifie les plans et les mesures.\n\n**Technologies utilisées :** Oracle Database, PL/SQL, SQL*Plus, DBMS_XPLAN, AUTOTRACE, Docker, Bash, Python, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/oracle-plans-execution",
  },
  {
    id: "boutique-fleurs",
    imgPath: boutiqueFleursClipImg,
    imgSize: [1440, 900],
    clip: {
      mp4: boutiqueFleursClipMp4,
      webm: boutiqueFleursClipWebm,
      size: [1280, 800],
      seconds: 15,
      local: true,
      shows: {
        en: "A bouquet is composed flower by flower, with pink paper and a disposable vase: €14.40. A second one, sped up, brings the cart to €24.00, then it is removed.",
        fr: "Un bouquet se compose fleur par fleur, avec papier rose et vase jetable : 14,40 €. Un second, en accéléré, porte le panier à 24,00 €, puis il est retiré.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "Flower Shop — Desktop shop in Java",
      fr: "Boutique de fleurs — Boutique de bureau en Java",
    },
    summary: {
      en: "Florist's desktop shop built by four: account, bouquet to compose, cart. 176 tests; the florist's side is still a mock-up.",
      fr: "Boutique de fleuriste pour le bureau, réalisée à quatre : compte, bouquet à composer, panier. 176 tests ; le côté fleuriste n'est encore qu'une maquette.",
    },
    description: {
      en: "Team project (4 people) for a software engineering course: a desktop shop for a florist in Java Swing, built around the MVC, DAO and Observer patterns. Customers create an account (SQLite through a JDBC DAO layer), compose a bouquet (flowers, wrapping, vase) and manage their cart, whose views an Observer keeps in step. 176 JUnit 5 and Mockito tests, coverage with JaCoCo, CI. The florist's side is still mock-ups.\n\n**Tech stack:** Java 21, Swing, SQLite (JDBC), Maven, JUnit 5, Mockito, JaCoCo, GitHub Actions",
      fr: "Projet d'équipe (4 personnes) en génie logiciel : une boutique de fleuriste pour le bureau, en Java Swing, construite autour des patrons MVC, DAO et Observateur. Le client crée un compte (SQLite derrière une couche DAO en JDBC), compose un bouquet (fleurs, papier, vase) et gère son panier, dont un Observateur garde les vues à jour. 176 tests JUnit 5 et Mockito, couverture avec JaCoCo, CI. Le côté fleuriste n'est encore qu'une maquette.\n\n**Technologies utilisées :** Java 21, Swing, SQLite (JDBC), Maven, JUnit 5, Mockito, JaCoCo, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/boutique-roses",
  },
  {
    id: "poisson-gl",
    imgPath: poissonImg,
    imgSize: [1280, 800],
    clip: {
      mp4: poissonClipMp4,
      webm: poissonClipWebm,
      size: [1280, 800],
      seconds: 15,
      shows: {
        en: "A click drops food in the aquarium and the fish come to it. A slider changes the belly of the largest one, wireframe shows the bodies go from 6 to 72 facets, then a tab gives the formula of each part.",
        fr: "Un clic nourrit les poissons de l'aquarium. Un curseur change le ventre du plus grand, le fil de fer montre les corps passer de 6 à 72 facettes, puis un onglet donne la formule de chaque partie.",
      },
    },
    category: "academic",
    earlier: true,
    title: {
      en: "3D Fish — From OpenGL to the browser",
      fr: "Poisson 3D — D'OpenGL au navigateur",
    },
    summary: {
      en: "An animated fish computed entirely in code, without a 3D model. First a C++ lab, then ported to WebGL 2, with a test that compares the two geometries.",
      fr: "Un poisson animé, entièrement calculé dans le code, sans modèle 3D. D'abord un TP en C++, puis un portage en WebGL 2, avec un test qui compare les deux géométries.",
    },
    description: {
      en: "A 3D fish computed entirely in code: surface of revolution, ellipsoids, normals and texture coordinates. It began as a C++ lab on OpenGL's fixed-function pipeline. I then ported its geometry to TypeScript and WebGL 2, with per-pixel lighting. The page opens on an aquarium: nine fish built from the same formulas swim, avoid each other and come to eat. The facet count and body profile of the largest one are adjusted live, and a second tab shows the formulas. A test checks the port's vertices and normals against the C++ code.\n\n**Tech stack:** C++, OpenGL, GLUT (freeglut), TypeScript, WebGL 2, GitHub Actions",
      fr: "Un poisson 3D entièrement calculé dans le code : surface de révolution, ellipsoïdes, normales et coordonnées de texture. C'était d'abord un TP en C++ sur le pipeline fixe d'OpenGL. J'ai ensuite porté sa géométrie en TypeScript et WebGL 2, avec un éclairage par pixel. La page s'ouvre sur un aquarium : neuf poissons tirés des mêmes formules nagent, s'évitent et viennent manger. Les facettes et le profil du plus grand se règlent en direct, et un second onglet montre les formules. Un test compare les sommets et les normales du portage à ceux du C++.\n\n**Technologies utilisées :** C++, OpenGL, GLUT (freeglut), TypeScript, WebGL 2, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/poisson-OPENGL",
    demoLink: "https://poisson-3d.vercel.app",
    demoLinkEn: "https://poisson-3d.vercel.app/?lang=en",
  },
  {
    id: "legendes",
    category: "else",
    earlier: true,
    title: {
      en: "Légendes Amazighes — Unity narrative game prototype",
      fr: "Légendes Amazighes — Prototype de jeu narratif Unity",
    },
    summary: {
      en: "The groundwork of a narrative game about Amazigh myths, stopped in favour of Amazigh Odyssey: game states, camera, hub and data. No playable scene; the rules are tested without Unity.",
      fr: "Le socle d'un jeu narratif sur les mythes amazighes, arrêté au profit d'Amazigh Odyssey : états du jeu, caméra, Hub et données. Aucune scène jouable ; les règles sont testées sans Unity.",
    },
    description: {
      en: "Early prototype of a 3D narrative game about Amazigh myths, in Unity and C#. The project is stopped, with no playable scene: Amazigh Odyssey, playable online, takes over from it. The code covers the game states, an isometric player controller and camera, and the hub objects that each open a myth; stories, heroes and dialogues are ScriptableObjects. The game rules do not depend on Unity, so GitHub Actions tests them and compiles the scripts without the editor.\n\n**Tech stack:** Unity 6, C#, URP, ScriptableObject, NUnit, GitHub Actions",
      fr: "Premier prototype d'un jeu narratif 3D sur les mythes amazighes, avec Unity et C#. Le projet est arrêté, sans scène jouable : Amazigh Odyssey, jouable en ligne, a pris la suite. Le code couvre les états du jeu, le déplacement et la caméra isométriques, et les objets du Hub qui ouvrent chacun un mythe ; histoires, héros et dialogues sont des ScriptableObject. Les règles du jeu ne dépendent pas de Unity : GitHub Actions les teste et compile les scripts sans l'éditeur.\n\n**Technologies utilisées :** Unity 6, C#, URP, ScriptableObject, NUnit, GitHub Actions",
    },
    ghLink: "https://github.com/yanimohellebi26/Legendes_Amazighes",
  },
  /* Removed from the site (decision of 2026-12-11, the projects themselves are kept):
     Strike du Destin. date-game: empty repository. */
];
