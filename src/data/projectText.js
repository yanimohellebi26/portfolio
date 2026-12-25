import { actions } from "./actions";

/*
 * Reading helpers for the project cards. The data keeps one free-text description per language
 * ("text, then **Tech stack:** a, b, c"); lists need three smaller pieces out of it.
 */
const STACK_MARK = /\n*\*\*(?:Tech stack|Technologies utilisées)\s*:\*\*\s*/;
const TITLE_SPLIT = /\s+[—–]\s+/;
// A sentence ends at . ! ? … followed by a capital, a quote, a bold label, a digit, or the end.
const FIRST_SENTENCE = /^[\s\S]*?[.!?…](?=\s+[A-ZÀ-ÖØ-Þ«"“(*\d]|\s*\n|\s*$)/;

/** "Name — what it is" → { name, tagline }. A title without a dash is all name. */
export function splitTitle(title = "") {
  const [name, ...rest] = title.split(TITLE_SPLIT);
  return { name, tagline: rest.join(", ") };
}

/** Name of a card in a language, as shown in headings and search. */
export function projectName(project, language = "en") {
  return splitTitle(project.title[language] || project.title.en).name;
}

/**
 * Name of a card's demo link, { fr, en }. The English one says when the demo speaks only French
 * (`demoLang: "fr"`).
 */
export function demoLabel({ id, demoLabel: label = actions[id] || { fr: "Démo", en: "Demo" }, demoLang }) {
  return demoLang === "fr" ? { ...label, en: `${label.en} (in French)` } : label;
}

/**
 * Pieces of a card, from texts already chosen in one language:
 *   name, tagline   from the title
 *   summary         the line shown in lists (the card's own summary, else its first sentence)
 *   details         the paragraphs left once the summary is read (empty when there is nothing more)
 *   stack           technologies, as an array
 */
export function cardText({ title = "", description = "", summary }) {
  const [text = "", stackText = ""] = description.split(STACK_MARK);
  const body = text.trim();
  const first = (body.match(FIRST_SENTENCE) || [body])[0].trim();
  const rest = summary ? body : body.slice(first.length).trim();
  return {
    ...splitTitle(title),
    summary: summary || first,
    details: rest ? rest.split(/\n+/).map((line) => line.trim()).filter(Boolean) : [],
    stack: stackText.split(",").map((item) => item.trim()).filter(Boolean),
  };
}

/** The same pieces for a card of the data file, in a language (English when a text is missing). */
export function projectText(project, language = "en") {
  const pickText = (value) => (value ? value[language] || value.en : undefined);
  return cardText({ title: pickText(project.title), description: pickText(project.description), summary: pickText(project.summary) });
}
