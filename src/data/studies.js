/*
 * The longer write-up of a project, shown on its own page (/project/<id>).
 *
 * A project gets one only when there is enough to say: a question, what was built, what was
 * measured and what is still weak. Every figure comes from the project's README or report (the
 * source is named above each entry): change the text when the source changes.
 *
 *   context   one line under the title: what kind of project it is
 *   question  the problem, as a reader outside the field would ask it
 *   built     what was built, and by whom when it is a team project
 *   results   what was measured or checked (`resultsTitle` renames the section)
 *   limits    what does not hold yet; leave it out when the source states none
 *   cover     the picture under the title: the list's capture, in a larger file
 *   table     scores to compare, in percent, shown after the results: { caption, columns, groups: [{ title, rows }] }
 *   figure    one more capture or figure, shown after the results (`after: "built"` moves it)
 *
 * Paragraphs are { fr, en } pairs and may mark a passage with **bold**. A picture is
 * { src, width, height, alt, caption } with `fit: "figure"` for a chart drawn on white; its
 * caption says what it shows, and "(in French)" when the reader's language is not the picture's.
 */
import hemicycleSession from "../Assets/Projects/real/hemicycle-12.webp";
import ragEvaluation from "../Assets/Projects/real/rag-master1-evaluation.webp";
import xaiDemo from "../Assets/Projects/real/xai-graph-demo.webp";
import aisMap from "../Assets/Projects/real/ais-map.webp";
import lyonExplorer from "../Assets/Projects/real/lyonbynight-explorer.webp";
import hemicycleResults from "../Assets/Projects/real/hemicycle-results.webp";
import ragChat from "../Assets/Projects/real/rag-master1-chat.webp";
import xaiRedundancy from "../Assets/Projects/real/xai-graph-redundancy.webp";
import aisCurves from "../Assets/Projects/real/ais-training-curves.webp";
import cypherCover from "../Assets/Projects/real/verified-cypher.webp";
import lyonMap from "../Assets/Projects/real/lyonbynight-map.webp";
import aiguilleurOverview from "../Assets/Projects/real/aiguilleur-overview-wide.webp";
import aiguilleurCharge from "../Assets/Projects/real/aiguilleur-charge.webp";
import pointCloudDemo from "../Assets/Projects/real/point-cloud-3d.webp";
import pointCloudIou from "../Assets/Projects/real/point-cloud-iou.webp";

