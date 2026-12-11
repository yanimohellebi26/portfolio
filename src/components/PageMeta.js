import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const SITE = "https://www.yanimohellebi.tech";

const META = {
  "/": {
    fr: ["Yani Mohellebi · Ingénieur IA / ML", "Ingénieur R&D IA chez Siemens DISW et étudiant à Paris Dauphine–PSL. Agents LLM, systèmes RAG et vision 3D."],
    en: ["Yani Mohellebi · AI / ML Engineer", "AI R&D engineer at Siemens DISW and student at Paris Dauphine–PSL. LLM agents, RAG systems and 3D vision."],
  },
  "/about": {
    fr: ["À propos · Yani Mohellebi", "Parcours, expériences chez Siemens et au laboratoire LE2I, compétences et engagements."],
    en: ["About · Yani Mohellebi", "Background, experience at Siemens and the LE2I lab, skills and involvement."],
  },
  "/project": {
    fr: ["Projets · Yani Mohellebi", "34 projets : systèmes multi-agents, RAG, vision 3D, machine learning et applications full-stack."],
    en: ["Projects · Yani Mohellebi", "34 projects: multi-agent systems, RAG, 3D vision, machine learning and full-stack apps."],
  },
  "/resume": {
    fr: ["CV · Yani Mohellebi", "CV de Yani Mohellebi, ingénieur R&D IA : formation, expériences et compétences."],
    en: ["Résumé · Yani Mohellebi", "Résumé of Yani Mohellebi, AI R&D engineer: education, experience and skills."],
  },
  "/blog": {
    fr: ["Blog · Yani Mohellebi", "Notes de recherche et de terrain : deep learning 3D, Transformers et graphes, IA chez Siemens."],
    en: ["Blog · Yani Mohellebi", "Research and field notes: 3D deep learning, Transformers and graphs, AI at Siemens."],
  },
  "/contact": {
    fr: ["Contact · Yani Mohellebi", "Un poste en IA / ML ou un projet ? Contactez Yani Mohellebi par email ou LinkedIn."],
    en: ["Contact · Yani Mohellebi", "An AI / ML role or a project? Reach Yani Mohellebi by email or LinkedIn."],
  },
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the tab title, description and canonical URL in sync with the current page and language. */
export default function PageMeta() {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const known = Boolean(META[pathname]);
    const entry = META[pathname] || META["/"];
    const [pageTitle, description] = entry[language] || entry.fr;
    const title = known ? pageTitle : language === "fr" ? "Page introuvable · Yani Mohellebi" : "Page not found · Yani Mohellebi";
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
