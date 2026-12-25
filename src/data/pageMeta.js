import { SITE_URL, person } from "./profile";
import { FEATURED_IDS, projects } from "./projects";
import { projectText } from "./projectText";
import { studies } from "./studies";

const NAME = person.name;

/* [tab title, description] per page and language. */
export const META = {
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

const PREVIEW = { image: `${SITE_URL}/portfolio-preview.png`, imageAlt: `${NAME}, ingénieur IA : agents LLM, RAG, évaluation. Disponible en septembre 2027.` };

/** The picture a link to a page is shared with: the cover of a project's page (made by scripts/share.py), else the site's card. */
export function shareImage(address) {
  const id = address.split("/")[2];
  return studies[id] ? { image: `${SITE_URL}/share/${id}.jpg`, imageAlt: studies[id].cover.alt.fr } : PREVIEW;
}

/* The picture each page opens on, fetched before the JavaScript asks for it (a name per language when it differs). */
const LEAD = {
  "/project": projects.find((project) => project.id === FEATURED_IDS[0]).imgPath,
  "/resume": { fr: "cv-fr.webp", en: "cv-en.webp" },
};

/**
 * What the HTML file of each page says before any JavaScript runs (see scripts/pages.js), in
 * French, the language of the site's address. The home page is public/index.html itself.
 */
export const staticPages = () =>
  Object.keys(META)
    .filter((address) => address !== "/")
    .map((address) => {
      const [title, description] = META[address].fr;
      const cover = studies[address.split("/")[2]]?.cover.src;
      return {
        path: address,
        url: SITE_URL + address,
        type: cover ? "article" : "website",
        title,
        description,
        ...shareImage(address),
        ...(cover && { cover }),
        ...((LEAD[address] || cover) && { lead: LEAD[address] || cover }),
      };
    });
