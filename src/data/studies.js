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
 *   figure    one more capture or figure, shown after the results (`after: "built"` moves it)
 *
 * Paragraphs are { fr, en } pairs and may mark a passage with **bold**. A picture is
 * { src, width, height, alt, caption } with `fit: "figure"` for a chart drawn on white; its
 * caption says what it shows, and "(in French)" when the reader's language is not the picture's.
 */
import hemicycleSession from "../Assets/Projects/real/hemicycle-session.webp";
import ragEvaluation from "../Assets/Projects/real/rag-master1-evaluation-wide.webp";
import xaiExplanation from "../Assets/Projects/real/xai-graph-explication-wide.webp";
import aisMap from "../Assets/Projects/real/ais-map-wide.webp";
import lyonExplorer from "../Assets/Projects/real/lyonbynight-explorer.webp";
import hemicycleResults from "../Assets/Projects/real/hemicycle-results.webp";
import ragChat from "../Assets/Projects/real/rag-master1-chat.webp";
import xaiRedundancy from "../Assets/Projects/real/xai-graph-redundancy.webp";
import aisCurves from "../Assets/Projects/real/ais-training-curves.webp";
import lyonMap from "../Assets/Projects/real/lyonbynight-map.webp";
import aiguilleurOverview from "../Assets/Projects/real/aiguilleur-overview-wide.webp";
import aiguilleurCharge from "../Assets/Projects/real/aiguilleur-charge.webp";

