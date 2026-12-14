import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { SITE_URL, person } from "../data/profile";
import { projects } from "../data/projects";
import { projectText } from "../data/projectText";
import { studies } from "../data/studies";

const SITE = SITE_URL;
const NAME = person.name;

/* [tab title, description] per page and language. */
const META = {
  "/": {
    fr: [`${NAME} | Ingénieur IA`, person.intro.fr],
    en: [`${NAME} | AI engineer`, person.intro.en],
  },
  "/project": {
    fr: [`Projets | ${NAME}`, `${projects.length} projets : agents LLM, RAG, machine learning, applications web, avec démos et code.`],
    en: [`Projects | ${NAME}`, `${projects.length} projects: LLM agents, RAG, machine learning and web apps, with demos and code.`],
  },
  "/research": {
    fr: [`Recherche | ${NAME}`, person.researchLine.fr],
    en: [`Research | ${NAME}`, person.researchLine.en],
  },
  "/about": {
    fr: [`Parcours | ${NAME}`, "Expérience chez Siemens et au laboratoire LE2I, formation, compétences et engagements."],
    en: [`Background | ${NAME}`, "Experience at Siemens and the LE2I lab, education, skills and activities."],
  },
  "/resume": {
    fr: [`CV | ${NAME}`, `CV d'une page de ${NAME}, ingénieur IA, en PDF, en français et en anglais.`],
    en: [`Résumé | ${NAME}`, `One-page résumé of ${NAME}, AI engineer, as a PDF in English and French.`],
  },
  "/contact": {
    fr: [`Contact | ${NAME}`, person.contactLine.fr],
    en: [`Contact | ${NAME}`, person.contactLine.en],
  },
};

/* A project page is named after its project and described by the line shown in lists. */
projects
  .filter((project) => studies[project.id])
  .forEach((project) => {
    const entry = (language) => {
      const text = projectText(project, language);
      return [`${text.name} | ${NAME}`, text.summary.replace(/\*\*/g, "")];
    };
    META[`/project/${project.id}`] = { fr: entry("fr"), en: entry("en") };
  });

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the tab title, description and canonical URL in sync with the current page and language. */
export default function PageMeta() {
  const location = useLocation();
  // "/project/" and "/project" are the same page.
  const pathname = location.pathname.replace(/(.)\/+$/, "$1");
  const { language } = useLanguage();

  useEffect(() => {
    const known = Boolean(META[pathname]);
    const entry = META[pathname] || META["/"];
    const [pageTitle, description] = entry[language] || entry.fr;
    const title = known ? pageTitle : language === "fr" ? `Page introuvable | ${NAME}` : `Page not found | ${NAME}`;
    const url = SITE + (known ? pathname : "/");
    document.title = title;
    // Unknown URLs render the 404 page: keep them out of search results.
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!known && !robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      robots.setAttribute("content", "noindex");
      document.head.appendChild(robots);
    } else if (known && robots) {
      robots.remove();
    }
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [pathname, language]);

  return null;
}
