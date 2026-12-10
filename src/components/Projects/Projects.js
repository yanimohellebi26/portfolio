import React, { useState } from "react";
import ProjectCard from "./ProjectCards";
import { projects, CATEGORIES } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";
import "./ProjectsFuturistic.css";

/* ── categories ── */

function Projects() {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  const copy = {
    en: {
      heading: { lead: "My", highlight: "Projects" },
      subtitle: "A complete overview of everything I've built — filter by domain or explore my favourites.",
      count: (n) => `${n} project${n > 1 ? "s" : ""}`,
    },
    fr: {
      heading: { lead: "Mes", highlight: "Projets" },
      subtitle: "Vue d'ensemble de tout ce que j'ai construit — filtrez par domaine ou explorez mes favoris.",
      count: (n) => `${n} projet${n > 1 ? "s" : ""}`,
    },
  };

  const text = copy[language] || copy.en;

  /* ══════════════════════════════════════════════
     PROJECT DATA — 38 projects, 5 categories
     ══════════════════════════════════════════════ */

  /* ── filter logic ── */
  const filtered = activeFilter === "all"
    ? projects
    : activeFilter === "featured"
    ? projects.filter((p) => p.featured)
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="section-shell projects-section-futuristic" id="projects">
      {/* Effet de grille futuriste en arrière-plan */}
      <div className="cyber-grid" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* En-tête */}
        <div className="mx-auto max-w-3xl space-y-6 text-center mb-12">
          <div className="relative inline-block">
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl animate-fade-in">
              {text.heading.lead}{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-brand-accent via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                  {text.heading.highlight}
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent animate-pulse" />
              </span>
            </h1>
          </div>
          <p className="text-lg text-gray-400 animate-fade-in-delay">{text.subtitle}</p>

          {/* Ligne décorative */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-brand-accent animate-expand" />
            <div className="h-2 w-2 rounded-full bg-brand-accent animate-pulse" />
            <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-brand-accent animate-expand" />
          </div>
        </div>

        {/* ── Filter bar ── */}
        <div className="filter-bar-wrapper">
          <div className="filter-bar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeFilter === cat.id ? "filter-btn-active" : ""}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                <span className="filter-icon">{cat.icon}</span>
                <span>{cat[language] || cat.en}</span>
              </button>
            ))}
          </div>
          <p className="project-count">{text.count(filtered.length)}</p>
        </div>

        {/* ── Project grid ── */}
        {/* Screen readers get a section heading between the page title and the card titles. */}
        <h2 className="sr-only">{language === "fr" ? "Liste des projets" : "Project list"}</h2>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <ProjectCard
                imgPath={project.imgPath}
                imgFit={project.imgFit}
                title={project.title[language] || project.title.en}
                description={project.description[language] || project.description.en}
                ghLink={project.ghLink}
                privateRepo={project.privateRepo}
                demoLink={project.demoLink}
                collabLink={project.collabLink}
                category={
                  CATEGORIES.find((c) => c.id === project.category)?.[language] ||
                  CATEGORIES.find((c) => c.id === project.category)?.en
                }
                featured={project.featured}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
