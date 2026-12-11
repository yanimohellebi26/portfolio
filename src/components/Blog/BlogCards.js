import React, { useState } from "react";
import { BsGithub } from "react-icons/bs";
import { FiChevronDown, FiClock, FiCalendar, FiExternalLink } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

function BlogCards({ id, title, description, content, date, ghLink, imgPath }) {
  const { language } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const fr = language === "fr";

  // Highlight phrases written between ** in the article source.
  const formatContent = (text) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <span key={index} className="font-semibold text-brand-accent">
          {part.slice(2, -2)}
        </span>
      ) : (
        <span key={index}>{part}</span>
      ),
    );

  // Optional [label](url) link inside the article.
  const linkMatch = content.match(/\[(.*?)\]\((.*?)\)/);
  const linkInfo = linkMatch
    ? { text: linkMatch[1], url: linkMatch[2], content: content.replace(linkMatch[0], "").trim() }
    : null;
  const body = linkInfo ? linkInfo.content : content;
  const paragraphs = body.split(/\n\s*\n/).filter((p) => p.trim());
  const readingTime = Math.max(1, Math.round(body.split(/\s+/).length / 200));
  const formattedDate = new Date(`${date}T12:00:00`).toLocaleDateString(fr ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const contentId = `article-${id}`;

  return (
    <article className="glass-card overflow-hidden">
      {imgPath && (
        <div className="relative h-56 overflow-hidden">
          <img src={imgPath} alt="" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/85 via-brand-bg/10 to-transparent" aria-hidden="true" />
        </div>
      )}
      <div className="space-y-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4 text-xs text-brand-muted">
          <span className="inline-flex items-center gap-1.5">
            <FiCalendar aria-hidden="true" />
            <time dateTime={date}>{formattedDate}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FiClock aria-hidden="true" />
            {readingTime} min {fr ? "de lecture" : "read"}
          </span>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold leading-snug text-white">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-brand-text/75">{description}</p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand-accent transition hover:text-white"
        >
          {expanded ? (fr ? "Réduire l’article" : "Collapse article") : fr ? "Lire l’article" : "Read article"}
          <FiChevronDown className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>

        <div id={contentId} hidden={!expanded} className="space-y-4 border-t border-white/10 pt-6">
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="whitespace-pre-line text-[15.5px] leading-[1.8] text-brand-text/85">
              {formatContent(paragraph)}
            </p>
          ))}
          {(linkInfo || ghLink) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {linkInfo && (
                <a href={linkInfo.url} target="_blank" rel="noopener noreferrer" className="btn-gradient">
                  <FiExternalLink aria-hidden="true" /> {linkInfo.text}
                </a>
              )}
              {ghLink && (
                <a href={ghLink} target="_blank" rel="noopener noreferrer" className="btn-gradient">
                  <BsGithub aria-hidden="true" /> GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default BlogCards;