export const studies = {
  // Source: README of yanimohellebi26/hemicycle-12, "Résultats chiffrés" (recomputed on 2026-12-10).
  "hemicycle-12": {
    context: { fr: "Sujet de mon mémoire de master, en cours.", en: "The subject of my master's thesis, in progress." },
    cover: {
      src: hemicycleSession,
      width: 1440,
      height: 900,
      alt: {
        fr: "Séance enregistrée : les douze commissaires en hémicycle, colorés selon leur vote, le décompte du tour et le début d'une intervention",
        en: "A recorded session: the twelve commissioners in a half circle, coloured by vote, the count of the round and the start of a speech",
      },
      caption: {
        fr: "Une séance enregistrée sur la retraite à 60 ans : qui répond à qui, et le vote à chaque tour.",
        en: "A recorded session on retirement at 60: who answers whom, and the vote at each round (in French).",
      },
    },
    question: [
      {
        fr: "Quand on demande à des modèles de langage de jouer des élus ou des électeurs, que simulent-ils vraiment ? Je fais débattre des agents sur les projets de loi de la présidentielle, puis je compare leurs votes à ceux des Français.",
        en: "When language models are asked to play elected officials or voters, what do they really simulate? I have agents debate the bills of the French presidential race, then compare their votes with those of French people.",
      },
    ],
    built: [
      {
        fr: "Douze commissaires IA (partis, syndicats, patronat, Conseil constitutionnel, Cour des comptes) débattent en tours structurés, puis votent pour, contre ou abstention. Sept fournisseurs de LLM les servent, et chacun s'appuie par RAG sur un corpus de rapports institutionnels et économiques.",
        en: "Twelve AI commissioners (parties, unions, employers, the Constitutional Council, the Court of Audit) debate in structured rounds, then vote for, against or abstain. Seven LLM providers serve them, and each one is grounded by RAG in a corpus of institutional and economic reports.",
      },
      {
        fr: "Chaque séance est mesurée tour par tour : convergence des opinions, entropie de Shannon, polarisation et graphe d'influence (PageRank, communautés de Louvain). Un tableau de bord D3 l'affiche en direct.",
        en: "Each session is measured round by round: opinion convergence, Shannon entropy, polarisation and an influence graph (PageRank, Louvain communities). A D3 dashboard shows it live.",
      },
      {
        fr: "La même base de code fait débattre des citoyens simulés : des profils tirés du recensement de l'INSEE, avec leur foyer, leur réseau et des articles de presse.",
        en: "The same code base has simulated citizens debate: profiles drawn from the INSEE census, with their household, their network and press articles.",
      },
      {
        fr: "La démo en ligne rejoue deux séances enregistrées, sans installation : l'une avec douze modèles différents et des documents, l'autre avec un seul modèle (Qwen3-235B, hébergé par DeepInfra), sans document. Rejouée trois fois à l'identique, la commission donne 6 ou 7 « pour » avec un seul modèle, et de 3 à 6 avec douze : l'écart entre les deux scrutins publiés peut venir du hasard. Un visiteur peut aussi lancer une séance en direct sur l'un de cinq projets de loi, jouée par Gemini 3.5 Flash, sans document et dans la limite de quotas.",
        en: "The online demo replays two recorded sessions, with nothing to install: one with twelve different models and documents, one with a single model (Qwen3-235B, hosted by DeepInfra) and no documents. Replayed three times with nothing changed, the committee gives 6 or 7 votes in favour with a single model, and 3 to 6 with twelve: the gap between the two published votes may be down to chance. Visitors can also start a live session on one of five bills, played by Gemini 3.5 Flash, without documents and within quotas.",
      },
    ],
    resultsTitle: { fr: "Premiers résultats", en: "First results" },
    results: [
      {
        fr: "**Le modèle ne devine pas le vote avec le profil seul, il le déduit d'une opinion voisine.** Sur le projet de loi immigration, avec 100 citoyens joués par Llama 3.3 70B, 35 % votent pour quand le modèle ne connaît que leur profil. Ils sont 71 % quand on ajoute leur vote de 2022 et des opinions tirées des sondages de leur électorat (77 % chez les Français). Sans les deux opinions qui portent sur l'immigration, le chiffre retombe à 42 % : le gain vient d'une réponse voisine de la question.",
        en: "**The model does not guess the vote from the profile alone, it infers it from a neighbouring opinion.** On the immigration bill, with 100 citizens played by Llama 3.3 70B, 35% vote in favour when the model only knows their profile. The figure is 71% once their 2022 vote and opinions drawn from polls of their electorate are added (77% among French people). Without the two opinions that concern immigration, it falls back to 42%: the gain comes from an answer close to the question.",
      },
      {
        fr: "**Le logement fonctionne comme un stéréotype.** Avec Gemini 3.5 Flash, sur le même projet de loi, 94 % des 67 propriétaires d'une maison votent pour, contre 36 % des 11 locataires HLM : 58 points d'écart. Dans le Baromètre d'opinion de la DREES (2025, 4 002 personnes), l'écart entre ces deux groupes sur une question proche est de 5 points.",
        en: "**Housing works as a stereotype.** With Gemini 3.5 Flash, on the same bill, 94% of the 67 house owners vote in favour, against 36% of the 11 social-housing tenants: a 58-point gap. In the DREES opinion barometer (2025, 4,002 people), the gap between these two groups on a similar question is 5 points.",
      },
      {
        fr: "La première version, 12 Angry Agents, faisait débattre douze personas géopolitiques sur neuf familles de modèles. Ses débats sont trop peu nombreux pour conclure : avec un seul modèle, 2 sur 5 ont convergé. Une comparaison plus large, sur des modèles à poids ouverts, est prête à être lancée.",
        en: "The first version, 12 Angry Agents, had twelve geopolitical personas debate across nine model families. Its debates are too few to conclude: with a single model, 2 out of 5 converged. A larger comparison on open-weight models is ready to run.",
      },
    ],
    limits: [
      {
        fr: "Ce sont des résultats de pilote, à confirmer : un seul tirage par modèle, à température 0,7, et certains groupes sont petits. La question posée aux agents (un vote sur un projet de loi) et celle du baromètre (l'accord avec une opinion) diffèrent encore. Un audit, prêt mais pas encore lancé, posera aux modèles les questions exactes du baromètre.",
        en: "These are pilot results, to be confirmed: a single draw per model, at temperature 0.7, and some groups are small. The question put to the agents (a vote on a bill) and the barometer's (agreement with an opinion) still differ. An audit, ready but not run yet, will put the barometer's exact questions to the models.",
      },
    ],
    figure: {
      src: hemicycleResults,
      width: 1400,
      height: 1050,
      alt: {
        fr: "Tableau de bord des résultats : trois constats chiffrés et un tableau comparant quatre modèles",
        en: "Results dashboard: three findings with their figures and a table comparing four models",
      },
      caption: {
        fr: "Le tableau de bord du projet : résultats des pilotes citoyens de novembre 2026.",
        en: "The project dashboard: results of the citizen pilots of November 2026 (in French).",
      },
    },
  },

  // Source: README of yanimohellebi26/RAG-Master1, "Évaluation" (public benchmark of 2026-12-22), and README of
  // yanimohellebi26/RAG-M1 (routing and answers on 72 labelled requests).
  "course-assistant-m1": {
    context: {
      fr: "Assistant de révision pour les cours du master 1 Informatique de l'Université de Bourgogne, en deux versions.",
      en: "A study assistant for the Master 1 Computer Science courses of the Université de Bourgogne, in two versions.",
    },
    cover: {
      src: ragEvaluation,
      width: 1440,
      height: 900,
      alt: {
        fr: "Une question de cours, la réponse avec sa citation, et le passage source surligné à côté",
        en: "A course question, the answer with its citation, and the source passage highlighted beside it",
      },
      caption: {
        fr: "Chaque réponse renvoie au passage du cours dont elle vient.",
        en: "Each answer points to the course passage it comes from (in French).",
      },
    },
    question: [
      {
        fr: "Un assistant peut-il répondre aux questions de cours en citant ses sources, et comment savoir si ses réponses sont justes ? J'ai construit l'assistant, puis de quoi le noter.",
        en: "Can an assistant answer course questions while citing its sources, and how do you know whether its answers are right? I built the assistant, then the means to grade it.",
      },
    ],
    built: [
      {
        fr: "**Version 1, RAG évalué (RAG-Master1).** Recherche hybride BM25 et sémantique sur ChromaDB, réponses en streaming avec leurs sources, et un module d'évaluation avec son tableau de bord. Quatre connecteurs importent du contenu (YouTube, Notion, Google Drive, Gmail), et un serveur MCP expose la recherche dans les cours à d'autres assistants.",
        en: "**Version 1, evaluated RAG (RAG-Master1).** Hybrid BM25 and semantic search over ChromaDB, streamed answers with their sources, and an evaluation module with its dashboard. Four connectors import content (YouTube, Notion, Google Drive, Gmail), and an MCP server exposes the course search to other assistants.",
      },
      {
        fr: "**Version 2, multi-agents (RAG-M1).** Un orchestrateur LLM confie chaque question à l'un de six agents spécialisés : cours, fiches, exercices, quiz, Angular, recherche. Les embeddings bge-m3 sont stockés dans Qdrant, avec un re-ranking par cross-encoder.",
        en: "**Version 2, multi-agent (RAG-M1).** An LLM orchestrator hands each question to one of six specialised agents: course, notes, exercises, quizzes, Angular, research. The bge-m3 embeddings are stored in Qdrant, with cross-encoder re-ranking.",
      },
      {
        fr: "La démo en ligne ne porte pas sur les cours, qui ne peuvent pas être publiés, mais sur les 82 articles de Wikipédia du banc d'essai. Elle y cherche par le sens, dans 339 passages, puis Gemini 3.5 Flash-Lite rédige la réponse, et chaque phrase renvoie à son passage. Si le modèle est indisponible, elle affiche les passages les mieux classés.",
        en: "The online demo does not use the course files, which cannot be published, but the 82 Wikipedia articles of the benchmark. It searches their 339 passages by meaning, then Gemini 3.5 Flash-Lite writes the answer, and each sentence points to its passage. If the model is unavailable, it shows the best-ranked passages.",
      },
    ],
    results: [
      {
        fr: "Le banc d'essai public compte 80 questions sur 10 matières et 82 articles Wikipédia : 60 ont leur réponse dans le corpus, 20 non. Quatre variantes y sont comparées avec Gemini 3.5 Flash, et notées par Gemini 3.8 Flash.",
        en: "The public benchmark has 80 questions over 10 subjects and 82 Wikipedia articles: 60 are answered in the corpus, 20 are not. Four set-ups are compared on it with Gemini 3.5 Flash and graded by Gemini 3.8 Flash.",
      },
      {
        fr: "Chercher dans le corpus avant de répondre fait passer la complétude de 88,7 % à **100 %** avec la recherche hybride (écart de 11,3 points, intervalle à 95 % de 5,2 à 18,3), pour une fidélité au contexte de 98,8 %.",
        en: "Searching the corpus before answering raises completeness from 88.7% to **100%** with hybrid search (an 11.3-point gap, 95% interval 5.2 to 18.3), with 98.8% faithfulness to the context.",
      },
      {
        fr: "La recherche hybride n'apporte pourtant rien de plus que la recherche par le sens. Son rappel à 10 passages égale celui de la recherche sémantique seule (98,3 %), mais elle classe moins bien le bon passage (MRR de 0,792 contre 0,906). BM25 seul reste derrière (85,0 % et 0,596).",
        en: "Hybrid search still adds nothing to semantic search. Its recall at 10 passages equals that of semantic search alone (98.3%), but it ranks the right passage lower (MRR 0.792 against 0.906). BM25 alone is behind (85.0% and 0.596).",
      },
      {
        fr: "**Le routage de la version 2.** Sur 72 demandes étiquetées, l'orchestrateur choisit le bon agent 72 fois, contre 40 pour une règle par mots-clés. Ces demandes ont été rédigées par un LLM : elles sont plus nettes que de vraies questions.",
        en: "**Routing in version 2.** On 72 labelled requests, the orchestrator picks the right agent 72 times, against 40 for a keyword rule. These requests were written by an LLM: they are clearer than real questions.",
      },
      {
        fr: "**Six agents contre un seul prompt.** Sur ces 72 demandes, un juge LLM à l'aveugle préfère le multi-agents 29 fois, le prompt unique 31 fois, avec 12 égalités. Le multi-agents l'emporte sur les fiches et la recherche documentaire, perd sur les questions de cours, et fait 3,7 fois plus d'appels.",
        en: "**Six agents against a single prompt.** On these 72 requests, a blind LLM judge prefers the multi-agent system 29 times and the single prompt 31 times, with 12 ties. The agents win on revision notes and literature search, lose on course questions, and make 3.7 times as many calls.",
      },
    ],
    limits: [
      {
        fr: "Le juge est de la même famille que le générateur (Gemini), et aucune note n'a été vérifiée systématiquement par un humain. Noter cinq fois les mêmes réponses change la complétude de 1 réponse sur 40 et la fidélité de 2 sur 20.",
        en: "The judge belongs to the same family as the generator (Gemini), and no human has systematically checked the grades. Grading the same answers five times changes completeness for 1 answer in 40 and faithfulness for 2 in 20.",
      },
      {
        fr: "Un défaut pénalise la version 2 : son routeur limite souvent la recherche à un type de document (27 demandes sur 72), ce qui cache la plupart des articles du corpus. Il est décrit dans le dépôt, mais pas encore corrigé.",
        en: "A flaw holds version 2 back: its router often restricts the search to one document type (27 requests out of 72), which hides most of the articles in the corpus. The repository describes it; it is not fixed yet.",
      },
      {
        fr: "Les questions ont été écrites par un agent IA et contrôlées par script, pas par un enseignant. Les notes sont proches du maximum : la complétude ne départage pas les recherches entre elles.",
        en: "The questions were written by an AI agent and checked by script, not by a teacher. Grades are close to the maximum: completeness does not separate the retrieval methods.",
      },
      {
        fr: "Quand le corpus ne contient pas la réponse, l'assistant ne le signale que dans 80 à 85 % des cas selon la variante, mesuré sur 20 questions seulement.",
        en: "When the corpus does not hold the answer, the assistant says so in only 80 to 85% of cases depending on the set-up, measured on just 20 questions.",
      },
    ],
    figure: {
      src: ragChat,
      width: 1400,
      height: 875,
      alt: {
        fr: "Interface de chat de l'assistant, avec le filtre par matière et les options du pipeline RAG",
        en: "The assistant's chat interface, with the subject filter and the RAG pipeline options",
      },
      caption: {
        fr: "L'interface de chat : filtre par matière, nombre de sources et options du pipeline.",
        en: "The chat interface: subject filter, number of sources and pipeline options (in French).",
      },
    },
  },

  /* Source: README, pilot/FINDINGS.md, FINDINGS_V.md and FINDINGS_V3.md of verified-cypher-rewriting. */
  "verified-cypher": {
    context: {
      fr: "Projet personnel de recherche sur les requêtes de graphes : un outil en ligne de commande, trois pilotes et une démo.",
      en: "Personal research project on graph queries: a command-line tool, three pilots and a demo.",
    },
    cover: {
      src: cypherCover,
      width: 1440,
      height: 900,
      alt: {
        fr: "Démo de CypherTune : une requête Cypher avec la ligne que la réécriture a changée, le graphe de 5 nœuds qui donne 1 d'un côté et 2 de l'autre, et les contrôles qui l'ont vu",
        en: "CypherTune demo: a Cypher query with the line the rewrite changed, the graph of 5 nodes that gives 1 on one side and 2 on the other, and the checks that noticed",
      },
      caption: {
        fr: "Une des 24 paires de la démo : la ligne changée par la réécriture, et le graphe qui sépare les deux requêtes (interface en anglais).",
        en: "One of the 24 pairs in the demo: the line the rewrite changed, and the graph that separates the two queries.",
      },
    },
    question: [
      {
        fr: "Un modèle de langage sait réécrire une requête de base de données lente en une version bien plus rapide. Comment savoir que la nouvelle requête rend toujours le même résultat, y compris sur des données que la base ne contient pas encore ?",
        en: "A language model can rewrite a slow database query into a much faster one. How do you know that the new query always returns the same result, including on data the database does not hold yet?",
      },
    ],
    built: [
      {
        fr: "**Une boucle de réécriture.** CypherTune prend une requête Cypher en lecture seule, demande des formulations plus rapides à un modèle, puis ne garde une réécriture que si elle rend les mêmes lignes sur la base cible, résiste à la recherche de contre-exemples et se mesure plus rapide. Il s'utilise en ligne de commande ou comme serveur MCP.",
        en: "**A rewriting loop.** CypherTune takes a read-only Cypher query, asks a model for faster formulations, then keeps a rewrite only if it returns the same rows on the target database, resists the search for counterexamples and is measurably faster. It runs from the command line or as an MCP server.",
      },
      {
        fr: "**Trois recherches de contre-exemples.** De petits graphes conformes au schéma sont tirés au hasard, construits à partir des motifs des deux requêtes, ou proposés par un modèle de langage. Un graphe proposé ne compte que si Neo4j, en exécutant les deux requêtes dessus, rend des lignes différentes.",
        en: "**Three searches for counterexamples.** Small graphs that follow the schema are drawn at random, built from the patterns of both queries, or proposed by a language model. A proposed graph counts only if Neo4j, running both queries on it, returns different rows.",
      },
      {
        fr: "**Des critères écrits avant les résultats.** Les cas du troisième pilote ont été figés avant que les détecteurs n'existent, et leur empreinte est dans le dépôt. L'intégration continue rejoue les 24 cas de la démo dans Neo4j.",
        en: "**Criteria written before the results.** The cases of the third pilot were frozen before the detectors existed, and their hash is in the repository. Continuous integration replays the 24 cases of the demo in Neo4j.",
      },
    ],
    results: [
      {
        fr: "**Le gain de vitesse.** Sur le banc d'essai LDBC SNB BI, 4 des 5 requêtes correctes mais lentes ont reçu une réécriture au moins 2 fois plus rapide, à résultats égaux.",
        en: "**The speed-up.** On the LDBC SNB BI benchmark, 4 of the 5 correct but slow queries received a rewrite at least 2 times faster, with equal results.",
      },
      {
        fr: "Comparer les lignes sur la base entière ne suffit pas : ce contrôle laissait passer 55 % des réécritures fausses dans le deuxième pilote, et 44 % dans le troisième. L'une d'elles venait du premier pilote, où elle avait été acceptée : elle se trompe dès qu'une personne a deux villes.",
        en: "Comparing the rows on the full database is not enough: that check let through 55% of the wrong rewrites in the second pilot, and 44% in the third. One of them came from the first pilot, where it had been accepted: it goes wrong as soon as a person has two cities.",
      },
      {
        fr: "**La recherche de contre-exemples.** Sur les 18 réécritures fausses du troisième pilote, les graphes au hasard en repèrent 56 %, et 72 % avec les graphes construits à partir des requêtes. Les graphes proposés par Gemini 3.8 Flash les repèrent toutes, ceux de gpt-oss-120b aussi, sans fausse alerte sur les 6 réécritures correctes.",
        en: "**The search for counterexamples.** Of the 18 wrong rewrites of the third pilot, random graphs catch 56%, and 72% together with the graphs built from the queries. The graphs proposed by Gemini 3.8 Flash catch them all, and so do those of gpt-oss-120b, with no false alarm on the 6 correct rewrites.",
      },
    ],
    limits: [
      {
        fr: "Trois critères fixés à l'avance n'ont pas été atteints : la part de requêtes trop lentes parmi celles qu'écrit un modèle (17 à 22 %, au lieu de 25 %) et deux recherches de contre-exemples sans modèle. Les réécritures du premier pilote viennent d'un assistant non versionné, l'une des quatre n'a pas été faite à l'aveugle, et la cinquième requête n'a pas été essayée.",
        en: "Three criteria set in advance were not met: the share of overly slow queries among those a model writes (17 to 22%, instead of 25%) and two searches for counterexamples without a model. The rewrites of the first pilot come from an unversioned assistant, one of the four was not made blind, and the fifth query was not attempted.",
      },
      {
        fr: "Ne pas trouver de contre-exemple n'est pas une preuve d'équivalence. L'outil parle de requête « testée », jamais de requête prouvée.",
        en: "Finding no counterexample is not a proof of equivalence. The tool says a query was \"tested\", never that it was proved.",
      },
      {
        fr: "L'échantillon est petit, et chaque réécriture fausse est une retouche légère de l'original, ce qui aide le modèle à voir où chercher. Un essai plus large, sur des réécritures produites par des modèles, est en cours ; ses résultats ne sont pas encore publiés.",
        en: "The sample is small, and each wrong rewrite is a slight edit of the original, which helps the model see where to look. A larger test, on rewrites produced by models, is running; its results are not published yet.",
      },
    ],
  },
  // Source: README of yanimohellebi26/xai-graph-neo4j, "Principaux résultats"; the report has 52 pages.
  "xai-graph": {
    context: { fr: "Projet de recherche, Université Paris Dauphine-PSL.", en: "A research project at Université Paris Dauphine-PSL." },
    cover: {
      src: xaiDemo,
      width: 1440,
      height: 900,
      alt: {
        fr: "Explorateur de la démo : les chemins qui relient une personne au film American Beauty ; trois faisceaux en rose, gardés seuls, laissent le film à la 7e place",
        en: "The demo's explorer: the paths that link a person to the film American Beauty; three bundles in pink, kept alone, leave the film in 7th place",
      },
      caption: {
        fr: "Une vraie recommandation et ses 1 122 chemins : trois faisceaux gardés seuls suffisent à laisser le film dans le top 10.",
        en: "A real recommendation and its 1,122 paths: three bundles kept alone are enough to leave the film in the top 10 (in French).",
      },
    },
    question: [
      {
        fr: "Un modèle prédit qu'un utilisateur aimera un film. Peut-on l'expliquer à partir du graphe lui-même, et comment vérifier que l'explication est fidèle au modèle ?",
        en: "A model predicts that a user will like a film. Can that be explained from the graph itself, and how do you check that the explanation is faithful to the model?",
      },
    ],
    built: [
      {
        fr: "Un Property Graph Neo4j : MovieLens enrichi des métadonnées de TMDB. Deux prédicteurs y travaillent : un modèle transparent, qui note les chemins entre l'utilisateur et le film (en Cypher et en Python), et une boîte noire (embeddings FastRP, puis régression logistique).",
        en: "A Neo4j property graph: MovieLens enriched with TMDB metadata. Two predictors work on it: a transparent model that scores the paths between the user and the film (in Cypher and in Python), and a black box (FastRP embeddings, then logistic regression).",
      },
      {
        fr: "Sept stratégies d'explication, dont les voisins, les chemins, les faisceaux de chemins, les méta-chemins, l'occlusion et le contrefactuel, sont notées sur leur nécessité, leur suffisance, leur stabilité, leur taille et leur coût. Les mesures portent sur MovieLens et sur des graphes synthétiques de structure contrôlée.",
        en: "Seven explanation strategies, among them neighbours, paths, path bundles, meta-paths, occlusion and counterfactual, are scored on necessity, sufficiency, stability, size and cost. The measurements cover MovieLens and synthetic graphs of controlled structure.",
      },
      {
        fr: "Tous les nombres du rapport sortent d'un même fichier de résultats, et un script signale les affirmations du texte que de nouveaux résultats contrediraient.",
        en: "Every number in the report comes from one results file, and a script flags any statement in the text that new results would contradict.",
      },
    ],
    results: [
      {
        fr: "**La qualité d'une explication dépend d'abord de la redondance**, c'est-à-dire du nombre effectif de chemins entre l'utilisateur et le film. Pour le modèle transparent, trois chemins expliquent presque tout en dessous de 30 chemins effectifs, et presque rien au-delà.",
        en: "**Explanation quality depends first on redundancy**, the effective number of paths between the user and the film. For the transparent model, three paths explain almost everything below 30 effective paths, and almost nothing above.",
      },
      {
        fr: "Pour la boîte noire, classer les chemins avec un poids qui pénalise les hubs ne fait pas mieux qu'un tirage au hasard : l'heuristique structurelle n'est fidèle qu'au modèle qui calcule comme elle.",
        en: "For the black box, ranking paths with a weight that penalises hubs does no better than a random draw: the structural heuristic is only faithful to the model that computes the way it does.",
      },
      {
        fr: "**Les faisceaux de chemins valent par ce qu'ils suffisent à maintenir.** Gardés seuls, trois faisceaux maintiennent la recommandation dans 89 % des cas pour le modèle transparent et 70 % pour la boîte noire, contre 12 % et 15 % pour des chemins tirés au hasard comptant autant d'arêtes. Mais les retirer ne fait guère mieux que le hasard : le film sort du top 10 dans 99 % et 97 % des cas, contre 91 % et 88 %. Leur nécessité tient surtout à leur taille.",
        en: "**Path bundles are valuable for what they are enough to keep.** Kept alone, three bundles keep the recommendation in 89% of cases for the transparent model and 70% for the black box, against 12% and 15% for randomly drawn paths with the same number of edges. Removing them, though, does little better than chance: the film leaves the top 10 in 99% and 97% of cases, against 91% and 88%. Their necessity comes mostly from their size.",
      },
      {
        fr: "Une règle hybride, où la structure choisit le niveau de détail et le modèle vérifie, montre 364 et 240 arêtes en moyenne (transparent, boîte noire), contre 1 613 et 1 014 pour un méta-chemin fixe. Elle demande 5 à 6 appels au modèle, contre 13 à 16 pour la règle entièrement guidée par le modèle. Elle réussit pour toutes les prédictions de test de MovieLens, ce qui est attendu : elle s'arrête sur le critère qui sert à la noter. L'oracle est à 100 %, un méta-chemin fixe à 98,2 % et 100 %. Ces constats se retrouvent quand on réapprend les prédicteurs avec cinq graines différentes.",
        en: "A hybrid rule, in which the structure picks the level of detail and the model checks it, shows 364 and 240 edges on average (transparent, black box), against 1,613 and 1,014 for one fixed meta-path. It needs 5 to 6 model calls, against 13 to 16 for the rule guided by the model alone. It succeeds on every MovieLens test prediction, which is expected: it stops on the very criterion used to grade it. The oracle is at 100%, a fixed meta-path at 98.2% and 100%. These findings hold when the predictors are retrained with five different seeds.",
      },
    ],
    limits: [
      {
        fr: "La suffisance mesurée de façon classique est en partie un artefact, dû à un décalage de distribution. Des relations aléatoires ajoutées au graphe se glissent aussi dans les explications sans que les mesures de fidélité le signalent.",
        en: "Sufficiency as it is usually measured is partly an artefact of distribution shift. Random relations added to the graph also slip into the explanations without the faithfulness measures flagging them.",
      },
      {
        fr: "Les 399 prédictions expliquées par modèle ne portent que sur 88 films (transparent) et 52 (boîte noire). En tête de classement, l'avance du modèle transparent sur la simple popularité n'est pas établie. Les mesures sont faites en mémoire sur l'export du graphe ; la règle a été rejouée dans Neo4j sur 20 prédictions du modèle transparent, avec 20 choix identiques, jamais pour la boîte noire.",
        en: "The 399 explained predictions per model cover only 88 films (transparent) and 52 (black box). At the top of the ranking, the transparent model's lead over plain popularity is not established. Measurements are made in memory on the graph export; the rule was replayed in Neo4j on 20 predictions of the transparent model, with 20 identical choices, never for the black box.",
      },
    ],
    figure: {
      src: xaiRedundancy,
      width: 1400,
      height: 742,
      fit: "figure",
      alt: {
        fr: "Courbes de nécessité et de suffisance des explications selon la redondance, pour les trois prédicteurs",
        en: "Curves of the necessity and sufficiency of the explanations by redundancy, for the three predictors",
      },
      caption: {
        fr: "Nécessité (en haut) et suffisance (en bas) des explications sur les utilisateurs de test de MovieLens, selon le nombre effectif de chemins entre l'utilisateur et le film.",
        en: "Necessity (top) and sufficiency (bottom) of the explanations for the MovieLens test users, by the effective number of paths between the user and the film (in French).",
      },
    },
  },

  // Source: README of yanimohellebi26/ais, "Modèle de prédiction de trajectoire" and "Équipe et contribution personnelle".
  ais: {
    context: {
      fr: "Projet d'équipe de master, neuf contributeurs, de septembre 2025 à avril 2026.",
      en: "A master's team project, nine contributors, September 2025 to April 2026.",
    },
    cover: {
      src: aisMap,
      width: 1200,
      height: 750,
      alt: {
        fr: "Carte marine de l'entrée d'un port : la route estimée d'un cargo en pointillés, sa route réelle en trait plein, et l'erreur à 10, 20 et 30 minutes",
        en: "Nautical chart of a port entrance: a cargo ship's estimated route as a dashed line, its actual route as a solid line, and the error after 10, 20 and 30 minutes",
      },
      caption: {
        fr: "La route d'un cargo dans la démo, à côté d'une estimation à vitesse et cap constants (interface en anglais). Pour 50 autres navires, la démo y ajoute la route prédite par le modèle.",
        en: "A cargo ship's route in the demo, beside an estimate at constant speed and course. For 50 other ships, the demo adds the route predicted by the model.",
      },
    },
    questionTitle: { fr: "Le problème", en: "The problem" },
    question: [
      {
        fr: "Chaque navire équipé d'un transpondeur AIS diffuse sa position, sa vitesse et son cap toutes les quelques secondes. La NOAA publie ces messages en fichiers quotidiens de plusieurs millions de lignes. Comment les rendre lisibles, et prédire où un navire sera dans dix minutes ?",
        en: "Every ship fitted with an AIS transponder broadcasts its position, speed and heading every few seconds. NOAA publishes these messages as daily files of several million lines. How can they be made readable, and where will a ship be in ten minutes?",
      },
    ],
    builtTitle: { fr: "La plateforme et ma part", en: "The platform and my part" },
    built: [
      {
        fr: "**La plateforme.** Un ETL Python (FastAPI, Celery) charge les données dans PostgreSQL et PostGIS. Une API Spring Boot 3 les sert à un frontend React 19 et MapLibre : carte du trafic, tableaux de bord, console de pilotage de l'ETL. Le pipeline ETL, la carte et les modules d'analyse sont pour l'essentiel le travail des autres membres de l'équipe.",
        en: "**The platform.** A Python ETL (FastAPI, Celery) loads the data into PostgreSQL and PostGIS. A Spring Boot 3 API serves it to a React 19 and MapLibre front end: traffic map, dashboards, a console to drive the ETL. The ETL pipeline, the map and the analysis modules are mostly the work of the other team members.",
      },
      {
        fr: "**Ma part.** L'initialisation du frontend et les premières versions de Docker, la création de compte et les pages par rôle, le téléversement de fichiers côté backend, la gestion des demandes de propriété d'un navire, et le volet IA.",
        en: "**My part.** Setting up the front end and the first Docker files, account creation and the role pages, file upload on the back end, the handling of ship-ownership requests, and the AI part.",
      },
      {
        fr: "**Le modèle.** À partir des 20 dernières minutes d'une trajectoire, la première version prédit les 10 suivantes, avec un LSTM bidirectionnel suivi d'un encodeur Transformer. La seconde prédit les 60 suivantes, avec un encodeur Transformer seul. Les données viennent de six jours de fichiers de la NOAA : 22,25 millions de positions et 21 014 navires chargés, la première version en gardait 13,15 millions après filtrage.",
        en: "**The model.** From the last 20 minutes of a track, the first version predicts the next 10, with a bidirectional LSTM followed by a Transformer encoder. The second predicts the next 60, with a Transformer encoder alone. The data comes from six days of NOAA files: 22.25 million positions from 21,014 ships loaded, the first version kept 13.15 million of them after filtering.",
      },
    ],
    results: [
      {
        fr: "**La première version a échoué.** Son erreur moyenne est de 4,4 km sur dix minutes, contre 1,2 km pour un navire supposé immobile et 0,4 km à vitesse constante.",
        en: "**The first version failed.** Its mean error is 4.4 km over ten minutes, against 1.2 km for a ship assumed not to move and 0.4 km at constant speed.",
      },
      {
        fr: "**La seconde bat les références simples, de peu.** Sur 37 084 fenêtres de 626 navires absents de l'entraînement, elle finit à 359 m après 10 minutes, 1 734 m après 30 et 4 245 m après 60. En gardant la dernière vitesse et le dernier cap reçus, on finit à 407, 2 042 et 5 258 m.",
        en: "**The second beats the simple baselines, by a little.** On 37,084 windows from 626 ships absent from training, it ends 359 m off after 10 minutes, 1,734 m after 30 and 4,245 m after 60. Keeping the last speed and course received ends 407, 2,042 and 5,258 m off.",
      },
      {
        fr: "Ce qui a changé : des positions relatives au dernier point reçu, des distances calculées localement, l'écart à la vitesse constante comme cible, et un découpage par navire. Le modèle est passé de 15,9 à 3,3 millions de paramètres.",
        en: "What changed: positions relative to the last point received, distances computed locally, the gap to constant speed as the target, and a split by ship. The model went from 15.9 to 3.3 million parameters.",
      },
    ],
    limits: [
      {
        fr: "Une seule graine, un seul jour de test (6 janvier 2024) et six jours de janvier dans les eaux américaines : rien ne dit que l'écart tient en été ou ailleurs.",
        en: "One seed, one test day (January 6, 2024) and six January days in US waters: nothing says the gap holds in summer or elsewhere.",
      },
      {
        fr: "Le gain vient surtout des navires à passagers (7,8 km après une heure contre 11,9). Pour un cargo, il est faible : 4,2 km contre 4,6.",
        en: "Most of the gain comes from passenger ships (7.8 km after an hour against 11.9). For a cargo ship it is small: 4.2 km against 4.6.",
      },
      {
        fr: "La première version avait des défauts que la seconde corrige : distances calculées dans une projection faite pour l'Europe de l'Ouest, mêmes navires possibles dans l'entraînement et dans le test, et point de contrôle choisi sur une perte qui ne suivait pas l'erreur en mètres.",
        en: "The first version had flaws that the second fixes: distances computed in a projection made for Western Europe, the same ships possibly in both training and test, and a checkpoint chosen on a loss that did not follow the error in metres.",
      },
    ],
    figure: {
      src: aisCurves,
      width: 1400,
      height: 532,
      fit: "figure",
      alt: {
        fr: "Courbes du premier entraînement par époque : perte d'entraînement et de validation, puis erreur de déplacement en validation",
        en: "Curves of the first training run by epoch: training and validation loss, then displacement error on validation",
      },
      caption: {
        fr: "Premier entraînement : la perte à gauche, l'erreur de déplacement en validation à droite.",
        en: "First training run: the loss on the left, the displacement error on validation on the right (in French).",
      },
    },
  },

  // Source: README of yanimohellebi26/LyonByNight, "Fonctionnalités", "Tests" and "Pipeline données".
  lyon: {
    context: { fr: "Application web bilingue, en ligne.", en: "A bilingual web application, online." },
    cover: {
      src: lyonMap,
      width: 1440,
      height: 900,
      alt: { fr: "Plan des rues de Lyon avec les lignes de métro, le nombre d'adresses par quartier et la liste des lieux", en: "Street map of Lyon with the metro lines, the number of places in each area and the list of places" },
      caption: { fr: "Le plan des rues, avec le nombre d'adresses par quartier.", en: "The street map, with the number of places in each area (in French)." },
    },
    questionTitle: { fr: "L'idée", en: "The idea" },
    question: [
      {
        fr: "Que faire à Lyon ce soir, ou samedi avec des amis ? Le guide répond avec une carte, des filtres, un agenda, et un assistant qui ne cite que les lieux de ses propres données.",
        en: "What is there to do in Lyon tonight, or on Saturday with friends? The guide answers with a map, filters, a calendar, and an assistant that only names places from its own data.",
      },
    ],
    built: [
      {
        fr: "**Les adresses.** Environ 3 200 lieux, de jour comme de nuit, réunis à partir d'OpenStreetMap, des données ouvertes de l'office de tourisme et de la base SIRENE. Un même lieu décrit par deux sources ne donne qu'une fiche, qui garde ses sources et leur date. Quand deux prix se contredisent sans source datée, le chiffre est retiré.",
        en: "**The places.** About 3,200 places for day and night, built from OpenStreetMap, the tourist office's open data and the SIRENE register. A place described by two sources gives one record, which keeps its sources and their date. When two prices disagree and no dated source settles it, the figure is removed.",
      },
      {
        fr: "**L'assistant.** Il lit les critères dans toute la conversation (type de lieu, cuisine, quartier, thème) et s'en sert pour filtrer le guide, puis Gemini 3.5 Flash rédige en streaming une réponse limitée aux lieux trouvés, avec GPT-4o-mini en repli.",
        en: "**The assistant.** It reads the criteria in the whole conversation (type of place, cuisine, area, theme) and uses them to filter the guide, then Gemini 3.5 Flash streams an answer limited to the places found, with GPT-4o-mini as a fallback.",
      },
      {
        fr: "**Les sorties entre amis.** Un lien suffit, sans compte : les invités votent pour une date, disent qui apporte quoi et discutent. La photo du ticket de caisse est lue pour partager l'addition. Tout s'efface 30 jours après la date.",
        en: "**Outings with friends.** One link is enough, without an account: guests vote for a date, say who brings what and talk it over. A photo of the receipt is read to split the bill. Everything is erased 30 days after the date.",
      },
    ],
    resultsTitle: { fr: "Comment c'est testé", en: "How it is tested" },
    results: [
      {
        fr: "La recherche de l'assistant est mesurée sur 65 questions annotées : 34 ont servi à la mise au point, 31 ont été gardées pour un passage final unique. Sur ces 31, 92 % des lieux renvoyés respectent tous les critères, contre 17 % pour le champ de recherche du site. Les questions ont été écrites par l'auteur de la recherche, pas par de vrais utilisateurs ; la mesure porte sur la recherche, pas sur le texte rédigé par le modèle.",
        en: "The assistant's search is measured on 65 annotated questions: 34 were used during development, 31 were kept for a single final run. On those 31, 92% of the places returned meet every criterion, against 17% for the site's search field. The questions were written by the author of the search, not by real users; the measurement covers the search, not the text written by the model.",
      },
      {
        fr: "Les adresses aussi ont été contrôlées. Sur 150 lieux tirés au sort le 25 décembre 2026, environ 11 % envoyaient le visiteur au mauvais endroit ou au mauvais moment. Les erreurs trouvées ont été corrigées ; le reste du guide en contient sans doute encore.",
        en: "The places were checked too. Of 150 drawn at random on 25 December 2026, about 11% sent the visitor to the wrong place or at the wrong time. The errors found were corrected; the rest of the guide probably still holds some.",
      },
      {
        fr: "1 024 tests unitaires avec Vitest, et des tests de bout en bout avec Playwright sur le build de production.",
        en: "1,024 unit tests with Vitest, and end-to-end tests with Playwright on the production build.",
      },
    ],
    figure: {
      after: "built",
      src: lyonExplorer,
      width: 1440,
      height: 900,
      alt: {
        fr: "Page Explorer : neuf rubriques, des filtres, les fiches des lieux et le plan des arrondissements",
        en: "The Explore page: nine sections, filters, the place cards and the map of the districts",
      },
      caption: { fr: "La page Explorer et ses filtres.", en: "The Explore page and its filters (in French)." },
    },
  },

  // Source: README, docs/partie2.md and resultats/charge_resume.md of yanimohellebi26/aiguilleur (2026-12-13).
  aiguilleur: {
    context: {
      fr: "Projet de bases de données NoSQL (Master 2 IASD, Université Paris Dauphine-PSL), étendu en passerelle HTTP avec traces d'agents.",
      en: "Master 2 IASD NoSQL database project (Université Paris Dauphine-PSL), extended into an HTTP gateway with agent traces.",
    },
    cover: {
      src: aiguilleurOverview,
      width: 1440,
      height: 900,
      alt: {
        fr: "Un appel rejoué dans Aiguilleur : ses étapes dans Redis et Cassandra, la panne d'Anthropic, le relais d'OpenAI et la réponse reçue",
        en: "A call replayed in Aiguilleur: its steps in Redis and Cassandra, the Anthropic failure, OpenAI taking over and the answer received",
      },
      caption: {
        fr: "Un appel enregistré, étape par étape : Anthropic ne répond pas, OpenAI prend le relais.",
        en: "A recorded call, step by step: Anthropic does not answer, OpenAI takes over (in French).",
      },
    },
    question: [
      {
        fr: "Quand plusieurs applications et agents d'une entreprise partagent des clés d'API, des quotas, des budgets et des fournisseurs de LLM, comment router, mettre en cache et journaliser chaque appel sans alourdir le chemin critique ?",
        en: "When several applications and agents in a company share API keys, quotas, budgets and LLM providers, how do you route, cache and log every call without slowing down the hot path?",
      },
    ],
    built: [
      {
        fr: "**Séparation des rôles entre Redis et Cassandra.** Redis porte tout ce qui est consulté à chaque appel : profils de clés, quotas, budgets en cours, index multicritères du catalogue de modèles, cache de réponses, sessions, classements et spans d'agents ouverts. Cassandra garde les tables de référence et les journaux en écriture seule (appels par application, par modèle, par session, par équipe et par mois, spans d'agents terminés).",
        en: "**Split roles between Redis and Cassandra.** Redis serves every per-call lookup: API key profiles, rate limits, running budgets, multi-criteria model catalogue indexes, response cache, sessions, leaderboards and open agent spans. Cassandra holds the reference tables and append-only logs (calls by application, by model, by session, by team and month, and closed agent spans).",
      },
      {
        fr: "**API compatible OpenAI et traces d'agents.** Une API HTTP expose `/v1/chat/completions`, `/v1/models`, les sessions et les traces d'agents (arbre d'étapes, appels de modèle et appels d'outils, vue Gantt). La passerelle choisit le modèle le moins cher autorisé pour la tâche avec repli automatique en cas de panne ; des connecteurs gèrent les protocoles OpenAI et Anthropic Messages, avec des fournisseurs simulés par défaut pour éviter tout appel payant involontaire.",
        en: "**OpenAI-compatible API and agent traces.** An HTTP API exposes `/v1/chat/completions`, `/v1/models`, sessions and agent traces (tree of steps, model calls and tool calls, Gantt view). The gateway picks the cheapest allowed model for the task with automatic failover on provider errors; connectors handle OpenAI and Anthropic Messages protocols, with simulated providers by default so no paid call can happen by accident.",
      },
      {
        fr: "**Vérification et vitrine.** Le dépôt rassemble 11 scénarios d'intégration (S1 à S11), 6 expériences (E1 à E6), 5 études d'architecture distribuée (D1 à D5), 117 tests pytest, une interface Streamlit et un site statique sur Vercel qui rejoue une exécution locale enregistrée sans serveur ni clé.",
        en: "**Verification and showcase.** The repository includes 11 integration scenarios (S1 to S11), 6 experiments (E1 to E6), 5 distributed architecture studies (D1 to D5), 117 pytest tests, a Streamlit interface and a static Vercel site that replays a recorded local run with no server and no key.",
      },
    ],
    results: [
      {
        fr: "Les essais de charge de l'API (36 configurations, 193 762 requêtes envoyées, 0 refus et 0 erreur, fournisseurs simulés sans attente) mesurent le coût propre de la passerelle et des deux bases.",
        en: "The API load benchmarks (36 configurations, 193,762 requests sent, 0 refusals and 0 errors, zero-wait simulated providers) measure the overhead of the gateway and both databases alone.",
      },
      {
        fr: "**Débit et latence.** La passerelle atteint **2 037 appels/s** en trafic tout en cache (4 processus uvicorn, 32 clients) et 1 102 appels/s sans réutilisation (4 processus, 8 clients). Avec 1 client sans cache, le temps passé dans la passerelle est de **6,91 ms** (p50), 9,25 ms (p95) et 10,55 ms (p99), contre 4,18 ms en p50 sur un succès de cache (aller-retour HTTP complet à 10,38 ms en p95).",
        en: "**Throughput and latency.** The gateway reaches **2,037 req/s** on fully cached traffic (4 uvicorn processes, 32 clients) and 1,102 req/s with no cache reuse (4 processes, 8 clients). With 1 client and no cache, time spent inside the gateway is **6.91 ms** (p50), 9.25 ms (p95) and 10.55 ms (p99), versus 4.18 ms at p50 on cache hits (full HTTP round-trip at 10.38 ms p95).",
      },
      {
        fr: "**Cache sur trafic mixte.** Sur 500 questions tirées selon une loi de Zipf avec 70 % de requêtes à température 0, le cache sert 54,3 % des appels avec 1 client et jusqu'à 68,7 % avec 32 clients.",
        en: "**Cache on mixed traffic.** Over 500 Zipf-distributed questions with 70% of calls at temperature 0, the cache serves 54.3% of requests with 1 client and up to 68.7% with 32 clients.",
      },
    ],
    limits: [
      {
        fr: "Les mesures tournent sur un seul portable (16 cœurs logiques) qui héberge à la fois les clients, le serveur API, un nœud Cassandra et un nœud Redis, avec des fournisseurs instantanés. Au-delà de 16 clients, tous se disputent les mêmes cœurs : le débit mesuré est une borne basse.",
        en: "Benchmarks run on a single laptop (16 logical cores) hosting the clients, API server, a single Cassandra node and a single Redis node, with zero-latency providers. Above 16 clients they compete for cores, so measured throughput is a lower bound.",
      },
      {
        fr: "L'API compatible OpenAI ne prend pas encore en charge les appels d'outils (`tools`) ni `n` supérieur à 1, et le flux SSE envoie la réponse en un seul morceau. Le site en ligne rejoue une exécution enregistrée plutôt que de s'appuyer sur des bases hébergées.",
        en: "The OpenAI-compatible API does not yet support tool calling (`tools`) or `n` greater than 1, and SSE streaming sends the reply in a single chunk. The online site replays a recorded run rather than querying hosted databases.",
      },
    ],
    figure: {
      src: aiguilleurCharge,
      width: 1400,
      height: 700,
      fit: "figure",
      alt: {
        fr: "Courbes de débit de l'API Aiguilleur en appels par seconde selon le nombre de clients simultanés, avec 1 et 4 processus, avec et sans cache",
        en: "Throughput curves of the Aiguilleur API in requests per second by concurrent clients, with 1 and 4 processes, cached and uncached",
      },
      caption: {
        fr: "Débit mesuré selon le nombre de clients simultanés, à 1 et 4 processus uvicorn, avec et sans cache.",
        en: "Measured throughput by concurrent clients, with 1 and 4 uvicorn processes, cached and uncached (in French).",
      },
    },
  },

  // Source: README of yanimohellebi26/segmentation-semantique, "Résultats" and "Lecture honnête"; figures read
  // in its reports/2026/*.json. The clouds may not be redistributed (CC BY-NC-ND): rendered views only.
  "point-cloud-3d": {
    context: {
      fr: "Commencé pendant mon stage de recherche au LE2I (Université de Bourgogne), repris en décembre 2026.",
      en: "Started during my research internship at LE2I (Université de Bourgogne), taken up again in December 2026.",
    },
    cover: {
      src: pointCloudDemo,
      width: 1440,
      height: 900,
      alt: {
        fr: "Une zone de Lille en nuage de points, coupée par une ligne : à gauche, l'annotation colorée par classe ; à droite, les points justes en gris et les rares erreurs de Point Transformer V3 en rouge",
        en: "A zone of Lille as a point cloud, cut by a line: on the left, the annotation coloured by class; on the right, correct points in grey and the few errors of Point Transformer V3 in red",
      },
      caption: {
        fr: "Une zone de la rue de test de Lille dans la démo : l'annotation à gauche, les erreurs du modèle en rouge à droite.",
        en: "A zone of the Lille test street in the demo: the annotation on the left, the model's errors in red on the right (in French).",
      },
    },
    question: [
      {
        fr: "Un véhicule équipé d'un lidar relève une ville sous la forme de dizaines de millions de points sans étiquette. Peut-on dire de chacun s'il appartient au sol, à une façade, à un piéton ou à un potelet, y compris dans une ville que le modèle n'a jamais vue ?",
        en: "A vehicle fitted with a lidar records a city as tens of millions of unlabelled points. Can each one be told apart as ground, facade, pedestrian or bollard, even in a city the model has never seen?",
      },
    ],
    built: [
      {
        fr: "**Le modèle.** Point Transformer V3, initialisé avec les poids pré-entraînés Utonia, puis affiné sur trois des quatre rues annotées de Paris-Lille-3D. Il lit des zones de 20 m de rayon, en cellules de 5 cm, et range chaque point dans l'une de 9 classes.",
        en: "**The model.** Point Transformer V3, initialised with the pretrained Utonia weights, then fine-tuned on three of the four annotated streets of Paris-Lille-3D. It reads zones of 20 m radius, in cells of 5 cm, and puts each point in one of 9 classes.",
      },
      {
        fr: "**La référence.** Le PointNet++ de mon stage, réentraîné sur les mêmes rues avec la même perte et la même évaluation, mais sur des zones plus petites : 10 m de rayon et 8 192 points.",
        en: "**The baseline.** The PointNet++ from my internship, retrained on the same streets with the same loss and the same evaluation, but on smaller zones: 10 m radius and 8,192 points.",
      },
      {
        fr: "**L'évaluation.** La quatrième rue est notée en entier : chaque point reçoit une prédiction, et aucune rue de test n'a servi à régler quoi que ce soit. La démo en ligne montre des vues rendues de ces rues, sans distribuer les nuages, dont la licence l'interdit.",
        en: "**The evaluation.** The fourth street is scored whole: every point gets a prediction, and no test street was used to tune anything. The online demo shows rendered views of these streets without distributing the clouds, which their licence forbids.",
      },
      {
        fr: "Deux bancs d'essai synthétiques l'accompagnent : des maisons générées avec Blender, dont PointNet++ étiquette murs, toits, portes et fenêtres (88,3 % des points justes sur 29 maisons de test, contre 68,2 % pour PointNet), et des cubes que PointNet étiquette directement dans le navigateur.",
        en: "Two synthetic testbeds go with it: houses generated with Blender, whose walls, roofs, doors and windows PointNet++ labels (88.3% of points right on 29 test houses, against 68.2% for PointNet), and cubes that PointNet labels directly in the browser.",
      },
    ],
    results: [
      {
        fr: "**Paris est le test le plus dur** : le modèle n'y a appris que sur des rues de Lille. Point Transformer V3 y garde 89,1 % de mIoU, alors que PointNet++ tombe de 72,4 % à Lille à 58,4 % à Paris. Ce sont des moyennes sur trois entraînements.",
        en: "**Paris is the harder test**: the model has only learnt from streets in Lille. Point Transformer V3 keeps 89.1% mIoU there, while PointNet++ falls from 72.4% in Lille to 58.4% in Paris. These are means over three trainings.",
      },
      {
        fr: "L'écart se creuse sur les petits objets. À Paris, l'IoU des piétons est de 94,7 % contre 9,9 %, et celle des poubelles de 49,3 % contre 11,2 % : c'est aussi la classe la plus faible du meilleur modèle.",
        en: "The gap widens on small objects. In Paris, pedestrian IoU is 94.7% against 9.9%, and bin IoU 49.3% against 11.2%: bins are also the best model's weakest class.",
      },
      {
        fr: "**Les poids pré-entraînés comptent surtout quand la ville change.** Sans eux, à budget égal, le même réseau descend à 78,9 % de mIoU à Paris, mais reste à 87,2 % à Lille, un écart proche de la variation d'un entraînement à l'autre.",
        en: "**The pretrained weights matter most when the city changes.** Without them, on the same budget, the same network drops to 78.9% mIoU in Paris but stays at 87.2% in Lille, a gap close to the spread between trainings.",
      },
    ],
    table: {
      caption: { fr: "Scores sur chaque ville de test, en entier : moyenne de trois entraînements, un seul sans pré-entraînement.", en: "Scores on each test city, scored whole: mean of three trainings, a single one without pretraining." },
      columns: [
        { fr: "Modèle", en: "Model" },
        { fr: "mIoU", en: "mIoU" },
        { fr: "Précision globale", en: "Overall accuracy" },
        { fr: "Moyenne par classe", en: "Mean class accuracy" },
      ],
      groups: [
        {
          title: { fr: "Paris, 38 332 543 points, appris sur trois rues de Lille", en: "Paris, 38,332,543 points, trained on three streets in Lille" },
          rows: [
            { name: "Point Transformer V3 + Utonia", values: [89.1, 98.8, 90.9] },
            { name: "Point Transformer V3", values: [78.9, 97.0, 83.5] },
            { name: "PointNet++", values: [58.4, 94.9, 62.4] },
          ],
        },
        {
          title: { fr: "Lille, 21 402 421 points, appris sur deux rues de Lille et Paris", en: "Lille, 21,402,421 points, trained on two streets in Lille and Paris" },
          rows: [
            { name: "Point Transformer V3 + Utonia", values: [89.3, 98.9, 94.4] },
            { name: "Point Transformer V3", values: [87.2, 98.5, 91.8] },
            { name: "PointNet++", values: [72.4, 97.7, 80.3] },
          ],
        },
      ],
    },
    limits: [
      {
        fr: "**L'écart ne vient pas de la seule architecture.** Il mêle l'architecture, les poids pré-entraînés et la taille des zones. L'essai sans les poids Utonia isole leur part, mais sur un seul entraînement par ville ; le reste mêle encore architecture et taille des zones.",
        en: "**The gap does not come from the architecture alone.** It mixes the architecture, the pretrained weights and the size of the zones. The run without the Utonia weights isolates their share, but with a single training per city; the rest still mixes architecture and zone size.",
      },
      {
        fr: "D'un entraînement à l'autre, le mIoU de Point Transformer V3 varie de 1,5 point à Lille et de 1,9 point à Paris (écart-type sur trois graines). La référence PointNet++ n'a pas été réglée.",
        en: "From one training to the next, the mIoU of Point Transformer V3 varies by 1.5 points in Lille and 1.9 points in Paris (standard deviation over three seeds). The PointNet++ baseline has not been tuned.",
      },
      {
        fr: "La précision globale flatte les deux modèles, car le sol et les bâtiments font 72,5 % des points notés à Paris et 90,6 % à Lille. Le mIoU, qui pèse autant un potelet qu'une façade, est le chiffre à retenir.",
        en: "Overall accuracy flatters both models, because ground and buildings make up 72.5% of the scored points in Paris and 90.6% in Lille. The mIoU, which gives a bollard as much weight as a facade, is the figure to keep.",
      },
      {
        fr: "Ces scores ne se comparent pas au classement officiel, calculé sur des rues d'Ajaccio et de Dijon dont les étiquettes ne sont pas publiques. Les poids affinés ne sont pas publiés : ils dérivent de poids réservés à un usage non commercial.",
        en: "These scores do not compare with the official ranking, computed on streets in Ajaccio and Dijon whose labels are not public. The fine-tuned weights are not published: they derive from weights restricted to non-commercial use.",
      },
    ],
    figure: {
      src: pointCloudIou,
      width: 1080,
      height: 960,
      fit: "figure",
      alt: {
        fr: "Barres de l'IoU par classe de Point Transformer V3, avec et sans pré-entraînement, et de PointNet++, sur Lille puis sur Paris : l'écart est faible pour le sol et les bâtiments, grand pour les piétons, les potelets et les poubelles de Paris",
        en: "Bars of per-class IoU for Point Transformer V3, with and without pretraining, and PointNet++, on Lille then on Paris: the gap is small for ground and buildings, large for the pedestrians, bollards and bins of Paris",
      },
      caption: {
        fr: "IoU par classe sur chaque ville de test : Point Transformer V3 en bleu, le même sans pré-entraînement en bleu clair, PointNet++ en gris. Traits noirs : écart-type.",
        en: "Per-class IoU on each test city: Point Transformer V3 in blue, the same without pretraining in light blue, PointNet++ in grey. Black lines: standard deviation (in French).",
      },
    },
  },
};

/** The write-up of a project, when it has one. */
export const studyOf = (id) => studies[id] || null;
