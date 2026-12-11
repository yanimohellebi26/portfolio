import React from "react";
import { BsGithub, BsLockFill, BsPlayFill } from "react-icons/bs";
import { useLanguage } from "../../context/LanguageContext";
import "./ProjectsFuturistic.css";

/**
 * imagePriority: "high" for the page's first visible image (fetched first, it is often the
 * Largest Contentful Paint), "eager" for the rest of the first row; lazy-loaded otherwise.
 */
function imageLoadingProps(imagePriority) {
  if (imagePriority === "high") return { loading: "eager", fetchpriority: "high" };
  if (imagePriority === "eager") return { loading: "eager" };
  return { loading: "lazy" };
}

/**
 * repos: for a card that groups several repositories, a list of
 * { label, ghLink } (public) or { label, privateRepo: true }; label is a string or { en, fr }.
 * Public ones get a GitHub button each, private ones are listed in a single badge.
 */
function ProjectCards({ imgPath, imgFit, title, description, ghLink, privateRepo, repos, demoLink, collabLink, category, featured, status, imagePriority }) {
  const isFigure = imgFit === "figure";
  const { language } = useLanguage();
  const loadingProps = imageLoadingProps(imagePriority);

  const labels = {
    en: {
      github: "GitHub",
      privateRepo: "Private repository",
      privateRepos: "Private repositories",
      colon: ": ",
      concept: "Concept",
      conceptHint: "Implementation not started yet",
      wip: "In progress",
      wipHint: "Built and tested, no live demo yet",
      demo: "View demo",
      collaborate: "🤝 Collaborate",
    },
    fr: {
      github: "GitHub",
      privateRepo: "Dépôt privé",
      privateRepos: "Dépôts privés",
      colon: " : ",
      concept: "Concept",
      conceptHint: "Implémentation pas encore commencée",
      wip: "En cours",
      wipHint: "Construit et testé, pas encore de démo en ligne",
      demo: "Voir la démo",
      collaborate: "🤝 Collaborer",
    },
  };

  const text = labels[language] || labels.en;

  const repoLabel = (repo) =>
    typeof repo.label === "string" ? repo.label : repo.label[language] || repo.label.en;
  const publicRepos = (repos || []).filter((repo) => repo.ghLink);
  const privateRepos = (repos || []).filter((repo) => repo.privateRepo);

  // Fonction pour formater le texte avec style particulier pour les phrases entre **
  const formatContent = (content) => {
    // Diviser le contenu en parties (texte normal et phrases entre **)
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    
    return parts.map((part, index) => {
      // Si la partie est entre **, enlever les ** et appliquer le style
      if (part.startsWith('**') && part.endsWith('**')) {
        const text = part.slice(2, -2); // Enlever les **
        return (
          <span
            key={index}
            className="font-semibold italic bg-gradient-to-r from-brand-accent to-purple-400 bg-clip-text text-transparent"
          >
            {text}
          </span>
        );
      }
      // Sinon, retourner le texte normal
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <article className="project-card-futuristic group">
      <div className="project-card-inner">
        {/* Image avec effet de parallax au hover */}
        <div className="relative overflow-hidden rounded-t-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 mix-blend-overlay" />
          {!imgPath ? (
            /* No genuine visual for this project: show its repository instead of a borrowed image */
            <div className="flex h-52 flex-col justify-end gap-1 bg-gradient-to-br from-brand-accent/25 via-brand-surfaceAlt to-cyan-400/10 p-5">
              {ghLink && (
                <span className="font-mono text-xs text-brand-muted">
                  {ghLink.match(/github\.com\/([^/]+)\//)?.[1] || "github"}/
                </span>
              )}
              <span className="font-mono text-lg font-semibold text-white break-all">
                {(ghLink || "").match(/github\.com\/[^/]+\/([^/.#?]+)/)?.[1] || title}
              </span>
            </div>
          ) : isFigure ? (
            /* Real figures (curves, renders) stay readable: white plate, no dark overlay */
            <img
              src={imgPath}
              alt={title}
              {...loadingProps}
              className="h-52 w-full bg-white object-contain p-3 pt-10 transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <>
              <img
                src={imgPath}
                alt={title}
                {...loadingProps}
                className="h-52 w-full object-cover object-center transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b22] via-[#0f0b22]/50 to-transparent opacity-60" />
            </>
          )}
          
          {/* Category badge + Featured star */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
            {category && (
              <span className="category-badge">{category}</span>
            )}
            {featured && (
              <span className="featured-star" title="Featured">⭐</span>
            )}
            {status === "concept" && (
              <span
                className="rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-1 text-xs font-semibold text-amber-200 backdrop-blur"
                title={text.conceptHint}
              >
                {text.concept}
              </span>
            )}
            {status === "wip" && (
              <span
                className="rounded-full border border-sky-300/40 bg-sky-400/15 px-2.5 py-1 text-xs font-semibold text-sky-200 backdrop-blur"
                title={text.wipHint}
              >
                {text.wip}
              </span>
            )}
          </div>

          {/* Effet de scan lumineux */}
          <div className="scan-line" />
        </div>

        {/* Contenu de la carte */}
        <div className="flex flex-1 flex-col gap-4 p-6 relative z-10">
          {/* Titre avec effet holographique */}
          <h3 className="text-xl font-bold text-white relative inline-block w-fit">
            <span className="relative z-10">{title}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/30 to-purple-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </h3>

          {/* Description */}
          <p className="flex-1 whitespace-pre-line text-sm leading-relaxed text-gray-300/90">
            {formatContent(description)}
          </p>

          {/* Boutons avec effets néon */}
          <div className="flex flex-wrap gap-3 pt-2">
            {ghLink && (
              <a
                href={ghLink}
                target="_blank"
                rel="noreferrer"
                className="btn-futuristic btn-primary-glow group/btn"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <BsGithub className="text-lg" /> {text.github}
                </span>
              </a>
            )}
            {!ghLink && privateRepo && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-gray-300">
                <BsLockFill aria-hidden="true" /> {text.privateRepo}
              </span>
            )}
            {publicRepos.map((repo) => (
              <a
                key={repo.ghLink}
                href={repo.ghLink}
                target="_blank"
                rel="noreferrer"
                aria-label={`${text.github}${text.colon}${repoLabel(repo)}`}
                className="btn-futuristic btn-primary-glow group/btn"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <BsGithub className="text-lg" aria-hidden="true" /> {repoLabel(repo)}
                </span>
              </a>
            ))}
            {privateRepos.length > 0 && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-gray-300">
                <BsLockFill aria-hidden="true" className="shrink-0" />
                <span>
                  {privateRepos.length > 1 ? text.privateRepos : text.privateRepo}
                  {text.colon}
                  {privateRepos.map(repoLabel).join(" · ")}
                </span>
              </span>
            )}
            {demoLink && (
              <a
                href={demoLink}
                target="_blank"
                rel="noreferrer"
                className="btn-futuristic btn-success-glow group/btn"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <BsPlayFill className="text-xl" /> {text.demo}
                </span>
              </a>
            )}
            {collabLink && (
              <a
                href={collabLink}
                target="_blank"
                rel="noreferrer"
                className="btn-futuristic btn-collab-glow group/btn"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {text.collaborate}
                </span>
              </a>
            )}
          </div>
        </div>

        {/* Effet de bordure animée */}
        <div className="card-border-glow" />
      </div>
    </article>
  );
}

export default ProjectCards;