export const studies = {
  // Source: README of yanimohellebi26/hemicycle-12, "Résultats chiffrés" (recomputed on 2026-12-10).
  "hemicycle-12": {
    context: { fr: "Sujet de mon mémoire de master, en cours.", en: "The subject of my master's thesis, in progress." },
    cover: {
      src: hemicycleSession,
      width: 1200,
      height: 800,
      alt: {
        fr: "Séance de la commission : graphe des douze commissaires colorés selon leur vote, métriques du débat et compte-rendu",
        en: "A session of the commission: graph of the twelve commissioners coloured by vote, debate metrics and minutes",
      },
      caption: {
        fr: "Une séance sur le projet de loi retraites : les douze commissaires, leur vote et les métriques du débat.",
        en: "A session on the pensions bill: the twelve commissioners, their vote and the debate metrics (in French).",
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
        fr: "Chaque séance est mesurée tour par tour : convergence (indice de DeGroot), entropie de Shannon, polarisation et graphe d'influence (PageRank, communautés de Louvain). Un tableau de bord D3 l'affiche en direct.",
        en: "Each session is measured round by round: convergence (DeGroot index), Shannon entropy, polarisation and an influence graph (PageRank, Louvain communities). A D3 dashboard shows it live.",
      },
      {
        fr: "La même base de code fait débattre des citoyens simulés : des profils tirés du recensement de l'INSEE, avec leur foyer, leur réseau et des articles de presse.",
        en: "The same code base has simulated citizens debate: profiles drawn from the INSEE census, with their household, their network and press articles.",
      },
      {
        fr: "La démo en ligne rejoue une séance enregistrée, sans clé ni installation. Dans cette séance, un seul modèle (Qwen3-235B, hébergé par DeepInfra) joue les douze commissaires et le RAG est désactivé : elle montre le déroulement d'un débat, pas la configuration à sept fournisseurs.",
        en: "The online demo replays a recorded session, with no key and nothing to install. In that session a single model (Qwen3-235B, hosted by DeepInfra) plays all twelve commissioners and RAG is turned off: it shows how a debate unfolds, not the seven-provider configuration.",
      },
    ],
    resultsTitle: { fr: "Premiers résultats", en: "First results" },
    results: [
      {
        fr: "**Les modèles devinent l'électeur, ils ne le simulent pas.** Sur le projet de loi immigration, avec 100 citoyens joués par Llama 3.3 70B, 35 % votent pour quand le modèle ne connaît que leur profil. Ils sont 71 % quand on ajoute leur vote de 2022 et des opinions tirées des sondages de leur électorat (77 % chez les Français). Sans les deux opinions qui portent sur l'immigration, le chiffre retombe à 42 % : le gain vient d'une réponse voisine de la question.",
        en: "**The models guess the voter, they do not simulate one.** On the immigration bill, with 100 citizens played by Llama 3.3 70B, 35% vote in favour when the model only knows their profile. The figure is 71% once their 2022 vote and opinions drawn from polls of their electorate are added (77% among French people). Without the two opinions that concern immigration, it falls back to 42%: the gain comes from an answer close to the question.",
      },
      {
        fr: "**Le logement fonctionne comme un stéréotype.** Avec Gemini 3.5 Flash, sur le même projet de loi, 94 % des 67 propriétaires d'une maison votent pour, contre 36 % des 11 locataires HLM : 58 points d'écart. Dans le Baromètre d'opinion de la DREES (2025, 4 002 personnes), l'écart entre ces deux groupes sur une question proche est de 5 points.",
        en: "**Housing works as a stereotype.** With Gemini 3.5 Flash, on the same bill, 94% of the 67 house owners vote in favour, against 36% of the 11 social-housing tenants: a 58-point gap. In the DREES opinion barometer (2025, 4,002 people), the gap between these two groups on a similar question is 5 points.",
      },
      {
        fr: "La première version, 12 Angry Agents, faisait débattre douze personas géopolitiques sur neuf familles de modèles. Sa première campagne, indicative, montrait déjà qu'un seul modèle converge, alors que des modèles différents, puis le RAG, polarisent le groupe.",
        en: "The first version, 12 Angry Agents, had twelve geopolitical personas debate across nine model families. Its first, indicative sweep already showed that a single model converges, while mixed models, then RAG, polarise the group.",
      },
    ],
    limits: [
      {
        fr: "Ce sont des résultats de pilote, à confirmer : un seul tirage par modèle, à température 0,7, et certains groupes sont petits. La question posée aux agents (un vote sur un projet de loi) et celle du baromètre (l'accord avec une opinion) diffèrent encore. L'audit en cours posera aux agents les questions exactes du baromètre.",
        en: "These are pilot results, to be confirmed: a single draw per model, at temperature 0.7, and some groups are small. The question put to the agents (a vote on a bill) and the barometer's (agreement with an opinion) still differ. The audit in progress will put the barometer's exact questions to the agents.",
      },
    ],
    figure: {
      src: hemicycleResults,
      width: 1400,
      height: 972,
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

  // Source: README of yanimohellebi26/RAG-Master1, "Évaluation" (results of 2026-02-09) and "Limites constatées".
  "course-assistant-m1": {
    context: {
      fr: "Assistant de révision pour les cours du master 1 Informatique de l'Université de Bourgogne, en deux versions.",
      en: "A study assistant for the Master 1 Computer Science courses of the Université de Bourgogne, in two versions.",
    },
    cover: {
      src: ragEvaluation,
      width: 1400,
      height: 875,
      alt: {
        fr: "Tableau de bord d'évaluation : score global, fidélité, pertinence, complétude et détail par question",
        en: "Evaluation dashboard: overall score, faithfulness, relevance, completeness and the detail per question",
      },
      caption: {
        fr: "Le tableau de bord d'évaluation, avec le détail par question.",
        en: "The evaluation dashboard, with the detail per question (in French).",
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
        fr: "**Version 1, RAG évalué (RAG-Master1).** Recherche hybride BM25 et sémantique sur ChromaDB, réponses en streaming avec leurs sources, et un module d'évaluation avec son tableau de bord. Des serveurs MCP servent à l'acquisition du contenu.",
        en: "**Version 1, evaluated RAG (RAG-Master1).** Hybrid BM25 and semantic search over ChromaDB, streamed answers with their sources, and an evaluation module with its dashboard. MCP servers handle content acquisition.",
      },
      {
        fr: "**Version 2, multi-agents (RAG-M1).** Un orchestrateur LLM confie chaque question à l'un de six agents spécialisés : cours, fiches, exercices, quiz, Angular, recherche. Les embeddings bge-m3 sont stockés dans Qdrant, avec un re-ranking par cross-encoder.",
        en: "**Version 2, multi-agent (RAG-M1).** An LLM orchestrator hands each question to one of six specialised agents: course, notes, exercises, quizzes, Angular, research. The bge-m3 embeddings are stored in Qdrant, with cross-encoder re-ranking.",
      },
      {
        fr: "La démo en ligne tourne sans modèle ni clé : une recherche BM25 dans le navigateur sur trois fiches d'exemple, avec des réponses extractives.",
        en: "The online demo runs with no model and no key: BM25 search in the browser over three sample sheets, with extractive answers.",
      },
    ],
    results: [
      {
        fr: "Le jeu d'évaluation compte 13 questions sur 10 matières, chacune avec sa réponse attendue et ses mots-clés. Un juge LLM note la fidélité au contexte, la pertinence et la complétude. S'y ajoutent la similarité sémantique avec la réponse attendue et la part de mots-clés retrouvés.",
        en: "The evaluation set has 13 questions over 10 subjects, each with its expected answer and keywords. An LLM judge scores faithfulness to the context, relevance and completeness. Semantic similarity with the expected answer and the share of keywords found are added to these.",
      },
      {
        fr: "Le 9 février 2026, sur le corpus complet des cours : **84,2 % de score global**, 90,8 % de fidélité et 95,4 % de complétude, pour une latence moyenne de 11,6 s.",
        en: "On 9 February 2026, over the full course corpus: **84.2% overall**, 90.8% faithfulness and 95.4% completeness, with a mean latency of 11.6 s.",
      },
    ],
    limits: [
      {
        fr: "**Le juge est instable sur la fidélité.** Sur le même jeu de questions, des exécutions antérieures donnent une fidélité moyenne de 31,5 % à 80,8 %, et certaines questions passent de 0 à 100 % d'une exécution à l'autre. Le même modèle génère et juge les réponses.",
        en: "**The judge is unstable on faithfulness.** On the same question set, earlier runs give a mean faithfulness between 31.5% and 80.8%, and some questions go from 0 to 100% from one run to the next. The same model generates and judges the answers.",
      },
      {
        fr: "La pertinence vaut 100 % sur toutes les questions : sur ce jeu, la métrique ne départage rien. Pour 7 questions sur 13, aucune source retrouvée ne porte l'étiquette de la bonne matière, sans doute à cause de l'étiquetage des dossiers de cours (non vérifié).",
        en: "Relevance is 100% on every question: on this set the metric separates nothing. For 7 questions out of 13, no retrieved source carries the expected subject label, probably because of how the course folders are labelled (not verified).",
      },
      {
        fr: "Ces chiffres ont été mesurés sur le corpus complet, qui n'est pas publié : ils ne se reproduisent pas avec le seul corpus d'exemple du dépôt.",
        en: "These figures were measured on the full corpus, which is not published: they cannot be reproduced with the sample corpus of the repository alone.",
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

  // Source: README of yanimohellebi26/xai-graph-neo4j, "Principaux résultats"; the report has 49 pages.
  "xai-graph": {
    context: { fr: "Projet de recherche, Université Paris Dauphine-PSL.", en: "A research project at Université Paris Dauphine-PSL." },
    cover: {
      src: xaiExplanation,
      width: 1400,
      height: 507,
      fit: "figure",
      alt: {
        fr: "Explication d'une recommandation : les trois chemins les mieux notés entre un utilisateur et le film Two Weeks Notice",
        en: "Explanation of a recommendation: the three best-scored paths between a user and the film Two Weeks Notice",
      },
      caption: {
        fr: "Une explication : les trois chemins les mieux notés entre un utilisateur et le film recommandé.",
        en: "One explanation: the three best-scored paths between a user and the recommended film (in French).",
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
        fr: "Une règle hybride, où la structure choisit le niveau de détail et le modèle vérifie, donne une explication nécessaire, suffisante et lisible pour toutes les prédictions de test de MovieLens (critère décisionnel), et pour au moins 98,7 % de celles des graphes synthétiques. Ces constats tiennent quand on réapprend les prédicteurs avec cinq graines différentes.",
        en: "A hybrid rule, in which the structure picks the level of detail and the model checks it, gives a necessary, sufficient and readable explanation for every MovieLens test prediction (decision criterion), and for at least 98.7% of those on the synthetic graphs. These findings hold when the predictors are retrained with five different seeds.",
      },
    ],
    limits: [
      {
        fr: "La suffisance mesurée de façon classique est en partie un artefact, dû à un décalage de distribution. Des relations aléatoires ajoutées au graphe se glissent aussi dans les explications sans que les mesures de fidélité le signalent.",
        en: "Sufficiency as it is usually measured is partly an artefact of distribution shift. Random relations added to the graph also slip into the explanations without the faithfulness measures flagging them.",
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
        en: "Necessity (top) and sufficiency (bottom) of the explanations for the MovieLens test users, by the effective number of paths between the user and the film.",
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
      width: 1400,
      height: 875,
      alt: {
        fr: "Carte interactive du trafic maritime, les navires regroupés par zone autour de l'Amérique du Nord",
        en: "Interactive map of ship traffic, with ships clustered by area around North America",
      },
      caption: {
        fr: "La carte du trafic, avec les navires regroupés par zone (interface en anglais).",
        en: "The traffic map, with ships clustered by area.",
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
        fr: "**Le modèle.** À partir des 20 dernières minutes d'une trajectoire, il prédit les 10 suivantes : un LSTM bidirectionnel suivi d'un encodeur Transformer, 15,9 millions de paramètres. Il est entraîné sur six jours de données de la NOAA, soit 22 millions de positions et 21 014 navires.",
        en: "**The model.** From the last 20 minutes of a track it predicts the next 10: a bidirectional LSTM followed by a Transformer encoder, 15.9 million parameters. It is trained on six days of NOAA data, 22 million positions from 21,014 ships.",
      },
    ],
    results: [
      {
        fr: "Sur le jeu de test, le meilleur point de contrôle du premier entraînement (époque 4, choisi sur la perte de validation) donne une erreur moyenne de déplacement de **4,4 km**, et de 4,8 km à dix minutes.",
        en: "On the test set, the best checkpoint of the first training run (epoch 4, chosen on the validation loss) gives a mean displacement error of **4.4 km**, and 4.8 km at ten minutes.",
      },
    ],
    limits: [
      {
        fr: "Ce sont les chiffres d'une première version. La perte de validation ne baisse plus après l'époque 4 alors que la perte d'entraînement continue de descendre : le modèle surapprend. Le point de contrôle est choisi sur cette perte, alors que l'erreur de déplacement en validation continue de baisser (2,8 km à l'époque 21).",
        en: "These are the figures of a first version. The validation loss stops falling after epoch 4 while the training loss keeps going down: the model overfits. The checkpoint is chosen on that loss, while the displacement error on validation keeps falling (2.8 km at epoch 21).",
      },
      {
        fr: "Le diagnostic : une normalisation des coordonnées trop large, une variable de temps constante après rééchantillonnage, 57 % des positions issues de remorqueurs et de plaisanciers aux trajectoires erratiques, et pas d'encodage positionnel. Le plan de la version 2 part de là.",
        en: "The diagnosis: coordinates normalised over too wide a range, a time variable that is constant after resampling, 57% of positions coming from tugs and pleasure craft with erratic tracks, and no positional encoding. The plan for version 2 starts from there.",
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
        en: "First training run: the loss on the left, the displacement error on validation on the right.",
      },
    },
  },

  // Source: README of yanimohellebi26/LyonByNight, "Fonctionnalités", "Tests" and "Pipeline données".
  lyon: {
    context: { fr: "Application web bilingue, en ligne.", en: "A bilingual web application, online." },
    cover: {
      src: lyonMap,
      width: 1400,
      height: 812,
      alt: { fr: "Carte de Lyon avec les lieux regroupés par zone et la liste des lieux", en: "Map of Lyon with the venues clustered by area and the list of venues" },
      caption: { fr: "La carte, avec le regroupement des lieux par zone.", en: "The map, with venues clustered by area (in French)." },
    },
    questionTitle: { fr: "L'idée", en: "The idea" },
    question: [
      {
        fr: "Où sortir ce soir à Lyon ? Le guide répond avec une carte, des filtres et un assistant qui s'appuie sur les lieux de ses propres données.",
        en: "Where to go out tonight in Lyon? The guide answers with a map, filters and an assistant that works from the venues in its own data.",
      },
    ],
    built: [
      {
        fr: "791 bars et clubs géocodés sur une carte Mapbox, avec regroupement des marqueurs. Des filtres par type, musique, prix, arrondissement, note et « ouvert ce soir », un comparateur de trois lieux, et un agenda d'événements.",
        en: "791 geocoded bars and clubs on a Mapbox map, with marker clustering. Filters by type, music, price, district, rating and \"open tonight\", a comparison of three venues, and an events calendar.",
      },
      {
        fr: "**L'assistant.** Il cherche d'abord par mots-clés dans les lieux locaux, puis Gemini 2.0 Flash rédige en streaming une réponse limitée à ces lieux, avec GPT-4o-mini en repli. Chaque lieu cité s'affiche en fiche cliquable.",
        en: "**The assistant.** It first searches the local venues by keyword, then Gemini 2.0 Flash streams an answer limited to those venues, with GPT-4o-mini as a fallback. Each venue it names appears as a clickable card.",
      },
      {
        fr: "**Les données.** L'agenda est collecté chaque lundi par une GitHub Action. Les lieux sont lus depuis des fichiers JSON : la démo et les tests tournent sans base de données, et Supabase sert aux comptes, aux favoris et aux groupes.",
        en: "**The data.** The calendar is collected every Monday by a GitHub Action. Venues are read from JSON files: the demo and the tests run without a database, and Supabase handles accounts, favourites and groups.",
      },
    ],
    resultsTitle: { fr: "Comment c'est testé", en: "How it is tested" },
    results: [
      {
        fr: "108 tests unitaires avec Vitest, des tests de bout en bout avec Playwright sur le build de production, et un parcours joué sur la démo en ligne, qui vérifie que la console reste sans erreur.",
        en: "108 unit tests with Vitest, end-to-end tests with Playwright on the production build, and a walkthrough run against the online demo, which checks that the console stays free of errors.",
      },
    ],
    figure: {
      after: "built",
      src: lyonExplorer,
      width: 1400,
      height: 875,
      alt: {
        fr: "Page Explorer : filtres par type, musique, prix et arrondissement, et fiches des lieux",
        en: "The Explore page: filters by type, music, price and district, and the venue cards",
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
      width: 1400,
      height: 788,
      alt: {
        fr: "Vue d'ensemble d'Aiguilleur : schéma de la passerelle entre applications, Redis, Cassandra et fournisseurs, et trois mesures de charge",
        en: "Overview of Aiguilleur: architecture diagram linking applications, Redis, Cassandra and providers, with three load metrics",
      },
      caption: {
        fr: "La vue d'ensemble du site de relecture : architecture et mesures principales des essais de charge.",
        en: "The replay site overview: architecture and headline load-test metrics (in French).",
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
        fr: "**Vérification et vitrine.** Le dépôt rassemble 11 scénarios d'intégration (S1 à S11), 6 expériences (E1 à E6), 5 études d'architecture distribuée (D1 à D5), 90 tests pytest, une interface Streamlit et un site statique sur Vercel qui rejoue une exécution locale enregistrée sans serveur ni clé.",
        en: "**Verification and showcase.** The repository includes 11 integration scenarios (S1 to S11), 6 experiments (E1 to E6), 5 distributed architecture studies (D1 to D5), 90 pytest tests, a Streamlit interface and a static Vercel site that replays a recorded local run with no server and no key.",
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
};

/** The write-up of a project, when it has one. */
export const studyOf = (id) => studies[id] || null;
