import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload, FiMail, FiCheckCircle } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import pdf from "../../Assets/CV.pdf";
import Home2 from "./Home2";
import Type from "./Type";
import PointCloud from "./PointCloud";
import GitHubActivity from "./GitHubActivity";
import ProjectCard from "../Projects/ProjectCards";
import { projects, CATEGORIES, FEATURED_IDS } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import "../GlobalFuturistic.css";

function SectionTitle({ lead, highlight, subtitle }) {
  return (
    <div className="mb-10 space-y-3">
      <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
        {lead} <span className="text-gradient-futuristic">{highlight}</span>
      </h2>
      {subtitle && <p className="max-w-2xl text-base text-brand-text/75">{subtitle}</p>}
    </div>
  );
}

function Home() {
  const { language } = useLanguage();
  const isFrench = language === "fr";
  const featured = FEATURED_IDS.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const categoryLabel = (id) => {
    const c = CATEGORIES.find((cat) => cat.id === id);
    return c ? c[language] || c.en : undefined;
  };

  return (
    <section id="home" className="section-futuristic relative overflow-hidden">
      <div className="floating-light floating-light-1" />
      <div className="cyber-grid-bg" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-28 lg:px-8 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Hero content — staggered entrance */}
          <div className="space-y-8">
            <p className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-brand-accent/25 bg-brand-accent/[0.07] px-4 py-1.5 text-xs font-medium tracking-wide text-brand-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              {isFrench
                ? "Ingénieur R&D IA @ Siemens DISW · ouvert aux opportunités"
                : "AI R&D Engineer @ Siemens DISW · open to opportunities"}
            </p>

            <h1
              className="animate-rise font-display text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.15s" }}
            >
              Yani{" "}
              <span className="text-gradient-futuristic inline-block">Mohellebi</span>
            </h1>

            <div className="animate-rise" style={{ animationDelay: "0.3s" }}>
              <Type language={language} />
            </div>

            <p
              className="animate-rise max-w-lg text-base leading-relaxed text-brand-text/90"
              style={{ animationDelay: "0.45s" }}
            >
              {isFrench ? (
                <>
                  Ingénieur R&D IA en alternance chez <strong className="font-semibold text-white">Siemens Digital Industries Software</strong> et
                  étudiant à <strong className="font-semibold text-white">Paris Dauphine–PSL</strong>. Je conçois des systèmes multi-agents et des
                  pipelines RAG, dont un outil de revue de code utilisé par{" "}
                  <strong className="font-semibold text-brand-accent">103 développeurs dans 14 équipes</strong>.
                </>
              ) : (
                <>
                  AI R&D engineer apprentice at <strong className="font-semibold text-white">Siemens Digital Industries Software</strong> and
                  student at <strong className="font-semibold text-white">Paris Dauphine–PSL</strong>. I build multi-agent systems and RAG
                  pipelines, including a code-review tool used by{" "}
                  <strong className="font-semibold text-brand-accent">103 developers across 14 teams</strong>.
                </>
              )}
            </p>

            <div className="animate-fade-in flex flex-wrap gap-4" style={{ animationDelay: "0.6s" }}>
              <Link to="/project" className="btn-gradient">
                {isFrench ? "Voir mes projets" : "View Projects"}
                <FiArrowRight aria-hidden="true" />
              </Link>
              <a
                href={pdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-accent/40 hover:bg-brand-accent/10 hover:text-white"
              >
                <FiDownload aria-hidden="true" />
                {isFrench ? "Télécharger le CV" : "Download CV"}
              </a>
            </div>
          </div>

          {/* Interactive 3D point cloud (replaces the stock illustration) */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full max-w-md md:max-w-lg">
              <div
                className="absolute -inset-10 -z-10 rounded-[40px] bg-gradient-to-br from-brand-accent/30 via-purple-500/20 to-cyan-400/20 blur-3xl animate-float"
                aria-hidden="true"
              />
              <PointCloud />
            </div>
          </div>
        </div>
      </div>

      <Home2 />

      {/* ───────── Siemens highlight ───────── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <SectionTitle
          lead={isFrench ? "Mon travail chez" : "My work at"}
          highlight="Siemens"
          subtitle={
            isFrench
              ? "Le projet que je mène en autonomie depuis octobre 2025."
              : "The project I have been leading on my own since October 2025."
          }
        />
        <article className="grid overflow-hidden rounded-3xl border border-brand-accent/15 bg-white/[0.05] lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6 p-8 sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">AI GitLab Review</h3>
              <p className="mt-2 text-sm text-brand-muted">
                {isFrench
                  ? "Revue de code automatisée par un système multi-agents"
                  : "Automated code review with a multi-agent system"}
              </p>
            </div>
            <ul className="space-y-4">
              {(isFrench
                ? [
                    ["Le problème", "Les revues de merge requests prennent du temps et les retours arrivent tard."],
                    ["Ce que j’ai fait", "Un système multi-agents (LangGraph, MCP) qui analyse chaque merge request et publie ses commentaires directement dans GitLab."],
                    ["Le résultat", "Déployé auprès de 14 équipes, 103 utilisateurs actifs. Je gère l’architecture, le prompt engineering, la CI/CD et la roadmap."],
                  ]
                : [
                    ["The problem", "Merge request reviews take time and feedback arrives late."],
                    ["What I built", "A multi-agent system (LangGraph, MCP) that analyses each merge request and posts its comments directly in GitLab."],
                    ["The result", "Rolled out to 14 teams, 103 active users. I own the architecture, prompt engineering, CI/CD and roadmap."],
                  ]
              ).map(([title, text]) => (
                <li key={title} className="flex gap-3">
                  <FiCheckCircle className="mt-1 flex-shrink-0 text-brand-accent" aria-hidden="true" />
                  <p className="text-brand-text/85">
                    <span className="font-semibold text-white">{title} : </span>
                    {text}
                  </p>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2">
              {["TypeScript", "LangGraph", "MCP", "Azure OpenAI", "GitLab CI/CD", "LangSmith"].map((t) => (
                <li
                  key={t}
                  className="rounded-lg border border-brand-accent/20 bg-brand-accent/10 px-3 py-1 text-xs font-medium text-brand-accent"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-center gap-8 border-t border-white/10 bg-brand-accent/[0.06] p-8 sm:grid-cols-3 sm:p-10 lg:grid-cols-1 lg:border-l lg:border-t-0">
            {[
              ["103", isFrench ? "utilisateurs actifs" : "active users"],
              ["14", isFrench ? "équipes de développement" : "development teams"],
              ["4", isFrench ? "agents spécialisés" : "specialised agents"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-5xl font-semibold text-gradient-futuristic">{value}</p>
                <p className="mt-1 text-sm text-brand-text/75">{label}</p>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* ───────── Featured projects ───────── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            lead={isFrench ? "Projets" : "Featured"}
            highlight={isFrench ? "phares" : "projects"}
            subtitle={
              isFrench
                ? "Systèmes multi-agents, RAG, explicabilité sur graphe, données maritimes et carte de la nuit lyonnaise : la sélection du moment."
                : "Multi-agent systems, RAG, graph explainability, maritime data and a map of Lyon by night: the current selection."
            }
          />
          <Link
            to="/project"
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-accent/40 hover:bg-brand-accent/10 hover:text-white"
          >
            {isFrench ? `Voir les ${projects.length} projets` : `See all ${projects.length} projects`}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              imgPath={project.imgPath}
              imgFit={project.imgFit}
              title={project.title[language] || project.title.en}
              description={project.description[language] || project.description.en}
              ghLink={project.ghLink}
              privateRepo={project.privateRepo}
              repos={project.repos}
              demoLink={project.demoLink}
              collabLink={project.collabLink}
              category={categoryLabel(project.category)}
              featured={project.featured}
              status={project.status}
            />
          ))}
        </div>
      </div>

      {/* ───────── Live GitHub activity ───────── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <SectionTitle
          lead={isFrench ? "Récemment sur" : "Recently on"}
          highlight="GitHub"
          subtitle={
            isFrench
              ? "Mis à jour automatiquement depuis mon profil : ce sur quoi je travaille en ce moment."
              : "Updated automatically from my profile: what I'm working on right now."
          }
        />
        <GitHubActivity />
      </div>

      {/* ───────── Contact call to action ───────── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-16 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-accent/20 bg-gradient-to-br from-brand-accent/15 via-white/[0.04] to-cyan-400/10 p-10 text-center sm:p-14">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            {isFrench ? "Un poste en IA / ML ? " : "Hiring for AI / ML? "}
            <span className="text-gradient-futuristic">{isFrench ? "Parlons-en." : "Let’s talk."}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-text/80">
            {isFrench
              ? "Je cherche à rejoindre une équipe qui construit des produits IA. Écrivez-moi, je réponds rapidement."
              : "I’m looking to join a team building AI products. Write to me, I reply quickly."}
          </p>
          <a
            href="mailto:yanimohellebi@gmail.com"
            className="mt-6 inline-block font-display text-xl text-brand-accent underline decoration-brand-accent/40 underline-offset-8 transition hover:text-white sm:text-2xl"
          >
            yanimohellebi@gmail.com
          </a>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gradient">
              <FiMail aria-hidden="true" />
              {isFrench ? "Me contacter" : "Contact me"}
            </Link>
            <a
              href="https://www.linkedin.com/in/yani-m/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-accent/40 hover:bg-brand-accent/10 hover:text-white"
            >
              <FaLinkedinIn aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
